import React, { useEffect, useState } from 'react'
import { formatCash, isArrayValid } from '../../../../../../../helper';
import ReadMore from '../../../../../../../components/read-more';
import ExportTableData from '../../../../../../../components/common-table';
import moment from 'moment';
import { shortsTopContentData, topContentData } from '../../data';

const TopVideos = ({ activeTab }) => {
  const [videoData, setVideoData] = useState([]);
  const [showExport, setShowExport] = useState(false);
  useEffect(() => {
    if (activeTab === "video") {
      setVideoData(topContentData);
    } else if (activeTab === "shorts") {
      setVideoData(shortsTopContentData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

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
          <div className='shorts-items'>
            {isArrayValid(videoData)?.map((item, i) => {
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
        </div>
      </div>
    </>
  )
}

export default TopVideos
