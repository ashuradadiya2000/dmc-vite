import React, { useEffect } from 'react'
import { Spinner } from 'react-bootstrap';
import { formatCash } from '../../../../../helper';

const LikesBox = ({ data, selectAccountList, loadingInsights, postStatsData, setPdfData }) => {
  const Reached = data?.reach?.follower || data?.reach?.non_follower ? data?.reach?.follower + data?.reach?.non_follower : 0
  
  useEffect(() => {
    if (data || selectAccountList) {
      setPdfData((prevData) => ({
        ...prevData,
        metrixData: {
          likes: data?.likes ?? 0,
          comments: data?.comments ?? 0,
          reached: Reached,
          views: data?.views ?? 0,
          mediaCount: selectAccountList?.media_count ?? 0,
          postLikes: postStatsData?.likes ?? 0,
          postComments: postStatsData?.comments ?? 0,
          postShares: postStatsData?.shares ?? 0,
          postSaved: postStatsData?.saved ?? 0,
        },
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, selectAccountList]);

  return (
    <div className='section-block'>
      <div className='row g-3 g-xxl-4'>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#a308ae` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Total Reached</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/accounts_reached.png')} alt="" />
                <div className='likes-content'>
                  <div className='number'>
                    {formatCash(Reached)}</div>
                </div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#e63cca` }}>
            <div className='box-title' style={{ marginBottom: '5px' }}>Views </div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/accounts_engaged.png')} alt="" />
                <div className='likes-content'>
                  <div className='number'>
                    {data?.views ? formatCash(data?.views) : 0}</div>
                </div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md'>
          <div className='insights-boxs' style={{ "--bgcolor": `#f9a98a` }}>
            <div className='box-title'>Content Interactions</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/content_you_shared.png')} alt="" />
                <div className='number'>{data?.total_interactions ? formatCash(data?.total_interactions) : 0}</div>
              </div>}
          </div>
        </div>
        <div className='col-sm-6 col-md-12 col-xxl-4'>
          <div className='insights-boxs post-likes-box' style={{ "--bgcolor": `#f7dc61` }}>
            <div className='box-title'>Total Post</div>
            {loadingInsights ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <div className='dec-content'>
                <img src={require('../../../../../assets/images/posts-engagement.png')} alt="" />
                <ul className='likes-list'>
                  <li><span>Likes</span>{postStatsData?.likes ? postStatsData?.likes : 0}</li>
                  <li><span>Comments</span>{postStatsData?.comments ? postStatsData?.comments : 0}</li>
                  <li><span>Shares</span>{postStatsData?.shares ? postStatsData?.shares : 0}</li>
                  <li><span>Saved</span>{postStatsData?.saved ? postStatsData?.saved : 0}</li>
                </ul>
              </div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LikesBox
