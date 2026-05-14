import React, { useEffect, useState } from 'react'
import { isArrayValid } from '../../../../../../helper';
import ReadMore from '../../../../../../components/read-more';
import { postData } from '../data';

const TopReach = () => {
  const [dataList, setDataList] = useState([]);
  useEffect(() => {
    if (postData) {
      const sortedData = postData?.data && postData?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
      const obj = sortedData?.sort((a, b) => (b.sortedData?.insights?.reach - a.sortedData?.insights?.reach));
      setDataList(obj?.slice(0, 5));
    }
  }, [postData]);

  const columns = [
    {
      dataField: 'thumbnail_url',
      text: 'post',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item, index) => {
        return (
          <>
            <div className='image-block'>{index + 2 ? <sup>th</sup> : ''}</div>
            <span>{item?.thumbnail_url ? <img src={item?.thumbnail_url} alt="" className='post-table-img' /> : '-'}</span>
          </>
        );
      },
    },
    {
      dataField: 'message',
      text: 'caption',
      formatter: (_, item) => {
        return (
          item?.message ? <ReadMore text={item?.message} maxLength={50} /> : '-'
        );
      },
    },
    {
      dataField: 'reach',
      text: 'reach',
      formatter: (_, item) => {
        return (
          item?.insights?.reach ? <span>{item?.insights?.reach}</span> : '0'
        );
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
      formatter: (_, item) => {
        return (
          item?.insights?.impressions ? <span>{item?.insights?.impressions}</span> : '0'
        );
      },
    },
    {
      dataField: 'total_interactions',
      text: 'total interactions',
      formatter: (_, item) => {
        return (
          item?.insights?.total_interactions ? <span>{item?.insights?.total_interactions}</span> : '0'
        );
      },
    },
  ];
  return (
    <div className='analytics-card card mb-0 top-content-card'>
      <div className='title-text'>
        <h6 className='mb-0'>TOP CONTENT</h6>
      </div>
      <div className='top-content-body'>
        <div className='reach-item reach-header'>
          <div className='image-block'></div>
          <div className='content-block'>caption</div>
          <div className='content-item'>reach</div>
          <div className='content-item'>impressions</div>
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
                  <div className='content-item'>{el?.insights?.impressions ? <span>{el?.insights?.impressions}</span> : '0'}</div>
                  <div className='content-item'>{el?.insights?.total_interactions ? <span>{el?.insights?.total_interactions}</span> : '0'}</div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </div>
  )
}

export default TopReach
