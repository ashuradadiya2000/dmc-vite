import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { InstaTabsdata } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { errorToast, GetConnectedProject, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { InstagramIcons } from "../../../components/icons/icons";
import { GetTeamInsta } from "../../../services/manager-dashboard";
import moment from "moment";
import { InstaMetrics } from "../../../services/instagram";

const InstagramCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedValues, setSelectedValues] = useState({
    total_followers: "total_followers",
    views: "views",
    schedule_posts: "schedule_posts",
    reach: "reach"
  });

  const handleChange = (label, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamInstaList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamInstaList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamInsta(selectedTeam?.id);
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
    if (obj?.project_con_token?.insta_acc_id) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        const payload = {
          project_id: obj?.id,
          account_id: obj?.project_con_token?.insta_acc_id,
          date_range: "CUSTOM" + ' ' + moment(dateRange?.startDate).format('YYYY-MM-DD') + ' ' + moment(dateRange?.endDate).format('YYYY-MM-DD'),
        }
        const { data, status } = await InstaMetrics(payload);
        if (status === 200) {
          setMetricsData({
            curr_data: {
              ...data?.curr_data,
              ...data?.curr_data?.insight,
            },
            pre_data: {
              ...data?.pre_data,
              ...data?.pre_data?.insight,
            }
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
      setErrorMessage('Pls connect with this project Instagram');
      setMetricsData("");
    }
  }
  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><InstagramIcons />Instagram</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Instagram"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#A308AE', data: dataList?.projects },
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
                    selectedKey={selectedValues?.total_followers}
                    icon={<img src={require("../../../assets/images/manager-dashboard/impression.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.total_followers] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.total_followers] ?? 0}
                    bgColor="#EDEBFF"
                    options={InstaTabsdata || []}
                    selectValue={InstaTabsdata?.find((el) => el?.value === selectedValues?.total_followers) ?? ''}
                    onChange={(val) => handleChange('total_followers', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.views}
                    icon={<img src={require("../../../assets/images/manager-dashboard/url-click.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.views] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.views] ?? 0}
                    bgColor="#E4F4FA"
                    options={InstaTabsdata || []}
                    selectValue={InstaTabsdata?.find((el) => el?.value === selectedValues?.views) ?? ''}
                    onChange={(val) => handleChange('views', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.schedule_posts}
                    icon={<img src={require("../../../assets/images/manager-dashboard/bounce-rate.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.schedule_posts] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.schedule_posts] ?? 0}
                    bgColor="#F5F5F5"
                    options={InstaTabsdata || []}
                    selectValue={InstaTabsdata?.find((el) => el?.value === selectedValues?.schedule_posts) ?? ''}
                    onChange={(val) => handleChange('schedule_posts', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.reach}
                    icon={<img src={require("../../../assets/images/manager-dashboard/engaged-session.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.reach] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.reach] ?? 0}
                    bgColor="#FFF6EA"
                    options={InstaTabsdata || []}
                    selectValue={InstaTabsdata?.find((el) => el?.value === selectedValues?.reach) ?? ''}
                    onChange={(val) => handleChange('reach', val?.value)}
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

export default InstagramCard
