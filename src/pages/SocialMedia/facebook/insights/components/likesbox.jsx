import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../helper';

const LikesBox = ({ data, loadingInsights, postStatsData }) => {
  const [likesData, setLikesData] = useState(null);

  useEffect(() => {
    ManageListStatus(data);
  }, [data]);

  const ManageListStatus = (data) => {
    const obj = {
      page_views: data?.reduce((acc, cur) => acc + (cur?.page_views ?? 0), 0),
      impression: data?.reduce((acc, cur) => acc + (cur?.total_impressions ?? 0), 0),
      engagement: data?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0),
      link_clicks: data?.reduce((acc, cur) => acc + (cur?.link_clicks ?? 0), 0),
    }
    setLikesData(obj);
  }

  return (
    <div className='section-block'>
      <div className='row g-3 g-xxl-4'>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#0015a7` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Total Page Views</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/accounts_reached.png')} alt="" />
                <div className='likes-content'>
                  <div className='number'>
                    {likesData?.page_views ? formatCash(likesData?.page_views) : 0}
                  </div>
                </div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#385af9` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Reach</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/accounts_engaged.png')} alt="" />
                <div className='likes-content'>
                  <div className='number'>
                    {likesData?.impression ? formatCash(likesData?.impression) : 0}</div>
                </div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#10aef1` }}>
            <div className='box-title'>Content Interactions</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/total-posts.png')} alt="" />
                <div className='number'>{likesData?.engagement ? likesData?.engagement : 0}</div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md-12 col-xxl-4'>
          <div className='insights-boxs post-likes-box' style={{ "--bgcolor": `#93bde1` }}>
            <div className='box-title'>Total Post</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/posts-engagement.png')} alt="" />
                <ul className='likes-list'>
                  <li><span>Likes</span>{postStatsData?.like_count ? postStatsData?.like_count : 0}</li>
                  <li><span>Comments</span>{postStatsData?.comment_count ? postStatsData?.comment_count : 0}</li>
                  <li><span>Shares</span>{postStatsData?.share_count ? postStatsData?.share_count : 0}</li>
                  <li><span>Link Clicks</span>{likesData?.link_clicks ? likesData?.link_clicks : 0}</li>
                </ul>
              </div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LikesBox
