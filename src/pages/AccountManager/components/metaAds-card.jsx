import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { MetaOverviewTabsdata } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { errorToast, GetConnectedProject, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { MetaAdsBigIcons } from "../../../components/icons/icons";
import { GetTeamMetaAds } from "../../../services/manager-dashboard";
import moment from "moment";
import { FbMetaMetrics } from "../../../services/facebook-meta";

const MetaAdsCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedValues, setSelectedValues] = useState({
    impressions: "impressions",
    clicks: "clicks",
    ctr: "ctr",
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
      GetTeamMetaAdsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamMetaAdsList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamMetaAds(selectedTeam?.id);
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
    if (obj?.project_con_token?.fb_acc_id) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        const payload = {
          project_id: obj?.id,
          account_id: obj?.project_con_token?.fb_acc_id,
          date_range: "CUSTOM" + ' ' + moment(dateRange?.startDate).format('YYYY-MM-DD') + ' ' + moment(dateRange?.endDate).format('YYYY-MM-DD'),
        }
        const { data, status } = await FbMetaMetrics(payload);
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
      setErrorMessage('Pls connect with this project Meta Ads');
      setMetricsData("");
    }
  }

  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><MetaAdsBigIcons />Meta Ads</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Meta Ads"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#0081FB', data: dataList?.projects },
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
                    selectedKey={selectedValues?.impressions}
                    icon={<img src={require("../../../assets/images/manager-dashboard/impression.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.impressions] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.impressions] ?? 0}
                    bgColor="#EDEBFF"
                    options={MetaOverviewTabsdata || []}
                    selectValue={MetaOverviewTabsdata?.find((el) => el?.value === selectedValues?.impressions) ?? ''}
                    onChange={(val) => handleChange('impressions', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.clicks}
                    icon={<img src={require("../../../assets/images/manager-dashboard/url-click.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.clicks] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.clicks] ?? 0}
                    bgColor="#E4F4FA"
                    options={MetaOverviewTabsdata || []}
                    selectValue={MetaOverviewTabsdata?.find((el) => el?.value === selectedValues?.clicks) ?? ''}
                    onChange={(val) => handleChange('clicks', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.ctr}
                    icon={<img src={require("../../../assets/images/manager-dashboard/bounce-rate.png")} />}
                    currentValue={metricsData?.curr_data?.[selectedValues?.ctr] ?? 0}
                    previousValue={metricsData?.pre_data?.[selectedValues?.ctr] ?? 0}
                    bgColor="#F5F5F5"
                    options={MetaOverviewTabsdata || []}
                    selectValue={MetaOverviewTabsdata?.find((el) => el?.value === selectedValues?.ctr) ?? ''}
                    onChange={(val) => handleChange('ctr', val?.value)}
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
                    options={MetaOverviewTabsdata || []}
                    selectValue={MetaOverviewTabsdata?.find((el) => el?.value === selectedValues?.reach) ?? ''}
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

export default MetaAdsCard
