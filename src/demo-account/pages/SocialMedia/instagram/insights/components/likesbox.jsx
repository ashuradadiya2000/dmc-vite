import React from 'react'
import { postData, pageDetail } from '../data';

const LikesBox = () => {
  return (
    <div className='section-block'>
      <div className='row g-3 g-xxl-4'>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#a308ae` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Accounts Reached</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/accounts_reached.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>17140</div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#e63cca` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Accounts Engaged</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/accounts_engaged.png')} alt="" />
              <div className='likes-content'>
                <div className='number'>540</div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#f9a98a` }}>
            <div className='box-title'>Content You Shared </div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/content_you_shared.png')} alt="" />
              <div className='number'>{pageDetail?.media_count ? pageDetail?.media_count : 0}</div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md-12 col-xxl-4'>
          <div className='insights-boxs post-likes-box' style={{ "--bgcolor": `#f7dc61` }}>
            <div className='box-title'>Reels Engagement</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/posts-engagement.png')} alt="" />
              <ul className='likes-list'>
                <li><span>Likes</span>{postData?.stats?.likes ? postData?.stats?.likes : 0}</li>
                <li><span>Comments</span>{postData?.stats?.comments ? postData?.stats?.comments : 0}</li>
                <li><span>Shares</span>{postData?.stats?.shares ? postData?.stats?.shares : 0}</li>
                <li><span>Saved</span>{postData?.stats?.saved ? postData?.stats?.saved : 0}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LikesBox
