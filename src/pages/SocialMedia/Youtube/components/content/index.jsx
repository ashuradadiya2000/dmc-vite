import React, { useEffect, useState } from 'react'
import { Nav, Tab } from 'react-bootstrap'
import { PlayListTabIcons, ShortsTabIcons, YoutubeTabIcons } from '../../../../../components/icons/icons'
import LikesBox from './videos/likesbox'
import InsightsChart from './videos/insights-chart'
import ViewersVideos from './videos/viewers-videos'
import TopVideos from './videos/top-videos'
import PlayListTable from './playlist-table'
import { useParams } from 'react-router-dom'
import moment from 'moment'
import { YoutubeMetricsData } from '../../../../../services/youtube'

const ContentTabs = ({ acccountConnect, selectCustomDate, setShowReConnect, setExpireToken }) => {
  const { id } = useParams();
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [likesData, setLikesData] = useState('');
  const [activeTab, setActiveTab] = useState('video');
  useEffect(() => {
    if (acccountConnect && activeTab === 'video' || activeTab === 'shorts') {
      GetYoutubeMetrics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, acccountConnect, activeTab]);

  const GetYoutubeMetrics = async () => {
    try {
      setLoadingInsights(true);
      var { data, status } = await YoutubeMetricsData(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), activeTab);
      if (status === 200) {
        setLikesData(data?.data);
      }
      setLoadingInsights(false);
    } catch (error) {
      setLoadingInsights(false);
      setLikesData('');
      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  }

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
              <LikesBox data={likesData} loadingInsights={loadingInsights} />
              <InsightsChart data={likesData?.graph} loadingInsights={loadingInsights} />
              <div className='row g-3 g-lg-4 youtube-content-block'>
                <div className='col-lg-12 col-xxl-4'>
                  <ViewersVideos acccountConnect={acccountConnect} activeTab={activeTab} selectCustomDate={selectCustomDate} />
                </div>
                <div className='col-lg-12 col-xxl-8'>
                  <TopVideos acccountConnect={acccountConnect} activeTab={activeTab} selectCustomDate={selectCustomDate} />
                </div>
              </div>
            </>}
          </Tab.Pane>
          <Tab.Pane eventKey="shorts">
            {activeTab === 'shorts' && <>
              <LikesBox data={likesData} loadingInsights={loadingInsights} />
              <InsightsChart data={likesData?.graph} loadingInsights={loadingInsights} />
              <div className='row g-3 g-lg-4 youtube-content-block'>
                <div className='col-lg-12 col-xxl-4'>
                  <ViewersVideos acccountConnect={acccountConnect} activeTab={activeTab} selectCustomDate={selectCustomDate} />
                </div>
                <div className='col-lg-12 col-xxl-8'>
                  <TopVideos acccountConnect={acccountConnect} activeTab={activeTab} selectCustomDate={selectCustomDate} />
                </div>
              </div>
            </>}
          </Tab.Pane>
          <Tab.Pane eventKey="playlists">
            {activeTab === 'playlists' && <>
              <PlayListTable acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} setShowReConnect={setShowReConnect} setExpireToken={setExpireToken} />
            </>}
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </>
  )
}

export default ContentTabs
