import React from 'react'
import { calculateSum, formatCash, isArrayValid } from '../../../../../../helper';
import { postInsights } from '../data';

const LikesBox = () => {
  const dataList = postInsights && Object.entries(postInsights)?.map(([timestamp, values]) => {
    return {
      timestamp,
      ...values
    };
  });
  const visitors = calculateSum(isArrayValid(dataList)?.map(el => el?.impressionCount));

  return (
    <div className='section-block'>
      <div className='row g-3 g-xxl-4'>
        <div className='col-sm-6 col-md-4 col-xl'>
          <div className='insights-boxs' style={{ "--bgcolor": `#63B2D8` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Visitors</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/visitors.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>
                  {visitors ? formatCash(visitors) : 0}</div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md-4 col-xl'>
          <div className='insights-boxs' style={{ "--bgcolor": `#A2C2D1` }}>
            <div className='box-title'>Followers</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/followers.png')} alt="" />
              <div className='likes-content'>
                <div className='number'><sup><i className='ri-arrow-down-line text-red'></i></sup>4</div>
                <div className='like-date-list ps-4'>
                  <strong>- 7</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md-4 col-xl'>
          <div className='insights-boxs' style={{ "--bgcolor": `#00ACFF` }}>
            <div className='box-title'>Engagement Rate</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/engagement-rate.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>6.53%</div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md-4 col-xl'>
          <div className='insights-boxs' style={{ "--bgcolor": `#007BB6` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Unique Visitors</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/unique-visitors.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>{formatCash('500')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LikesBox
