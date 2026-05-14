import React from 'react'
import { formatCash } from '../../../../../../helper';

const LikesBox = () => {
  return (
    <div className='section-block'>
      <div className='row g-3 g-xxl-4'>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#0015a7` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Total Likes</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/total-likes.png')} alt="" />
              <div className='likes-content'>
                <div className='number'><sup><i className='ri-arrow-up-line text-green'></i></sup>{formatCash("1902")}</div>
                <div className='like-date-list'>
                  <strong>+ 1</strong>02 Oct 2024 - 08 Oct 2024
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#385af9` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Total Followers</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/total-followers.png')} alt="" />
              <div className='likes-content'>
                <div className='number'><sup><i className='ri-arrow-up-line text-green'></i></sup> {formatCash("9547")}</div>
                <div className='like-date-list'>
                  <strong>+ 1</strong>02 Oct 2024 - 08 Oct 2024
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#10aef1` }}>
            <div className='box-title'>Total Posts</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/total-posts.png')} alt="" />
              <div className='number'>546</div>
            </div>
          </div>
        </div>
        <div className='col-sm-6 col-md-12 col-xxl-4'>
          <div className='insights-boxs post-likes-box' style={{ "--bgcolor": `#93bde1` }}>
            <div className='box-title'>Posts Engagement</div>
            <div className='dec-content'>
              <img src={require('../../../../../../assets/images/posts-engagement.png')} alt="" />
              <ul className='likes-list'>
                <li><span>Likes</span>785</li>
                <li><span>Comments</span>420</li>
                <li><span>Shares</span>425</li>
                <li><span>Link Clicks</span>357</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LikesBox
