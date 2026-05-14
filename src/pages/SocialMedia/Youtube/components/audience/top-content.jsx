import React, { useEffect, useState } from 'react'
import { Nav, Spinner, Tab } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../../helper';
import ReadMore from '../../../../../components/read-more';
import { YoutubeTopContent } from '../../../../../services/youtube';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import ExportTableData from '../../../../../components/common-table';

const TopContent = ({ acccountConnect, selectCustomDate }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState([]);
  const [activeTab, setActiveTab] = useState('video');
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (acccountConnect) {
      GetYoutubeTopContent();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, acccountConnect, activeTab]);
  const GetYoutubeTopContent = async () => {
    try {
      setLoading(true);
      var { data, status } = await YoutubeTopContent(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), activeTab, 3);
      if (status === 200) {
        setVideoData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      
    }
  }

  return (
    <div className='card mb-0 insights-location-chart-block audience-card'>
      <Tab.Container id="left-tabs-example" defaultActiveKey="video" activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>TOP CONTENT</h6>
          <Nav variant="pills" className="nav-tabs-custom-1 mb-0 ms-auto">
            {/* <li>
            <Nav.Link eventKey="all"><div className='border-line'></div><span className='all-tabs'>ALL</span></Nav.Link>
            </li> */}
            <li>
              <Nav.Link eventKey="video"><div className='border-line'></div><span>videos</span></Nav.Link>
            </li>
            <li>
              <Nav.Link eventKey="shorts"><div className='border-line'></div><span>shorts</span></Nav.Link>
            </li>
          </Nav>
          {videoData?.length > 0 && <ExportTableData
            csvdata={videoData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name={activeTab === 'video' ? 'topvideo_youtube' : 'topshorts_youtube'}
          />}
        </div>
        <Tab.Content>
          {/* <Tab.Pane eventKey="all"> </Tab.Pane> */}
          <Tab.Pane eventKey="video">
            {loading ?
              <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
              videoData?.length > 0 ?
                <div className='top-content-body youtube-content'>
                  <div className='card-body p-3'>
                    {isArrayValid(videoData)?.map((el, i) => {
                      return (
                        <>
                          <div className='reach-item' key={i}>
                            <div className='image-block'>{i + 2 ? <sup>th</sup> : ''}</div>
                            <div className='content-block'>
                              <img src={el?.thumbnail} alt="DM Cockpit" />
                              <span>{el?.title ? <ReadMore text={el?.title} maxLength={60} /> : '-'}</span>
                            </div>
                            <div className='content-item'>{el?.views ? <span>{formatCash(el?.views)}</span> : 0}</div>
                          </div>
                        </>
                      );
                    })}
                  </div>
                </div>
                :
                <div className='page-loading'><h6>No Data Found</h6></div>
            }
          </Tab.Pane>
          <Tab.Pane eventKey="shorts">
            {loading ?
              <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
              videoData?.length > 0 ?
                <div className='top-content-body youtube-content'>
                  <div className='card-body p-3'>
                    {isArrayValid(videoData)?.map((el, index) => {
                      return (
                        <>
                          <div className='reach-item' key={index}>
                            <div className='image-block'>{index + 2 ? <sup>th</sup> : ''}</div>
                            <div className='content-block'>
                              <img src={el?.thumbnail} alt="DM Cockpit" />
                              <span>{el?.title ? <ReadMore text={el?.title} maxLength={60} /> : '-'}</span>
                            </div>
                            <div className='content-item'>{el?.views ? <span>{formatCash(el?.views)}</span> : 0}</div>
                          </div>
                        </>
                      );
                    })}
                  </div>
                </div>
                :
                <div className='page-loading'><h6>No Data Found</h6></div>
            }
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </div>
  )
}

export default TopContent
