import React, { useEffect, useState } from 'react'
import { Nav, OverlayTrigger, Tab, Tooltip } from 'react-bootstrap';
import { isArrayValid } from '../../../../helper';
import KeywordsChart from './project-chart/keywords-chart';
import OnpageChart from './project-chart/onpage-chart';
import AuditChart from './project-chart/audit-chart';
import BacklinkChart from './project-chart/backlink-chart';
import GoogleAdsChart from './project-chart/googleads-chart';
import MetaAdsChart from './project-chart/metaads-chart';
import FaceBookChart from './project-chart/facebook-chart';
import InstagramChart from './project-chart/instagram-chart';
import LinkedinChart from './project-chart/linkedin-chart';
import YoutubeChart from './project-chart/youtube-chart';
import AnalyticsChart from './project-chart/analytics-chart';
import GscChart from './project-chart/gsc-chart';
import { projectArrayList } from '../../../components/Header/data';
import TopPerformers from './top-performers';

const ProjectChartPage = () => {
  const [activeTab, setActiveTab] = useState('keywords');
  const [selectProject, setSelectProject] = useState("");
  const navItems = [
    { eventKey: "keywords", icon: "keywords.png", label: "Keywords" },
    { eventKey: "onpage", icon: "onpage.png", label: "On-page" },
    { eventKey: "audit", icon: "audit.png", label: "Audit" },
    { eventKey: "backlink", icon: "backlink.png", label: "Backlink" },
    { eventKey: "googleads", icon: "google-ads.png", label: "Google Ads" },
    { eventKey: "metaads", icon: "meta-ads.png", label: "Meta Ads" },
    { eventKey: "facebook", icon: "facebook.png", label: "Facebook" },
    { eventKey: "instagram", icon: "instagram.png", label: "Instagram" },
    { eventKey: "linkedin", icon: "linkedin.png", label: "Linkedin" },
    { eventKey: "youtube", icon: "youtube.png", label: "Youtube" },
    { eventKey: "analytics", icon: "analytic.png", label: "Analytics" },
    { eventKey: "gsc", icon: "gsc.png", label: "GSC" },
  ];

  useEffect(() => {
    setSelectProject(projectArrayList[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <TopPerformers activeTab={activeTab} />
      <div className='project-chart-wrapper mb-3'>
        <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
          <div className='tab-nav-block'>
            <Nav variant="pills">
              {isArrayValid(navItems)?.map((item, index) => (
                <Nav.Item key={index}>
                  <OverlayTrigger
                    key="tooltip"
                    overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.label}</Tooltip>}
                  >
                    <Nav.Link eventKey={item.eventKey}>
                      <img src={require(`../../../../assets/images/agency-icons/${item?.icon}`)} alt={item?.label} />
                      <span>{item?.label}</span>
                    </Nav.Link>
                  </OverlayTrigger>
                </Nav.Item>
              ))}
            </Nav>
          </div>
          <div className='card card-body mb-0'>
            <Tab.Content>
              <Tab.Pane eventKey="keywords"><KeywordsChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="onpage"><OnpageChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="audit"><AuditChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="backlink"><BacklinkChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="googleads"><GoogleAdsChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="metaads"><MetaAdsChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="facebook"><FaceBookChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="instagram"><InstagramChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="linkedin"><LinkedinChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="youtube"><YoutubeChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="analytics"><AnalyticsChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
              <Tab.Pane eventKey="gsc"><GscChart setSelectProject={setSelectProject} selectProject={selectProject} /></Tab.Pane>
            </Tab.Content>
          </div>
        </Tab.Container>
      </div>
    </>
  )
}

export default ProjectChartPage
