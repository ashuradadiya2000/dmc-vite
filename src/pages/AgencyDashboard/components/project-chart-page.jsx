import { useEffect, useState } from 'react'
import { Nav, OverlayTrigger, Tab, Tooltip } from 'react-bootstrap';
import { errorToast, isArrayValid } from '../../../helper';
import ProjectChartData from './project-chart/project-chart-data';
import { AnalyticsPageData, FbPageData, GAdsData, GscPageData, InstagramPageData, keywordTopPositions, LinkedInPageData, MetaAdsData, YouTubePageData } from './project-chart/dropdown-menu';
import TopPerformers from './top-performers';
import { AnalyticsChartData, AnalyticsTopThree, FbChartData, FbTopThree, GadsChart, GadsTopThree, GscChartData, GscTopThree, InstagramChartData, InstagramTopThree, KeywordChartData, KeywordTopThree, LinkedinChartData, LinkedinTopThree, MetaAdsChartData, MetaAdsTopThree, YoutubeChartData, YoutubeTopThree } from '../../../services/agency-dashboard';
import { useSelector } from 'react-redux';

const ProjectChartPage = ({ activePage }) => {
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const { role } = useSelector((state) => state?.user);
  const [activeTab, setActiveTab] = useState(activePage ?? 'keywords');
  const [projectList, setProjectList] = useState([]);
  const [projectChartList, setProjectChartList] = useState([]);
  const [selectProject, setSelectProject] = useState("");
  const [selectMatrixData, setSelectMatrixData] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingChart, setLoadingChart] = useState(false);
  const [selectPerformers, setSelectPerformers] = useState('');
  const [selectMatrix, setSelectMatrix] = useState("");
  const [chartData, setChartData] = useState([]);
  const [selectTimeRange, setSelectTimeRange] = useState({ label: "Weekly", value: "weekly" });

  const navItems = [
    // { eventKey: "onpage", icon: "onpage.png", label: "On-page" },
    // { eventKey: "audit", icon: "audit.png", label: "Audit" },
    // { eventKey: "backlink", icon: "backlink.png", label: "Backlink" },
    { eventKey: "keywords", icon: "keywords.png", label: "Keywords" },
    { eventKey: "analytics", icon: "analytic.png", label: "Analytics" },
    { eventKey: "googleads", icon: "google-ads.png", label: "Google Ads" },
    { eventKey: "metaads", icon: "meta-ads.png", label: "Meta Ads" },
    { eventKey: "facebook", icon: "facebook.png", label: "Facebook" },
    { eventKey: "instagram", icon: "instagram.png", label: "Instagram" },
    { eventKey: "linkedin", icon: "linkedin.png", label: "Linkedin" },
    { eventKey: "youtube", icon: "youtube.png", label: "Youtube" },
    { eventKey: "gsc", icon: "gsc.png", label: "GSC" },
  ];

  const matrixDataMapping = {
    keywords: keywordTopPositions[0],
    googleads: GAdsData[3],
    metaads: MetaAdsData[0],
    facebook: FbPageData[3],
    instagram: InstagramPageData[2],
    linkedin: LinkedInPageData[0],
    youtube: YouTubePageData[2],
    analytics: AnalyticsPageData[1],
    gsc: GscPageData[2],
  };

  useEffect(() => {
    const matrixData = matrixDataMapping[activeTab];
    if (matrixData) {
      setSelectMatrixData(matrixData);
      setSelectMatrix(matrixData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  useEffect(() => {
    if (projectList?.length > 0 && activeTab && selectMatrixData) {
      setTimeout(() => {
        fetchTopThree();
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectMatrixData, projectList]);

  const platformFetchers = {
    keywords: KeywordTopThree,
    googleads: GadsTopThree,
    metaads: MetaAdsTopThree,
    facebook: FbTopThree,
    instagram: InstagramTopThree,
    linkedin: LinkedinTopThree,
    youtube: YoutubeTopThree,
    analytics: AnalyticsTopThree,
    gsc: GscTopThree,
  };

  const fetchTopThree = async () => {
    setSelectPerformers("");
    try {
      const fetchFunction = platformFetchers[activeTab];
      if (fetchFunction && selectMatrixData) {
        setLoading(true);
        const { data, status } = await fetchFunction(selectMatrixData?.value);
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map(item => ({
            ...item?.project,
            ...item,
          }));
          const obj = arrList?.reduce((acc, item, index) => {
            acc[`top${index + 1}`] = item;
            return acc;
          }, {});

          if (arrList?.length > 0) {
            setSelectProject(obj?.top1);
            fetchChartList(obj?.top1?.project_id, selectMatrix?.value, selectTimeRange?.value);
          } else {
            fetchChartList(projectList[0]?.id, selectMatrix?.value, selectTimeRange?.value);
          }
          setSelectPerformers(obj);
          setProjectChartList(arrList);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error:", error);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (projectDataList?.length > 0 && !selectProject) {
      setProjectList(projectDataList);
      const firstProject = projectDataList[0];
      if (projectChartList?.length === 0) {
        setSelectProject(firstProject);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectDataList, chartData]);

  useEffect(() => {
    if (projectDataList?.length === 0) {
      setProjectList([]);
      setSelectProject("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectDataList]);

  const chartDataFetchers = {
    keywords: KeywordChartData,
    googleads: GadsChart,
    metaads: MetaAdsChartData,
    facebook: FbChartData,
    instagram: InstagramChartData,
    linkedin: LinkedinChartData,
    youtube: YoutubeChartData,
    analytics: AnalyticsChartData,
    gsc: GscChartData,
  };

  const fetchChartList = async (project_id, matrix, time_range) => {
    // setChartData([]);
    try {
      if (project_id) {
        setLoadingChart(true);
        const fetchFunction = chartDataFetchers[activeTab];
        if (fetchFunction && project_id && matrix && time_range) {
          const { data, status } = await fetchFunction(project_id, matrix, time_range);
          if (status === 200) {
            setChartData(data?.data);
          }
        }
      }
      setLoadingChart(false);
    } catch (error) {
      setLoadingChart(false);
    }
  };

  return (
    <>
      {role !== 'client' && <TopPerformers
        activeTab={activeTab}
        projectList={projectList}
        setSelectMatrixData={setSelectMatrixData}
        selectMatrixData={selectMatrixData}
        setSelectPerformers={setSelectPerformers}
        selectPerformers={selectPerformers}
        loading={loading}
        projectChartList={projectChartList}
        selectProject={selectProject}
        activePage={activePage}
      />}
      <div className='project-chart-wrapper mb-4 agency-dashboard-overview'>
        <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
          {!activePage && <div className='tab-nav-block mb-0'>
            <Nav variant="pills">
              {isArrayValid(navItems)?.map((item, index) => (
                <Nav.Item key={index}>
                  <OverlayTrigger
                    key="tooltip"
                    overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.label}</Tooltip>}
                  >
                    <Nav.Link eventKey={item.eventKey}>
                      <img src={require(`../../../assets/images/agency-icons/${item?.icon}`)} alt={item?.label} />
                      <span>{item?.label}</span>
                    </Nav.Link>
                  </OverlayTrigger>
                </Nav.Item>
              ))}
            </Nav>
          </div>}

          <div className='card card-body mb-0 mt-4'>
            <Tab.Content>
              <Tab.Pane eventKey={activeTab}>
                <ProjectChartData
                  activeTab={activeTab}
                  navItems={navItems}
                  projectList={projectList}
                  setSelectProject={setSelectProject}
                  selectProject={selectProject}
                  loading={loadingChart}
                  chartData={chartData}
                  selectMatrix={selectMatrix}
                  setSelectMatrix={setSelectMatrix}
                  selectTimeRange={selectTimeRange}
                  setSelectTimeRange={setSelectTimeRange}
                  fetchChartList={fetchChartList}
                />
              </Tab.Pane>
            </Tab.Content>
          </div>
        </Tab.Container>
      </div>
    </>
  )
}

export default ProjectChartPage
