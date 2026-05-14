import React, { useEffect, useState } from 'react'
import { AnalyticsIcons, CrownIcons, FacebookWhiteIcons, FBMetaAdsIcons, GoogleAdsIcons, GoogleConsoleIcons, InstagramWhiteIcons, RankingIcons, LinkedinWhiteIcons, RocketIcons, TopPerformersIcons, YouTubeIcons } from '../../../components/icons/icons'
import getSymbolFromCurrency from 'currency-symbol-map';
import { MatrixChartDropdown } from './project-chart/common-chart';
import { ChartDropDownList } from './project-chart/dropdown-menu';
import { formatCash, getFaviconUrl, LoadingMessage, safeBtoa } from '../../../helper';
import { useNavigate } from 'react-router-dom';

const TopPerformers = ({ activeTab, projectChartList, setSelectMatrixData, selectMatrixData, selectPerformers, setSelectPerformers, loading, activePage }) => {
  const [matrixData, setMatrixData] = useState([]);
  const navigate = useNavigate();

  const pageUrl = {
    keywords: 'detail',
    googleads: 'google-ads',
    metaads: 'facebook',
    facebook: 'facebook-insights',
    instagram: 'ins-insights',
    linkedin: 'linkedin-insights',
    youtube: 'youtube',
    analytics: 'google-analytics',
    gsc: 'google-console',
  };
  const PerformerTooltip = ({ url, title, count, description, currency, trophy, projectData }) => {
    const totalCount = description?.value === 'bounce_rate' || description?.value === 'avg_session_duration' || description?.value === 'position' || description?.value === 'ctr' || description?.value === 'conversion_rate' ? count?.toFixed(2) : formatCash(count)

    const handleNavigate = () => {
      localStorage.setItem('table_name', btoa(projectData?.id));
      localStorage.setItem('project_title', safeBtoa(projectData?.title));
      localStorage.setItem('project_name', btoa(projectData?.url));
      localStorage.setItem("menu_item", pageUrl[activeTab]);
      if (activeTab === 'keywords') {
        localStorage.setItem('chart_active', 'average');
      }
      navigate(`/project/${btoa(projectData?.id)}/${pageUrl[activeTab]}`);
    }
    return (
      <div className='performers-tooltip' onClick={handleNavigate}>
        <div className='card-item'>
          {/* <span><Link to={url} target='_blank' alt="">{url}</Link></span> */}
          <span className='text-capitalize'>{title ? title : ''}</span>
          <h6>{description?.value === 'cost' && getSymbolFromCurrency(currency)}{totalCount ?? 0}{description?.value === 'ctr' ? '%' : ''}</h6>
          <p>{description?.label}</p>
        </div>
        <div className='right-content'>
          <img src={require(`../../../assets/images/agency-icons/${trophy}.png`)} alt={`${trophy}`} />
          {/* <span>{title ? title : ''}</span> */}
        </div>
      </div>
    );
  };

  useEffect(() => {
    setSelectPerformers("");
    setSelectMatrixData("");
    const matrixData = ChartDropDownList[activeTab];
    if (matrixData) {
      setMatrixData(matrixData);
    }
  }, [activeTab]);

  const dashboardTitles = {
    "/ranking-dashboard": "- Ranking",
    "/google-ads-dashboard": "- Google Ads",
    "/fbmeta-dashboard": "- Meta Ads",
    "/facebook-dashboard": "- Facebook",
    "/instagram-dashboard": "- Instagram",
    "/linkedin-dashboard": "- Linkedin",
    "/youtube-dashboard": "- Youtube",
    "/analytics-dashboard": "- Google Analytics",
    "/console-dashboard": "- Google Search Console",
  };

  const dashboardIcons = {
    "/ranking-dashboard": <RankingIcons />,
    "/google-ads-dashboard": <GoogleAdsIcons />,
    "/fbmeta-dashboard": <FBMetaAdsIcons />,
    "/facebook-dashboard": <FacebookWhiteIcons />,
    "/instagram-dashboard": <InstagramWhiteIcons />,
    "/linkedin-dashboard": <LinkedinWhiteIcons />,
    "/youtube-dashboard": <YouTubeIcons />,
    "/analytics-dashboard": <AnalyticsIcons />,
    "/console-dashboard": <GoogleConsoleIcons />,
  };

  return (
    <div className='top-performers-block agency-dashboard-overview'>
      <div className='card card-body pb-sm-0 mb-0'>
        <div className='title-block'>
          <div className='icons'><TopPerformersIcons /></div>
          <span className='icons-title text-capitalize'>Top Performers {activePage ? <>{dashboardTitles[window.location.pathname]}
            {/* <span>{dashboardIcons[window.location.pathname]}</span> */}
          </> : ""}
          </span>
          <div className='title-list-block d-flex mb-0 ms-md-auto'>
            <MatrixChartDropdown
              matrixData={matrixData}
              value={selectMatrixData ?? ''}
              onChange={(obj) => {
                setSelectMatrixData(obj);
              }}
            />
          </div>
        </div>
        {loading ? <LoadingMessage className='page-loading' /> :
          projectChartList?.length > 0 ?
            <>
              <div className="performers-chart-block">
                {selectPerformers?.top3 && <div className='performers-card card-3'>
                  <div className="card-items rocket-3">
                    <PerformerTooltip
                      url={selectPerformers?.top3?.project?.url}
                      title={selectPerformers?.top3?.project?.title}
                      count={selectPerformers?.top3?.[activeTab === 'keywords' ? `ranking_${selectMatrixData?.value}` : selectMatrixData?.value]}
                      description={selectMatrixData}
                      currency={selectPerformers?.top3?.currency}
                      trophy="bronze-trophy"
                      projectData={selectPerformers?.top3}
                    />
                    <div className='rocket-img'>
                      <RocketIcons image={getFaviconUrl(selectPerformers?.top3?.project?.url)} />
                      <img src={require('../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
                    </div>
                  </div>
                  <img src={require('../../../assets/images/agency-icons/rocket-box3.png')} alt="" className="rocket-box" />
                </div>}
                {selectPerformers?.top1 && <div className='performers-card card-1'>
                  <div className="card-items rocket-1">
                    <PerformerTooltip
                      url={selectPerformers?.top1?.project?.url}
                      title={selectPerformers?.top1?.project?.title}
                      count={selectPerformers?.top1?.[activeTab === 'keywords' ? `ranking_${selectMatrixData?.value}` : selectMatrixData?.value]}
                      description={selectMatrixData}
                      currency={selectPerformers?.top1?.currency}
                      trophy="gold-trophy"
                      projectData={selectPerformers?.top1}
                    />
                    <div className='rocket-img'>
                      <div className='crown-img'>
                        <CrownIcons />
                      </div>
                      <RocketIcons image={getFaviconUrl(selectPerformers?.top1?.project?.url)} />
                      <img src={require('../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
                    </div>
                  </div>
                  <img src={require('../../../assets/images/agency-icons/rocket-box1.png')} alt="" className="rocket-box" />
                </div>}
                {selectPerformers?.top2 && <div className='performers-card card-2'>
                  <div className="card-items rocket-2">
                    <PerformerTooltip
                      url={selectPerformers?.top2?.project?.url}
                      title={selectPerformers?.top2?.project?.title}
                      count={selectPerformers?.top2?.[activeTab === 'keywords' ? `ranking_${selectMatrixData?.value}` : selectMatrixData?.value]}
                      description={selectMatrixData}
                      currency={selectPerformers?.top2?.currency}
                      trophy="silver-trophy"
                      projectData={selectPerformers?.top2}
                    />
                    <div className='rocket-img'>
                      <RocketIcons image={getFaviconUrl(selectPerformers?.top2?.project?.url)} />
                      <img src={require('../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
                    </div>
                  </div>
                  <img src={require('../../../assets/images/agency-icons/rocket-box2.png')} alt="" className="rocket-box" />
                </div>}
              </div>
            </> : <div className='google-loading page-loading'>No Data Found</div>}
      </div>
    </div>
  )
}

export default TopPerformers
