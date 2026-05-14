import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../../helper';
import ReadMore from '../../../../../components/read-more';

const TopReach = ({ data, loading, setPdfData }) => {
  const [dataList, setDataList] = useState([]);

  useEffect(() => {
    if (data) {
      const obj = data.sort((a, b) => (b.data?.insights?.reach - a.data?.insights?.reach));
      setDataList(obj?.slice(0, 5));
      setPdfData((prevData) => ({
        ...prevData,
        topContent: [...obj?.slice(0, 5)],
      }));
    }
  }, [data]);

  return (
    <div className='analytics-card card mb-0 top-content-card'>
      <div className='title-text'>
        <h6 className='mb-0'>Top Content</h6>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        dataList?.length > 0 ?
          <div className='top-content-body'>
            <div className='reach-item reach-header'>
              <div className='image-block'></div>
              <div className='content-block'>caption</div>
              <div className='content-item'>reach</div>
              <div className='content-item'>interactions</div>
            </div>
            <div className='card-body p-3'>
              {isArrayValid(dataList)?.map((el, i) => {
                return (
                  <>
                    <div className='reach-item' key={i}>
                      <div className='image-block'>{i + 2 ? <sup>th</sup> : ''}</div>
                      <div className='content-block'>
                        <img src={el?.thumbnail_url} alt="DM Cockpit" />
                        <span>{el?.message ? <ReadMore text={el?.message} maxLength={75} /> : '-'}</span>
                      </div>
                      <div className='content-item'>{el?.insights?.reach ? <span>{el?.insights?.reach}</span> : '0'}</div>
                      <div className='content-item'>{el?.insights?.total_interactions ? <span>{el?.insights?.total_interactions}</span> : '0'}</div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
          :
          <div className='page-loading'><h6>No Data Found</h6></div>
      }
    </div>
  )
}

export default TopReach
