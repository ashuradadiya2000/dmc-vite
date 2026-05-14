import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { ga4MetricData } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { errorToast, GetConnectedProject, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { GoogleAnalyticsIcons } from "../../../components/icons/icons";
import { GetTeamGa4 } from "../../../services/manager-dashboard";
import { GaMetrics } from "../../../services/google-analytics";
import moment from "moment";

const AnalyticsCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedValues, setSelectedValues] = useState({
    totalUsers: "totalUsers",
    sessions: "sessions",
    bounceRate: "bounceRate",
    engagedSession: "engagedSessions"
  });

  const handleChange = (label, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamGa4List();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamGa4List = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamGa4(selectedTeam?.id);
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
    if (obj?.project_con_token?.ga_property_id) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        const formData = new FormData();
        formData.append('propertyId', obj?.project_con_token?.ga_property_id);
        formData.append('startDate', moment(dateRange?.startDate).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateRange?.endDate).format('YYYY-MM-DD'));
        formData.append('projectId', obj?.id);
        const { data, status } = await GaMetrics(formData);
        if (status === 200) {
          setMetricsData(data?.data);
        }
        setProjectLoading(false);
      } catch (error) {
        setProjectLoading(false);
        if (error?.response?.status !== 401) {
          setErrorMessage(error?.response?.data?.message);
        }
      }
    } else {
      setErrorMessage('Pls connect with this project Google Analytics');
      setMetricsData("");
    }
  }
  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><GoogleAnalyticsIcons />Google Analytics</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Google Analytics"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#FD945B', data: dataList?.projects },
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
                    selectedKey={selectedValues?.totalUsers}
                    icon={<img src={require("../../../assets/images/manager-dashboard/total-user.png")} />}
                    currentValue={metricsData?.currentMetrics?.[selectedValues?.totalUsers] ?? 0}
                    previousValue={metricsData?.previousMetrics?.[selectedValues?.totalUsers] ?? 0}
                    bgColor="#EDEBFF"
                    options={ga4MetricData || []}
                    selectValue={ga4MetricData?.find((el) => el?.value === selectedValues?.totalUsers) ?? ''}
                    onChange={(val) => handleChange('totalUsers', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.sessions}
                    icon={<img src={require("../../../assets/images/manager-dashboard/session.png")} />}
                    currentValue={metricsData?.currentMetrics?.[selectedValues?.sessions] ?? 0}
                    previousValue={metricsData?.previousMetrics?.[selectedValues?.sessions] ?? 0}
                    bgColor="#E4F4FA"
                    options={ga4MetricData || []}
                    selectValue={ga4MetricData?.find((el) => el?.value === selectedValues?.sessions) ?? ''}
                    onChange={(val) => handleChange('sessions', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.bounceRate}
                    icon={<img src={require("../../../assets/images/manager-dashboard/bounce-rate.png")} />}
                    currentValue={metricsData?.currentMetrics?.[selectedValues?.bounceRate] ?? 0}
                    previousValue={metricsData?.previousMetrics?.[selectedValues?.bounceRate] ?? 0}
                    bgColor="#F5F5F5"
                    options={ga4MetricData || []}
                    selectValue={ga4MetricData?.find((el) => el?.value === selectedValues?.bounceRate) ?? ''}
                    onChange={(val) => handleChange('bounceRate', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.engagedSession}
                    icon={<img src={require("../../../assets/images/manager-dashboard/engaged-session.png")} />}
                    currentValue={metricsData?.currentMetrics?.[selectedValues?.engagedSession] ?? 0}
                    previousValue={metricsData?.previousMetrics?.[selectedValues?.engagedSession] ?? 0}
                    bgColor="#FFF6EA"
                    options={ga4MetricData || []}
                    selectValue={ga4MetricData?.find((el) => el?.value === selectedValues?.engagedSession) ?? ''}
                    onChange={(val) => handleChange('engagedSession', val?.value)}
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

export default AnalyticsCard
