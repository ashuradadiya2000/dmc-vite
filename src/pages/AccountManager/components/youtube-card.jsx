import { periodDateList, ProjectCards, ProjectProgressCard } from "../data";
import { YoutubeTabsdata } from "../../Report/data";
import { useEffect, useState } from "react";
import { CustomChartSelectBox } from "../../AgencyDashboard/defultdata";
import { ProjectDropdown } from "../../AgencyDashboard/components/project-chart/common-chart";
import { errorToast, GetConnectedProject, LoadingMessage, ReactSelectDropdownIndicator } from "../../../helper";
import { YouTubeIcons } from "../../../components/icons/icons";
import { GetTeamYoutube } from "../../../services/manager-dashboard";
import moment from "moment";
import { YoutubeMetricsData } from "../../../services/youtube";

const YoutubeCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [metricsData, setMetricsData] = useState("");
  const [projectLoading, setProjectLoading] = useState(false);
  const [selectDateRange, setSelectDateRange] = useState(periodDateList?.length > 0 ? periodDateList[1] : []);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedValues, setSelectedValues] = useState({
    views: "views",
    shares: "shares",
    likes: "likes",
    comments: "comments"
  });

  const handleChange = (label, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamYoutubeList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamYoutubeList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamYoutube(selectedTeam?.id);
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
    if (obj?.id) {
      setErrorMessage('');
      setMetricsData('');
      try {
        setProjectLoading(true);
        const { data, status } = await YoutubeMetricsData(obj?.id, moment(dateRange?.startDate).subtract(1, "day").format('YYYY-MM-DD'), moment(dateRange?.endDate).subtract(1, "day").format('YYYY-MM-DD'), "");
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
      setErrorMessage('Pls connect with this project Youtube');
      setMetricsData("");
    }
  }
  return (
    <>
      <div className='card card-body'>
        {loading ? <LoadingMessage /> : <>
          <div className='card-title-block'>
            <h6><YouTubeIcons />Youtube</h6>
          </div>
          <ProjectProgressCard
            className="mb-3"
            title="Total Projects"
            totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
            legendTitle="Youtube"
            progressData={[
              { label: 'Connected', value: dataList?.connected ?? 0, color: '#FF0000', data: dataList?.projects },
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
                    selectedKey={selectedValues?.views}
                    icon={<img src={require("../../../assets/images/manager-dashboard/impression.png")} />}
                    currentValue={metricsData?.curr?.[selectedValues?.views] ?? 0}
                    previousValue={metricsData?.pre?.[selectedValues?.views] ?? 0}
                    bgColor="#EDEBFF"
                    options={YoutubeTabsdata || []}
                    selectValue={YoutubeTabsdata?.find((el) => el?.value === selectedValues?.views) ?? ''}
                    onChange={(val) => handleChange('views', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.shares}
                    icon={<img src={require("../../../assets/images/manager-dashboard/url-click.png")} />}
                    currentValue={metricsData?.curr?.[selectedValues?.shares] ?? 0}
                    previousValue={metricsData?.pre?.[selectedValues?.shares] ?? 0}
                    bgColor="#E4F4FA"
                    options={YoutubeTabsdata || []}
                    selectValue={YoutubeTabsdata?.find((el) => el?.value === selectedValues?.shares) ?? ''}
                    onChange={(val) => handleChange('shares', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.likes}
                    icon={<img src={require("../../../assets/images/manager-dashboard/bounce-rate.png")} />}
                    currentValue={metricsData?.curr?.[selectedValues?.likes] ?? 0}
                    previousValue={metricsData?.pre?.[selectedValues?.likes] ?? 0}
                    bgColor="#F5F5F5"
                    options={YoutubeTabsdata || []}
                    selectValue={YoutubeTabsdata?.find((el) => el?.value === selectedValues?.likes) ?? ''}
                    onChange={(val) => handleChange('likes', val?.value)}
                    loading={projectLoading}
                  />
                </div>
                <div className='col-6 col-md-3'>
                  <ProjectCards
                    noPercentage={true}
                    selectedKey={selectedValues?.comments}
                    icon={<img src={require("../../../assets/images/manager-dashboard/engaged-session.png")} />}
                    currentValue={metricsData?.curr?.[selectedValues?.comments] ?? 0}
                    previousValue={metricsData?.pre?.[selectedValues?.comments] ?? 0}
                    bgColor="#FFF6EA"
                    options={YoutubeTabsdata || []}
                    selectValue={YoutubeTabsdata?.find((el) => el?.value === selectedValues?.comments) ?? ''}
                    onChange={(val) => handleChange('comments', val?.value)}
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

export default YoutubeCard
