import React, { useEffect, useState } from 'react'
import { formatCash, isArrayValid } from '../../../../../../helper';
import ReadMore from '../../../../../../components/read-more';
import VideosModal from '../video-modal';
import ExportTableData from '../../../../../../components/common-table';
import moment from 'moment';
import { YoutubeTopContent } from '../../../../../../services/youtube';
import { useParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';

const TopVideos = ({ selectCustomDate, acccountConnect, activeTab }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [videoItem, setVideoItem] = useState('');
  const [show, setShow] = useState(false);
  const handleShow = (item) => {
    setVideoItem(item);
    setShow(true);
  }

  useEffect(() => {
    if (acccountConnect) {
      GetYoutubeTopContent();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, acccountConnect, activeTab]);
  const GetYoutubeTopContent = async () => {
    try {
      setLoading(true);
      var { data, status } = await YoutubeTopContent(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), activeTab);
      if (status === 200) {
        setVideoData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      setVideoData('');
      
    }
  }

  return (
    <>
      <div className='card mb-0'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>{activeTab === 'video' ? 'top videos' : 'top Shorts'}</h6>
          {videoData?.length > 0 && <ExportTableData
            csvdata={videoData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name={activeTab === 'video' ? 'topvideo_youtube' : 'topshorts_youtube'}
          />}
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
            videoData?.length > 0 ?
              <div className='shorts-items'>
                {isArrayValid(videoData)?.map((item, i) => {
                  // onClick={() => handleShow(item)} 
                  return (
                    <div className='shorts-item' key={i}>
                      <div className='image-block'>
                        <img src={item?.thumbnail} alt="" />
                        <p><ReadMore text={item?.title} maxLength={90} /></p>
                      </div>
                      <span className='total-count'>{item?.views ? formatCash(item?.views) : 0}</span>
                      <span className='total-count'>{item?.published_at ? moment(item?.published_at)?.format("DD MMM YY") : 0}</span>
                    </div>
                  );
                })}
              </div>
              :
              <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
      <VideosModal
        show={show}
        setShow={setShow}
        itemData={videoItem}
        setVideoItem={setVideoItem}
      />
    </>
  )
}

export default TopVideos
