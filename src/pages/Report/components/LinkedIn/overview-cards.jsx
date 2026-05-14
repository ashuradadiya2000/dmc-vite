import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { calculateSum, formatCash, isArrayValid } from '../../../../helper';

const LinkedinOverviewCards = ({ data, loading, currentItem, postData }) => {
  const [metrixList, setMetrixList] = useState(null);

  useEffect(() => {
    if (data) {
      const currFollowersCount = data?.current?.organic_count + data?.current?.paid_count ?? 0;
      const preFollowersCount = data?.pre?.organic_count + data?.pre?.paid_count ?? 0;
      const totalFollowersCount = currFollowersCount - preFollowersCount || 0;

      const postDataList = postData && Object.entries(postData)?.map(([timestamp, values]) => {
        return {
          timestamp,
          ...values
        };
      });

      const uniqueVisitors = calculateSum(isArrayValid(postDataList)?.map(el => el?.uniqueImpressionsCount ?? 0));
      const visitors = calculateSum(isArrayValid(postDataList)?.map(el => el?.impressionCount ?? 0));
      const engagement = postDataList && postDataList?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0);

      const engagementCount = engagement ? (engagement / postDataList?.length) * 100 : 0;
      setMetrixList({ visitors, engagementCount, uniqueVisitors, currFollowersCount, totalFollowersCount })
    } else {
      setMetrixList('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, postData]);

  return (
    <div className='row g-3'>
      {currentItem?.tabs?.find(el => el?.value === 'visitors') && <div className='col-sm-6 col-md-4 col-xl'>
        <div className='insights-boxs' style={{ "--bgcolor": `#63B2D8` }}>
          <div className='box-title' style={{ marginBottom: '5px' }}>Visitors</div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
            <div className='dec-content'>
              <img src={require('../../../../assets/images/visitors.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>
                  {metrixList?.visitors ? formatCash(metrixList?.visitors) : 0}</div>
              </div>
            </div>}
        </div>
      </div>
      }
      {currentItem?.tabs?.find(el => el?.value === 'followers') && <div className='col-sm-6 col-md-4 col-xl'>
        <div className='insights-boxs' style={{ "--bgcolor": `#A2C2D1` }}>
          <div className='box-title'>Followers</div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
            <div className='dec-content'>
              <img src={require('../../../../assets/images/followers.png')} alt="" />
              <div className='likes-content'>
                <div className='number'><sup>{metrixList?.totalFollowersCount !== 0 && <i className={metrixList?.totalFollowersCount > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}</sup>{metrixList?.currFollowersCount ? formatCash(metrixList?.currFollowersCount) : 0}</div>
                {metrixList?.currFollowersCount && metrixList?.totalFollowersCount != 0 ? <div className='like-date-list ps-4'>
                  <strong>{metrixList?.totalFollowersCount != 0 && <>{metrixList?.totalFollowersCount > 0 ? '+' : '-'}</>} {Math.abs(metrixList?.totalFollowersCount)}</strong>
                </div> : ''}
              </div>
            </div>}
        </div>
      </div>
      }
      {currentItem?.tabs?.find(el => el?.value === 'engagement_rate') && <div className='col-sm-6 col-md-4 col-xl'>
        <div className='insights-boxs' style={{ "--bgcolor": `#00ACFF` }}>
          <div className='box-title'>Engagement Rate</div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
            <div className='dec-content'>
              <img src={require('../../../../assets/images/engagement-rate.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>
                  {metrixList?.engagementCount ? metrixList?.engagementCount?.toFixed(2) : 0}%</div>
              </div>
            </div>}
        </div>
      </div>
      }
      {currentItem?.tabs?.find(el => el?.value === 'unique_visitors') && <div className='col-sm-6 col-md-4 col-xl'>
        <div className='insights-boxs' style={{ "--bgcolor": `#007BB6` }}>
          <div className='box-title' style={{ marginBottom: '5px' }}>Unique Visitors</div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
            <div className='dec-content'>
              <img src={require('../../../../assets/images/unique-visitors.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>
                  {metrixList?.uniqueVisitors ? formatCash(metrixList?.uniqueVisitors) : 0}</div>
              </div>
            </div>}
        </div>
      </div>
      }
    </div>
  )
}

export default LinkedinOverviewCards
