import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { gscMetricData } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { calculateSum, errorToast, GetConnectedProject, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { GSCMenuIcons } from "../../../components/icons/icons";
import { GetTeamGsc } from "../../../services/manager-dashboard";
import moment from "moment";
import { GMetricsReport } from "../../../services/google-console";

const SearchConsoleCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedValues, setSelectedValues] = useState({
    impressions: "impressions",
    ctr: "ctr",
    clicks: "clicks",
    position: "position"
  });

  const handleChange = (label, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamGscList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamGscList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamGsc(selectedTeam?.id);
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
    if (obj?.project_con_token?.gs_site_url) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        const formData = new FormData();
        formData.append('siteUrl', obj?.project_con_token?.gs_site_url);
        formData.append('startDate', moment(dateRange?.startDate).subtract(5, "day").format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateRange?.endDate).subtract(5, "day").format('YYYY-MM-DD'));
        formData.append('projectId', obj?.id);
        const { data, status } = await GMetricsReport(obj?.id, formData);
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
      setErrorMessage('Pls connect with this project Google Search Console');
      setMetricsData("");
    }
  }
  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><GSCMenuIcons />Google Search Console</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Google Search Console Connection"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#9ED4FF', data: dataList?.projects },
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
                    selectedKey={selectedValues?.impressions}
                    dataLength={metricsData?.currentGSCData?.length}
                    icon={<img src={require("../../../assets/images/manager-dashboard/impression.png")} />}
                    currentValue={calculateSum(metricsData?.currentGSCData?.map(el => el?.[selectedValues?.impressions])) ?? 0}
                    previousValue={selectedValues?.impressions === 'ctr' ? metricsData?.prevGSCData?.map(item => item?.[selectedValues?.ctr] * 100).reduce((acc, curr) => acc + curr, 0) : calculateSum(metricsData?.prevGSCData?.map(el => el?.[selectedValues?.impressions])) ?? 0}
                    bgColor="#EDEBFF"
                    options={gscMetricData || []}
                    selectValue={gscMetricData?.find((el) => el?.value === selectedValues?.impressions) ?? ''}
                    onChange={(val) => handleChange('impressions', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.ctr}
                    dataLength={metricsData?.currentGSCData?.length}
                    icon={<img src={require("../../../assets/images/manager-dashboard/ctr.png")} />}
                    currentValue={calculateSum(metricsData?.currentGSCData?.map(el => el?.[selectedValues?.ctr])) ?? 0}
                    previousValue={metricsData?.prevGSCData?.map(item => item?.[selectedValues?.ctr] * 100).reduce((acc, curr) => acc + curr, 0) ?? 0}
                    bgColor="#E4F4FA"
                    options={gscMetricData || []}
                    selectValue={gscMetricData?.find((el) => el?.value === selectedValues?.ctr) ?? ''}
                    onChange={(val) => handleChange('ctr', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.clicks}
                    dataLength={metricsData?.currentGSCData?.length}
                    icon={<img src={require("../../../assets/images/manager-dashboard/url-click.png")} />}
                    currentValue={calculateSum(metricsData?.currentGSCData?.map(el => el?.[selectedValues?.clicks])) ?? 0}
                    previousValue={selectedValues?.clicks === 'ctr' ? metricsData?.prevGSCData?.map(item => item?.[selectedValues?.ctr] * 100).reduce((acc, curr) => acc + curr, 0) : calculateSum(metricsData?.prevGSCData?.map(el => el?.[selectedValues?.clicks])) ?? 0}
                    bgColor="#F5F5F5"
                    options={gscMetricData || []}
                    selectValue={gscMetricData?.find((el) => el?.value === selectedValues?.clicks) ?? ''}
                    onChange={(val) => handleChange('clicks', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    selectedKey={selectedValues?.position}
                    dataLength={metricsData?.currentGSCData?.length}
                    icon={<img src={require("../../../assets/images/manager-dashboard/average-position.png")} />}
                    currentValue={calculateSum(metricsData?.currentGSCData?.map(el => el?.[selectedValues?.position])) ?? 0}
                    previousValue={selectedValues?.position === 'ctr' ? metricsData?.prevGSCData?.map(item => item?.[selectedValues?.ctr] * 100).reduce((acc, curr) => acc + curr, 0) : calculateSum(metricsData?.prevGSCData?.map(el => el?.[selectedValues?.position])) ?? 0}
                    bgColor="#FFF6EA"
                    options={gscMetricData || []}
                    selectValue={gscMetricData?.find((el) => el?.value === selectedValues?.position) ?? ''}
                    onChange={(val) => handleChange('position', val?.value)}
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

export default SearchConsoleCard
