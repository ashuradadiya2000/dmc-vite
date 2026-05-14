import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { LinkedinOverview } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { calculateSum, errorToast, GetConnectedProject, isArrayValid, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { LinkedinIcons } from "../../../components/icons/icons";
import { GetTeamLinkedin } from "../../../services/manager-dashboard";
import moment from "moment";
import { LinkedinFollowers, LinkedinMetrics } from "../../../services/linkedin";

const LinkedinCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedValues, setSelectedValues] = useState({
    visitors: "visitors",
    followers: "followers",
    engagement_rate: "engagement_rate",
    unique_visitors: "unique_visitors"
  });

  const handleChange = (label, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamLinkedinList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamLinkedinList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamLinkedin(selectedTeam?.id);
      if (status === 200) {
        setDataList(data?.data);
        if (data?.data?.projects?.length > 0) {
          const defaultProject = GetConnectedProject(data?.data?.projects);
          if (defaultProject) {
            setSelectProject(defaultProject);
            handleProjectChange(defaultProject, selectDateRange);
          }
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleProjectChange = async (obj, dateRange) => {
    setSelectProject(obj);
    if (obj?.project_con_token?.linkedin_page_id) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        let followers = 0;
        const { data: followersData, status: followersStatus } = await LinkedinFollowers(obj?.id, moment(dateRange?.startDate).subtract(1, "day").format('YYYY-MM-DD'), moment(dateRange?.endDate).subtract(1, "day").format('YYYY-MM-DD'), obj?.project_con_token?.linkedin_page_id);
        if (followersStatus === 200) {
          followers = (followersData?.data?.current?.organic_count ?? 0) + (followersData?.data?.current?.paid_count ?? 0);
        };

        const { data, status } = await LinkedinMetrics(obj?.id, moment(dateRange?.startDate).subtract(1, "day").format('YYYY-MM-DD'), moment(dateRange?.endDate).subtract(1, "day").format('YYYY-MM-DD'), obj?.project_con_token?.linkedin_page_id);
        if (status === 200) {
          const dataList = data?.data && Object.entries(data?.data)?.map(([timestamp, values]) => {
            return {
              timestamp,
              ...values
            };
          });
          const uniqueVisitors = calculateSum(isArrayValid(dataList)?.map(el => el?.uniqueImpressionsCount));
          const visitors = calculateSum(isArrayValid(dataList)?.map(el => el?.impressionCount));
          const engagement = dataList && dataList?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0);
          const engagementCount = (engagement / dataList?.length) * 100;
          setMetricsData({
            unique_visitors: uniqueVisitors ?? 0,
            visitors: visitors ?? 0,
            engagement_rate: engagementCount ?? 0,
            followers: followers ?? 0,
          });
        }
        setProjectLoading(false);
      } catch (error) {
        setProjectLoading(false);
        if (error?.response?.status !== 401) {
          setErrorMessage(error?.response?.data?.message);
        }
      }
    } else {
      setErrorMessage('Pls connect with this project Linkedin');
      setMetricsData("");
    }
  }
  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><LinkedinIcons />Linkedin</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Linkedin"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#006699', data: dataList?.projects },
              { label: 'Pending', value: dataList?.pending ?? 0, color: '#DFDFDF', data: dataList?.projects },
            ]}
            handleShow={handleShowProject}
          />
          <div className="card-selectmenu-block">
            <div className="label-with-select-menu">
              <ProjectDropdown
                projectData={dataList?.projects || []}
                value={selectProject ?? ''}
                onChange={(el) => handleProjectChange(el, selectDateRange)}
                placeholder="Select project"
                components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
              />
            </div>
            <CustomChartSelectBox
              options={periodDateList || []}
              value={selectDateRange ?? ''}
              onChange={(el) => {
                setSelectDateRange(el);
                handleProjectChange(selectProject, el)
              }}
              placeholder="Select daterange"
            />
          </div>
          <div className="project-card">
            {errorMessage ? <div className="text-danger google-loading">{errorMessage}</div> :
              <div className='row g-3'>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.visitors}
                    icon={<img src={require("../../../assets/images/manager-dashboard/impression.png")} />}
                    currentValue={metricsData?.[selectedValues?.visitors] ?? 0}
                    bgColor="#EDEBFF"
                    options={LinkedinOverview || []}
                    selectValue={LinkedinOverview?.find((el) => el?.value === selectedValues?.visitors) ?? ''}
                    onChange={(val) => handleChange('visitors', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.followers}
                    icon={<img src={require("../../../assets/images/manager-dashboard/url-click.png")} />}
                    currentValue={metricsData?.[selectedValues?.followers] ?? 0}
                    bgColor="#E4F4FA"
                    options={LinkedinOverview || []}
                    selectValue={LinkedinOverview?.find((el) => el?.value === selectedValues?.followers) ?? ''}
                    onChange={(val) => handleChange('followers', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.engagement_rate}
                    icon={<img src={require("../../../assets/images/manager-dashboard/bounce-rate.png")} />}
                    currentValue={metricsData?.[selectedValues?.engagement_rate] ?? 0}
                    bgColor="#F5F5F5"
                    options={LinkedinOverview || []}
                    selectValue={LinkedinOverview?.find((el) => el?.value === selectedValues?.engagement_rate) ?? ''}
                    onChange={(val) => handleChange('engagement_rate', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.unique_visitors}
                    icon={<img src={require("../../../assets/images/manager-dashboard/engaged-session.png")} />}
                    currentValue={metricsData?.[selectedValues?.unique_visitors] ?? 0}
                    bgColor="#FFF6EA"
                    options={LinkedinOverview || []}
                    selectValue={LinkedinOverview?.find((el) => el?.value === selectedValues?.unique_visitors) ?? ''}
                    onChange={(val) => handleChange('unique_visitors', val?.value)}
                    loading={projectLoading}
                  />
                </div>
              </div>
            }
          </div>
        </>}
      </div>
    </>
  )
}

export default LinkedinCard
