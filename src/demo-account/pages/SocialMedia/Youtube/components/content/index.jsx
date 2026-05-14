import React, { useEffect, useState } from 'react'
import { Nav, Tab } from 'react-bootstrap'
import { PlayListTabIcons, ShortsTabIcons, YoutubeTabIcons } from '../../../../../../components/icons/icons'
import LikesBox from './videos/likesbox';
import InsightsChart from './videos/insights-chart';
import TopVideos from './videos/top-videos';
import ViewersVideos from './videos/viewers-videos';
import PlayListTable from './playlist-table';

const ContentTabs = () => {
  const [activeTab, setActiveTab] = useState('video');
  return (
    <>
      <Tab.Container id="left-tabs-example" defaultActiveKey="video" activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
        <Nav variant="pills" className="details-page-tabs mb-3">
          <li>
            <Nav.Link eventKey="video"><div className='border-line'></div><span>videos</span><YoutubeTabIcons /></Nav.Link>
          </li>
          <li>
            <Nav.Link eventKey="shorts"><div className='border-line'></div><span>shorts</span><ShortsTabIcons /></Nav.Link>
          </li>
          <li>
            <Nav.Link eventKey="playlists"><div className='border-line'></div><span>playlists</span><PlayListTabIcons /></Nav.Link>
          </li>
        </Nav>
        <Tab.Content>
          <Tab.Pane eventKey="video">
            {activeTab === 'video' && <>
              <LikesBox />
              <InsightsChart activeTab={activeTab}/>
              <div className='row g-3 g-lg-4 youtube-content-block'>
                <div className='col-lg-12 col-xxl-4'>
                  <ViewersVideos activeTab={activeTab}/>
                </div>
                <div className='col-lg-12 col-xxl-8'>
                  <TopVideos activeTab={activeTab}/>
                </div>
              </div>
            </>}
          </Tab.Pane>
          <Tab.Pane eventKey="shorts">
            {activeTab === 'shorts' && <>
              <LikesBox/>
              <InsightsChart activeTab={activeTab}/>
              <div className='row g-3 g-lg-4 youtube-content-block'>
                <div className='col-lg-12 col-xxl-4'>
                  <ViewersVideos activeTab={activeTab}/>
                </div>
                <div className='col-lg-12 col-xxl-8'>
                  <TopVideos activeTab={activeTab} />
                </div>
              </div>
            </>}
          </Tab.Pane>
          <Tab.Pane eventKey="playlists">
            {activeTab === 'playlists' && <>
              <PlayListTable />
            </>}
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </>
  )
}

export default ContentTabs
