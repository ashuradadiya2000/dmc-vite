import moment from 'moment';
import React, { useEffect, useState } from 'react'
import { isArrayValid } from '../../../../../helper';

const ReportPdf = ({ data, selectCustomDate, selectAccountList, postStatsData, locationCountry, locationChart, postData, chartImg, storyData }) => {
  const { getName } = require('country-list');
  const [likesData, setLikesData] = useState(null);
  const [likes, setLikes] = useState(null);
  const [LikesObj, setLikesObj] = useState(null);

  useEffect(() => {
    const likeItem = data?.slice(-1)[0];
    // new_like
    const new_like = data?.reduce((acc, cur) => acc + (cur?.new_like ?? 0), 0);
    const unlike = data?.reduce((acc, cur) => acc + (cur?.unlike ?? 0), 0);
    const likesObj = new_like - unlike;

    // follower
    const follower = data?.reduce((acc, cur) => acc + (cur?.follower ?? 0), 0);
    const unfollower = data?.reduce((acc, cur) => acc + (cur?.unfollower ?? 0), 0);
    const unfollowerObj = follower - unfollower;
    setLikesObj({
      likes: likesObj,
      followers: unfollowerObj
    });
    setLikes(likeItem);
    ManageListStatus(data);
  }, [data]);


  const ManageListStatus = (data) => {
    const obj = {
      like: data?.reduce((acc, cur) => acc + (cur?.like ?? 0), 0),
      comment: data?.reduce((acc, cur) => acc + (cur?.comment ?? 0), 0),
      share: data?.reduce((acc, cur) => acc + (cur?.share ?? 0), 0),
      story_like: data?.reduce((acc, cur) => acc + (cur?.story_like ?? 0), 0),
      followers_count: data?.reduce((acc, cur) => acc + (cur?.follower ?? 0), 0),
      link_clicks: data?.reduce((acc, cur) => acc + (cur?.link_clicks ?? 0), 0),
    }
    setLikesData(obj);
  }
  const styles = {
    '@page': {
      margin: 0,
    },
    '@media print': {
      footer: {
        position: 'fixed',
        bottom: 0,
      },
      header: {
        position: 'fixed',
        top: 0,
      },
    },
    insights: {
      display: 'flex',
      flexWrap: 'wrap',
      marginBottom: '15px',
      gap: '10px'
    },
    insights_boxs1: {
      borderRadius: '10px',
      padding: '8px',
      color: '#ffffff',
      backgroundColor: '#0015a7',
      flex: '1',
      height: 'auto'
    },
    insights_boxs2: {
      padding: '8px',
      color: '#ffffff',
      backgroundColor: '#385af9',
      flex: '1',
      height: 'auto'
    },
    insights_boxs3: {
      padding: '8px',
      color: '#ffffff',
      backgroundColor: '#10aef1',
      flex: '1',
      height: 'auto'
    },
    insights_boxs4: {
      padding: '8px',
      color: '#ffffff',
      backgroundColor: '#93bde1',
      flex: '1',
      height: 'auto'
    },
    boxTitle: {
      fontSize: '12px',
      marginBottom: '5px',
    },
    decContent: {
      display: 'flex',
      justifyContent: 'space-between',
      gridGap: '10px',
      alignItems: 'center',
      fontSize: '16px',
      fontWeight: '800',
      lineHeight: '1',
    },
    number: {
      paddingRight: '15px',
    },
    likesBox: {
      fontSize: '16px'
    },
    likesList: {
      padding: '0',
      margin: '0',
      listStyle: 'none',
      width: '100%',
      flexWrap: 'wrap',
      display: 'flex',
      gridGap: '10px',
      justifyContent: 'space-between',
    },
    insights_active_tab: {
      borderRadius: '10px',
      padding: '10px',
      color: '#ffffff',
      backgroundColor: '#125cde',
    },
    account_name: {
      display: 'table',
    },
    ul: {
      marginBottom: '0'
    },
    tabTitle: {
      fontSize: '20px',
      textAlign: 'center',
      fontWeight: '700',
      '@media (max-width:767px)': {
        textAlign: 'left'
      }
    },
    userImg: {
      width: '40px',
      height: '40px',
      overflow: 'hidden',
      borderRadius: '400px',
      border: '1px solid #ffffff',
      display: 'table-cell',
      verticalAlign: 'middle',
    },
    accountNameBlock: {
      display: 'table-cell',
      verticalAlign: 'middle',
    },
    platformBlock: {
      textAlign: 'right',
    },
    platform_title: {
      color: '#b6c8e5',
      display: 'block',
      marginBottom: '0',
      fontSize: '10px',
    },
    socialList: {
      listStyle: 'none',
      padding: '0',
      margin: '5px 0 0 0',
      display: 'inline-flex',
      gridGap: '8px',
    },
    social_active: {
      backgroundColor: '#ffffff',
      color: 'rgb(255, 255, 255)',
      width: '20px',
      height: '20px',
      borderRadius: '20px',
      display: 'flex',
      border: '1px solid rgb(255, 255, 255)',
      textAlign: 'center',
      alignItems: 'center',
      justifyContent: 'center'
    },
    social_icon: {
      color: 'rgb(255, 255, 255)',
      width: '20px',
      height: '20px',
      borderRadius: '20px',
      display: 'flex',
      border: '1px solid rgb(255, 255, 255)',
      textAlign: 'center',
      alignItems: 'center',
      justifyContent: 'center'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      borderSpacing: '0',
      fontSize: '10px',
    },
    th: {
      width: '80px',
      minWidth: '80px',
      padding: '3px !important',
    },
    td: {
      fontSize: '10px',
      padding: '3px !important',
    },
    image: {
      maxWidth: '100%'
    },
    margin_bottom: {
      marginBottom: '20px'
    }
  };
  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <>
      <div className='content-block'>
        <div className='insights-active-tab' style={styles.insights_active_tab}>
          <div className='row g-2'>
            <div className='col-md-4'>
              <div className='account-name-list'>
                <div style={styles.userImg}><img src={selectAccountList?.profile_img} width={40} /> </div>
                <div style={styles.accountNameBlock}>
                  <h6 style={{ marginBottom: '2px' }}>{selectAccountList?.name ? selectAccountList?.name : ''}</h6>
                  <span style={styles.platform_title}>{selectAccountList?.followers_count ? selectAccountList?.followers_count : '0'} Followers</span>
                </div>
              </div>
            </div>
            <div className='col-md-4'>
              <div style={styles.tabTitle}>Facebook</div>
            </div>
            <div className='col-md-4'>
              <div style={styles.platformBlock}>
                <span style={styles.platform_title}>Select Platform</span>
                <ul style={styles.socialList}>
                  <li style={styles.social_icon}><img src={require('../../../../../assets/images/instagram.png')} alt="" width={8} /></li>
                  <li style={styles.social_active}><img src={require('../../../../../assets/images/facebook.png')} alt="" width={8} /></li>
                  <li style={styles.social_icon}><img src={require('../../../../../assets/images/twitter.png')} alt="" width={8} /></li>
                  <li style={styles.social_icon}><img src={require('../../../../../assets/images/linkedin.png')} alt="" width={8} /></li>
                  <li style={styles.social_icon}><img src={require('../../../../../assets/images/threads.png')} alt="" width={8} /></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className='section-block' style={styles.insights}>
          <div className='insights-boxs' style={styles.insights_boxs1}>
            <div className='box-title' style={styles.boxTitle}>Total Likes</div>
            <div className='dec-content' style={styles.decContent}>
              <img src={require('../../../../../assets/images/total-likes.png')} alt="" width={16} />
              <div className='likes-content'>
                {/* <i className={LikesObj?.likes > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i> */}
                <div className='number' style={styles.number}><sup>{LikesObj?.likes !== 0 &&
                  <img src={LikesObj?.likes > 0 ? require('../../../../../assets/images/up-arrow.png') : require('../../../../../assets/images/down-arrow.png')} alt="" width={14} />}</sup> {likes?.like ? likes?.like : 0}</div>
                <div className='like-date-list'>
                  <strong>{LikesObj?.likes != 0 && <>{LikesObj?.likes > 0 ? '+' : '-'}</>} {Math.abs(LikesObj?.likes)}</strong>
                  {selectCustomDate ? <>{moment(selectCustomDate?.start).format('DD MMM YYYY')} - {moment(selectCustomDate?.end).format('DD MMM YYYY')} </> : ''}
                </div>
              </div>
            </div>
          </div>
          <div className='insights-boxs' style={styles.insights_boxs2}>
            <div className='box-title' style={styles.boxTitle}>Total Followers</div>
            <div className='dec-content' style={styles.decContent}>
              <img src={require('../../../../../assets/images/total-followers.png')} alt="" width={16} />
              <div className='likes-content'>
                <div className='number' style={styles.number}><sup>{LikesObj?.followers !== 0 && <img src={LikesObj?.followers > 0 ? require('../../../../../assets/images/up-arrow.png') : require('../../../../../assets/images/down-arrow.png')} alt="" width={14} />}</sup> {selectAccountList?.followers_count ? selectAccountList?.followers_count : 0}</div>
                <div className='like-date-list'>
                  <strong>{LikesObj?.followers != 0 && <>{LikesObj?.followers > 0 ? '+' : '-'}</>} {Math.abs(LikesObj?.followers)}</strong>
                  {selectCustomDate ? <>{moment(selectCustomDate?.start).format('DD MMM YYYY')} - {moment(selectCustomDate?.end).format('DD MMM YYYY')} </> : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='section-block' style={styles.insights}>
          <div className='insights-boxs' style={styles.insights_boxs3}>
            <div className='box-title' style={styles.boxTitle}>Total Posts</div>
            <div className='dec-content' style={styles.decContent}>
              <img src={require('../../../../../assets/images/total-posts.png')} alt="" width={16} />
              <div className='number' style={styles.number}>{postStatsData?.post_count ? postStatsData?.post_count : 0}</div>
            </div>
          </div>
          <div className='insights-boxs post-likes-box' style={styles.insights_boxs4}>
            <div className='box-title' style={styles.boxTitle}>Posts Engagement</div>
            <div className='dec-content' style={styles.decContent}>
              <img src={require('../../../../../assets/images/posts-engagement.png')} alt="" width={16} />
              <ul className='likes-list' style={styles.likesList}>
                <li style={styles.likesBox}><span>Likes</span>{postStatsData?.like_count ? postStatsData?.like_count : 0}</li>
                <li style={styles.likesBox}><span>Comments</span>{postStatsData?.comment_count ? postStatsData?.comment_count : 0}</li>
                <li style={styles.likesBox}><span>Shares</span>{postStatsData?.share_count ? postStatsData?.share_count : 0}</li>
                <li style={styles.likesBox}><span>Link Clicks</span>{likesData?.link_clicks ? likesData?.link_clicks : 0}</li>
              </ul>
            </div>
          </div>
        </div>
        {chartImg?.engagementchart ? <div className='analytics-card card'>
          <div className='title-text'>
            <h6 className='mb-0'>PAGE Engagement</h6>
          </div>
          <div className='card-body p-2 pb-0'>
            <img src={chartImg?.engagementchart} alt="" style={styles.image} />
          </div>
        </div> : ''}
        <div className='row g-2' style={styles.margin_bottom}>
          {locationChart?.length > 0 ? <div className='col-md-6'>
            <div className='analytics-card card location-chart-block'>
              <div className='title-text'>
                <h6 className='mb-0'>Top Cities</h6>
              </div>
              <div className='card-body'>
                {isArrayValid(locationChart)?.map((item, i) => {
                  const colorIndex = i % chartColor?.length;
                  const color = chartColor[colorIndex];
                  return (
                    <div className='chart-list-items' key={i}>
                      <span className='chart-title'>{item?.city}</span>
                      <div className='progress-list'>
                        <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage).toFixed(2)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax="100">
                        </div>
                        <span>{parseFloat(item?.percentage).toFixed(2)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div> : ''}
          {locationCountry?.length > 0 ? <div className='col-md-6'>
            <div className='analytics-card card location-chart-block'>
              <div className='title-text'>
                <h6 className='mb-0'>Top Countries</h6>
              </div>
              <div className='card-body'>
                {isArrayValid(locationCountry)?.map((item, i) => {
                  const colorIndex = i % chartColor?.length;
                  const color = chartColor[colorIndex];
                  return (
                    <div className='chart-list-items' key={i}>
                      <span className='chart-title'>{getName(item?.country)}</span>
                      <div className='progress-list'>
                        <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage).toFixed(2)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax="100">
                        </div>
                        <span>{parseFloat(item?.percentage).toFixed(3)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div> : ''}
        </div>
        <div className='row g-2'>
          {chartImg?.agecirclechart || chartImg?.agechart ? <div className='col-md-6'>
            <div className='analytics-card card'>
              <div className='title-text'>
                <h6 className='mb-0'>AGE & GENDER</h6>
              </div>
              <div className='card-body p-2 pb-0'>
                <img src={chartImg?.agecirclechart} alt="" style={styles.image} />
                <img src={chartImg?.agechart} alt="" style={styles.image} />
              </div>
            </div>
          </div> : ''}
          {chartImg?.impressionchart ? <div className='col-md-6'>
            <div className='analytics-card card'>
              <div className='title-text'>
                <h6 className='mb-0'>IMPRESSIONS</h6>
              </div>
              <div className='card-body p-2 pb-0'>
                <img src={chartImg?.impressionchart} alt="" style={styles.image} />
              </div>
            </div>
          </div> : ''}
        </div>
        {chartImg?.weekchart ? <div className='analytics-card card'>
          <div className='title-text'>
            <h6 className='mb-0'>FOLLOWS | UNFOLLOWS LAST 7 DAYS</h6>
          </div>
          <div className='card-body p-3'>
            <div className='card-body p-2 pb-0'>
              <img src={chartImg?.weekchart} alt="" style={styles.image} />
            </div>
          </div>
        </div> : ''}
        {postData?.length > 0 ? <div className='post-table-block'>
          <h6 style={{ fontSize: '12px' }}>Post</h6>
          <div className='gtable' style={{ pageBreakAfter: 'always' }}>
            <table className='table' style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>post</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Reactions</th>
                  <th style={styles.th}>Comments</th>
                  <th style={styles.th}>Share</th>
                  <th style={styles.th}>Avg. Watch Time</th>
                  <th style={styles.th}>Total Reactions</th>
                </tr>
              </thead>
              <tbody>
                {isArrayValid(postData)?.map((item, i) => {
                  const reactionsSum = Object.values(item?.reactions).reduce((total, value) => total + value, 0);
                  return (
                    <tr key={i}>
                      <td style={styles.td}>{item?.full_picture ? <img src={item?.full_picture} className='post-table-img' width={20} height={20} /> : '-'}</td>
                      <td style={styles.td}>{item?.view_type}</td>
                      <td style={styles.td}>
                        <div className='reactions-icon-block' style={{ flexWrap: 'wrap' }}>
                          {item?.reactions?.like ? <span><img className='icon' src={require('../../../../../assets/images/emoji/like.png')} alt='like' height={12} />{item?.reactions?.like}</span> : ''}
                          {item?.reactions?.love ? <span><img className='icon' src={require('../../../../../assets/images/emoji/love.png')} alt='love' height={12} />{item?.reactions?.love}</span> : ''}
                          {item?.reactions?.care ? <span><img className='icon' src={require('../../../../../assets/images/emoji/care.png')} alt='care' height={12} />{item?.reactions?.care}</span> : ''}
                          {item?.reactions?.haha ? <span><img className='icon' src={require('../../../../../assets/images/emoji/haha.png')} alt='haha' height={12} />{item?.reactions?.haha}</span> : ''}
                          {item?.reactions?.wow ? <span><img className='icon' src={require('../../../../../assets/images/emoji/wow.png')} alt='wow' height={12} />{item?.reactions?.wow}</span> : ''}
                          {item?.reactions?.sad ? <span><img className='icon' src={require('../../../../../assets/images/emoji/sad.png')} alt='sad' height={12} />{item?.reactions?.sad}</span> : ''}
                          {item?.reactions?.angry ? <span><img className='icon' src={require('../../../../../assets/images/emoji/angry.png')} alt='angry' height={12} />{item?.reactions?.angry}</span> : ''}
                          {item?.reactions?.thankful ? <span><img className='icon' src={require('../../../../../assets/images/emoji/thankful.png')} alt='thankful' height={12} />{item?.reactions?.thankful}</span> : ''}
                          {item?.reactions?.hundred ? <span><img className='icon hundred-icon' src={require('../../../../../assets/images/emoji/hundred.png')} alt='hundred' height={12} />{item?.reactions?.hundred}</span> : ''}
                        </div>
                      </td>
                      <td style={styles.td}>{item?.comment_count}</td>
                      <td style={styles.td}>{item?.share_count}</td>
                      <td style={styles.td}>{item?.avg_watch_time}</td>
                      <td style={styles.td}>{reactionsSum}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div> : ''}
        {storyData?.length > 0 ? <div className='post-table-block'>
          <h6 style={{ fontSize: '12px' }}>Story</h6>
          <div className='gtable' style={{ pageBreakAfter: 'always' }}>
            <table className='table' style={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '15%', minWidth: '15%' }}>Type</th>
                  <th style={styles.th}>Create time</th>
                </tr>
              </thead>
              <tbody>
                {isArrayValid(storyData)?.map((item, i) => {
                  return (
                    <tr key={i}>
                      <td style={styles.td}>{item?.media_type}</td>
                      <td style={styles.td}>{item?.creation_time ? moment(new Date(item?.creation_time * 1000).toLocaleString())?.format('DD MMM YYYY hh:mm A') : '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div> : ''}
      </div>
    </>
  )
}

export default ReportPdf
