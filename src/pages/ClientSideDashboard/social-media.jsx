import React, { useEffect, useState } from 'react'
import { calculateSum, errorToast, getPercentage, isArrayValid, LoadingMessage } from '../../helper';
import { Nav, Tab } from 'react-bootstrap';
import { DashboardViewBtn, FacebookWhiteIcons, InstagramWhiteIcons, LinkedinWhiteIcons, NodataImage, PlanAccessImage, UpgradePlanImage, YoutubeWhiteIcons } from '../../components/icons/icons';
import { useParams } from 'react-router-dom';
import { InstaGetInsightAccount, LinkedinGetInsightAccount, MetaGetInsightAccount } from '../../services/google-api';
import { FacebookOverviewDashboard, FbPostData } from '../../services/facebook-meta';
import moment from 'moment';
import { InstaOverviewDashboard } from '../../services/instagram';
import { InsightsPostData, LinkedinAccountDetails } from '../../services/linkedin';
import { YoutubeMetricsData } from '../../services/youtube';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { useSelector } from 'react-redux';
import usePermission from '../../helper/usePermission';
import { CardItem, GenerateSliderData, SliderStatusCard } from './data';

const SocialMedia = ({ connectionFlag, dateList, dateYoutubeList, dateStatus }) => {
  const { id } = useParams();
  const [insightId, setInsightId] = useState(null);
  const [FbInsightId, setFbInsightId] = useState('');
  const [InstaInsightId, setInstaInsightId] = useState('');
  const [loading, setLoading] = useState(false);
  const [youtubeLoading, setYoutubeLoading] = useState(false);
  const [fbloading, setFbLoading] = useState(false);
  const [instaLoading, setInstaLoading] = useState(false);
  const [allDataList, setAllDataList] = useState(null);
  const [instaDataList, setInstaDataList] = useState(null);
  const [youtubeDataList, setYoutubeDataList] = useState(null);
  const [fbDataList, setFbDataList] = useState('');
  const [linkedinAccount, setLinkedinAccount] = useState('');
  const [linkedinData, setLinkedinData] = useState([]);
  const [linkedinPreviousData, setLinkedinPreviousData] = useState([]);
  const [activeTab, setActiveTab] = useState('facebook_tab');
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const controller = new AbortController();
  const [fbExpireToken, setFbExpireToken] = useState('');
  const [linkedinExpireToken, setLinkedinExpireToken] = useState('');
  const [instaExpireToken, setInstaExpireToken] = useState('');
  const [youtubeExpireToken, setYoutubeExpireToken] = useState('');
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const [errorMessage, setErrorMessage] = useState(null);

  const getDaysDifference = (startDate, endDate) => {
    const start = moment(startDate);
    const end = moment(endDate);
    return end.diff(start, 'days');
  };

  const subtractDays = (dateString, days) => {
    return moment(dateString).subtract(days, 'days').format('YYYY-MM-DD');
  };
  const adjustedStartDate = moment(dateYoutubeList?.start).subtract(1, 'day').format('YYYY-MM-DD');
  const daysToSubtract = getDaysDifference(adjustedStartDate, dateYoutubeList?.end);

  const previousDate = {
    start: subtractDays(dateYoutubeList?.start, daysToSubtract),
    end: subtractDays(dateYoutubeList?.end, daysToSubtract)
  };

  useEffect(() => {
    if (connectionFlag?.is_insight_fb === 1 && social_media_profiles === 'true') {
      FbGetAccounts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const FbGetAccounts = async () => {
    setFbInsightId('');
    try {
      var { data, status } = await MetaGetInsightAccount(atob(id));
      if (status === 200) {
        setFbInsightId(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (FbInsightId?.fb_insight_token) {
      FbGetMatrix();
      FbGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, FbInsightId]);

  const FbGetMatrix = async () => {
    try {
      setFbExpireToken('')
      setFbLoading(true);
      const payload = {
        project_id: atob(id),
        access_token: FbInsightId?.fb_insight_token,
        page_id: FbInsightId?.fb_insight_id,
        date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FacebookOverviewDashboard(payload, controller);
      if (status === 200) {
        setAllDataList(data);
      }
      setFbLoading(false);
    } catch (error) {
      setFbLoading(false);
      if (error?.response?.data?.data?.error?.error_subcode === 492) {
        setFbExpireToken(error?.response?.data)
      } else if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          facebook: error?.response?.data?.message,
        }));
      }
    }
  };

  const FbGetPostData = async () => {
    try {
      const payload = {
        project_id: atob(id),
        access_token: FbInsightId?.fb_insight_token,
        page_id: FbInsightId?.fb_insight_id,
        date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbPostData(payload);
      if (status === 200) {
        setFbDataList(data?.stats);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (connectionFlag?.is_insight_insta === 1 && social_media_profiles === 'true') {
      InstaGetAccounts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const InstaGetAccounts = async () => {
    setInstaInsightId('');
    try {
      var { data, status } = await InstaGetInsightAccount(atob(id));
      if (status === 200) {
        setInstaInsightId(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (InstaInsightId?.insta_acc_id) {
      InstaGetMatrix();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, InstaInsightId]);

  const InstaGetMatrix = async () => {
    try {
      setInstaLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: InstaInsightId?.insta_acc_id,
        date_range: "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaOverviewDashboard(payload, controller);
      if (status === 200) {
        setInstaDataList(data);
      }
      setInstaLoading(false);
    } catch (error) {
      setInstaLoading(false);
      if (error?.response?.status === 422) {
        setInstaExpireToken(error?.response?.data)
      } else if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          instagram: error?.response?.data?.message,
        }));
      }
    }
  };

  useEffect(() => {
    if (connectionFlag?.is_linkedin === 1 && social_media_profiles === 'true') {
      LinkedinGetAccounts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const LinkedinGetAccounts = async () => {
    setInsightId('');
    try {
      var { data, status } = await LinkedinGetInsightAccount(atob(id));
      if (status === 200) {
        setInsightId(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (insightId?.linkedin_page_id) {
      LinkedinGetAccountDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insightId]);

  const LinkedinGetAccountDetails = async () => {
    try {
      var { data, status } = await LinkedinAccountDetails(atob(id), insightId?.linkedin_page_id);
      if (status === 200) {
        setLinkedinAccount(data?.data);
      }
    } catch (error) {
      if (error?.response?.status == 422) {
        setLinkedinExpireToken(error?.response?.data);
      }
    }
  };

  useEffect(() => {
    if (insightId?.linkedin_page_id) {
      LinkedinPostList();
      LinkedinPreviousPostList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateYoutubeList, insightId]);

  const LinkedinPostList = async () => {
    try {
      setLoading(true);
      var { data, status } = await InsightsPostData(atob(id), moment(dateYoutubeList?.start).format('YYYY-MM-DD'), moment(dateYoutubeList?.end).format('YYYY-MM-DD'), insightId?.linkedin_page_id);
      if (status === 200) {
        const dataList = data?.data && Object.entries(data?.data)?.map(([timestamp, values]) => {
          return {
            timestamp,
            ...values
          };
        });
        setLinkedinData(dataList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          linkedin: error?.response?.data?.message,
        }));
      }
    }
  }

  const LinkedinPreviousPostList = async () => {
    try {
      setLoading(true);
      var { data, status } = await InsightsPostData(atob(id), moment(previousDate?.start).format('YYYY-MM-DD'), moment(previousDate?.end).format('YYYY-MM-DD'), insightId?.linkedin_page_id);
      if (status === 200) {
        const dataList = data?.data && Object.entries(data?.data)?.map(([timestamp, values]) => {
          return {
            timestamp,
            ...values
          };
        });
        setLinkedinPreviousData(dataList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  const engagement = linkedinData && linkedinData?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0);
  const engagementCount = (engagement / linkedinData?.length) * 100;

  useEffect(() => {
    if (connectionFlag?.is_youtube === 1 && social_media_profiles === 'true') {
      GetYoutubeMetrics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag, dateYoutubeList]);

  const GetYoutubeMetrics = async () => {
    try {
      setYoutubeLoading(true);
      var { data, status } = await YoutubeMetricsData(atob(id), moment(dateYoutubeList?.start).format('YYYY-MM-DD'), moment(dateYoutubeList?.end).format('YYYY-MM-DD'), '');
      if (status === 200) {
        setYoutubeDataList(data?.data);
      }
      setYoutubeLoading(false);
    } catch (error) {
      setYoutubeLoading(false);
      if (error?.response?.status == 422) {
        setYoutubeExpireToken(error?.response?.data);
      } else if (error?.response?.status !== 401) {
        setErrorMessage((prevData) => ({
          ...prevData,
          youtube: error?.response?.data?.message,
        }));
      }
    }
  }

  const facebookData = [
    GenerateSliderData(allDataList?.curr_data?.insight?.follower ?? 0, allDataList?.curr_data?.insight?.unfollower ?? 0, 'follower', dateStatus),
    GenerateSliderData(allDataList?.curr_data?.insight?.impression ?? 0, allDataList?.pre_data?.insight?.impression ?? 0, 'impression', dateStatus)
  ]?.filter(Boolean);

  const instagramData = [
    GenerateSliderData(instaDataList?.curr_data?.insight?.follower_count ?? 0, instaDataList?.pre_data?.insight?.follower_count ?? 0, 'insta-follower', dateStatus),
    GenerateSliderData(instaDataList?.curr_data?.insight?.reach ?? 0, instaDataList?.pre_data?.insight?.reach ?? 0, 'insta-reach', dateStatus)
  ]?.filter(Boolean);

  const youtubeData = [
    GenerateSliderData(youtubeDataList?.curr?.subscriber_lost ?? 0, youtubeDataList?.pre?.subscriber_lost ?? 0, 'youtube-subscriber', dateStatus),
    GenerateSliderData(youtubeDataList?.curr?.views ?? 0, youtubeDataList?.pre?.views ?? 0, 'youtube-views', dateStatus),
    GenerateSliderData(youtubeDataList?.curr?.comments ?? 0, youtubeDataList?.pre?.comments ?? 0, 'youtube-comments', dateStatus),
  ]?.filter(Boolean);

  const linkedinMetrics = [
    {
      key: "commentCount",
      threshold: 8,
      positiveMessage: "Great! People are talking about your post!",
      negativeMessage: "Fewer comments this time. Try sparking a conversation!",
    },
    {
      key: "uniqueImpressionsCount",
      threshold: 10,
      positiveMessage: "Your post is getting noticed by more people!",
      negativeMessage: "Fewer people saw your post. Boost its reach!",
    },
    {
      key: "likeCount",
      threshold: 7,
      positiveMessage: "People are liking your content!",
      negativeMessage: "Not getting enough likes? Try something fresh!",
    },
    {
      key: "shareCount",
      threshold: 5,
      positiveMessage: "Your post is being shared!",
      negativeMessage: "Not many shares. Make your content more shareable!",
    },
  ];

  const linkedinDataList = isArrayValid(linkedinMetrics)?.map(({ key, threshold, positiveMessage, negativeMessage }) => {
    const currValue = calculateSum(isArrayValid(linkedinData)?.map(el => el?.[key] ?? 0));
    const prevValue = calculateSum(isArrayValid(linkedinPreviousData)?.map(el => el?.[key] ?? 0));

    return {
      value: getPercentage(currValue, prevValue),
      threshold,
      positiveMessage,
      negativeMessage,
    };
  })?.filter(item => item?.value !== 0 && !isNaN(item?.value));

  const dayData = {
    "last_7d": "7",
    "last_15d": "15",
    "last_30d": "30",
    "last_90d": "90",
  };

  const renderMessageContent = (item) => {
    const days = `${dayData[item?.dateLabel]} Days`;
    const countAbs = item?.count ? Math.abs(item?.count) : 0;

    if (item?.label === 'follower') {
      return item?.count >= 0
        ? `Amazing! You've gained ${countAbs} new followers on Facebook in ${days}. Keep up the great work!`
        : `It looks like you've lost ${countAbs} followers on Facebook in ${days}. Let’s analyze and adjust for a comeback!`;
    }

    if (item?.label === 'impression') {
      return item?.count >= 0
        ? `Post interactions are up by ${countAbs} on Facebook. Keep your audience engaged with more great content!`
        : `Post interactions have dropped by ${countAbs} this week on Facebook. Let's increase engagement with fresh ideas!`;
    }
    if (item?.label === 'insta-follower') {
      return item?.count >= 0
        ? `Incredible! You've gained ${countAbs} new followers on Instagram. Your content is really resonating!`
        : `You’re down by ${countAbs} followers on Instagram. Time to refresh your content and re-engage your audience!`;
    }
    if (item?.label === 'insta-reach') {
      return item?.count >= 0
        ? `Great job! Your Instagram reach has increased by ${countAbs}. Keep reaching more people!`
        : `Your Instagram reach has reduced by ${countAbs}. Let's use new hashtags and stories to regain visibility!`;
    }

    if (item?.label === 'youtube-subscriber') {
      return item?.count >= 0
        ? `You've gained ${countAbs} new subscribers on YouTube. Your channel is growing stronger!`
        : `Your YouTube subscribers dropped by ${countAbs} this week. Let’s tweak your content to regain momentum!`;
    }
    if (item?.label === 'youtube-views') {
      return item?.count >= 0
        ? `Your YouTube views increased by ${countAbs}. Keep creating engaging content!`
        : `Video views are down by ${countAbs} on YouTube. Time to experiment with different formats!`;
    }
    if (item?.label === 'youtube-comments') {
      return item?.count >= 0
        ? `Comments on your YouTube videos are up by ${countAbs}. Keep the conversation going!`
        : `Comments on your YouTube videos have fallen by ${countAbs}. Responding more quickly could help increase engagement!`;
    }

    return null;
  };

  const hasConnection = connectionFlag?.is_insight_fb === 1 || connectionFlag?.is_insight_insta === 1 || connectionFlag?.is_linkedin === 1 || connectionFlag?.is_youtube === 1;

  const activeTabData = {
    facebook_tab: facebookData,
    instagram_tab: instagramData,
    linkedin_tab: linkedinDataList,
    youtube_tab: youtubeData,
  }

  return (
    <>
      <div className='card mb-0 font-18'>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>social media</h6>
          <DashboardViewBtn name={activeTab === 'facebook_tab' ? 'facebook-insights' : activeTab === 'instagram_tab' ? 'ins-insights' : activeTab === 'linkedin_tab' ? 'linkedin-insights' : activeTab === 'youtube_tab' ? 'youtube' : ''} />
        </div>
        {social_media_profiles === 'false' ? <div className='card-body p-3'><UpgradePlanImage /></div> :
          <div className={`card-body p-3 social-media-tabs ${(!hasConnection || activeTabData[activeTab]?.length === 0) ? 'no-connect-data' : ''}`} >
            <Tab.Container id="left-tabs-example" defaultActiveKey='facebook_tab' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
              <Nav variant="pills">
                {hasPermissions(['facebook']) && <Nav.Item>
                  <Nav.Link eventKey="facebook_tab" style={{ "--bg-gradient": '90deg, #125CDE 0%, #125CDE 50%', "--boder": '#125CDE' }}><FacebookWhiteIcons /></Nav.Link>
                </Nav.Item>}
                {hasPermissions(['instagram']) && <Nav.Item>
                  <Nav.Link eventKey="instagram_tab" style={{ "--bg-gradient": '90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%', "--boder": '#A308AE' }}><InstagramWhiteIcons /></Nav.Link>
                </Nav.Item>
                }
                {hasPermissions(['linkedin']) && <Nav.Item>
                  <Nav.Link eventKey="linkedin_tab" style={{ "--bg-gradient": '90deg, #0077B5 0%, #0077B5 50%', "--boder": '#0077B5' }}><LinkedinWhiteIcons /></Nav.Link>
                </Nav.Item>
                }
                {hasPermissions(['youtube']) && <Nav.Item>
                  <Nav.Link eventKey="youtube_tab" style={{ "--bg-gradient": '90deg, #ff0000 0%, #ff0000 50%', "--boder": '#ff0000' }}><YoutubeWhiteIcons /></Nav.Link>
                </Nav.Item>
                }
              </Nav>
              <Tab.Content>
                <Tab.Pane eventKey="facebook_tab">
                  <div className='card-body-block'>
                    {errorMessage?.facebook ? <div className="nodata-found text-danger">{errorMessage?.facebook}</div> : fbloading ? <LoadingMessage className="page-loading" /> : (FbInsightId?.fb_insight_token === null || connectionFlag?.is_insight_fb === 0) ? <PlanAccessImage name='facebook-insights' /> : allDataList ?
                      <div className='social-card-items' style={{ '--color': '#125CDE' }}>
                        <CardItem
                          current={allDataList?.curr_data?.insight?.like}
                          previous={allDataList?.pre_data?.insight?.like}
                          title='Total Likes'
                          loading={loading}
                        />
                        <CardItem
                          totalFollowers={allDataList?.curr_data?.followers_count}
                          current={allDataList?.curr_data?.insight?.follower}
                          previous={allDataList?.curr_data?.insight?.unfollower}
                          title='Total Followers'
                          loading={loading}
                        />
                        <CardItem
                          current={allDataList?.curr_data?.insight?.posts}
                          previous={allDataList?.pre_data?.insight?.posts}
                          title='Total Posts'
                          loading={loading}
                        />
                        <CardItem
                          current={allDataList?.curr_data?.insight?.organic_impressions}
                          previous={allDataList?.pre_data?.insight?.organic_impressions}
                          title='Organic Impressions'
                          loading={loading}
                        />
                        <CardItem
                          current={fbDataList?.share_count}
                          title='Total Shares'
                          loading={loading}
                        />
                        <CardItem
                          current={fbDataList?.comment_count}
                          title='Total Comments'
                          loading={loading}
                        />
                        <CardItem
                          current={allDataList?.curr_data?.insight?.link_clicks}
                          previous={allDataList?.pre_data?.insight?.link_clicks}
                          title='Total Link Clicks'
                          loading={loading}
                        />
                        <CardItem
                          current={allDataList?.curr_data?.insight?.impression}
                          previous={allDataList?.pre_data?.insight?.impression}
                          title='Total Reach'
                          loading={loading}
                        />
                      </div>
                      : fbExpireToken?.message ? <div className="nodata-found text-danger">{fbExpireToken?.message}</div> : <NodataImage />}
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="instagram_tab">
                  <div className='card-body-block'>
                    {errorMessage?.instagram ? <div className="nodata-found text-danger">{errorMessage?.instagram}</div> : instaLoading ? <LoadingMessage className="page-loading" /> : (InstaInsightId?.insta_acc_id === null || connectionFlag?.is_insight_insta === 0) ? <PlanAccessImage name='ins-insights' /> : instaDataList ?
                      <div className='social-card-items' style={{ '--color': '#ae11b3' }}>
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.likes}
                          previous={instaDataList?.pre_data?.insight?.likes}
                          title='Total Likes'
                        />
                        <CardItem
                          loading={loading}
                          totalFollowers={instaDataList?.curr_data?.total_followers}
                          current={instaDataList?.curr_data?.insight?.follower_count}
                          title='Total Followers'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.posts}
                          title='Total Posts'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.reach}
                          previous={instaDataList?.pre_data?.insight?.reach}
                          title='Total Reach'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.shares}
                          previous={instaDataList?.pre_data?.insight?.shares}
                          title='Total Shares'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.comments}
                          previous={instaDataList?.pre_data?.insight?.comments}
                          title='Total Comments'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.saves}
                          previous={instaDataList?.pre_data?.insight?.saves}
                          title='Total Saved'
                        />
                        <CardItem
                          loading={loading}
                          current={instaDataList?.curr_data?.insight?.views}
                          previous={instaDataList?.pre_data?.insight?.views}
                          title='Total Views'
                        />
                      </div>
                      : instaExpireToken?.message ? <div className="nodata-found text-danger">{instaExpireToken?.message}</div> : <NodataImage />}
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="linkedin_tab">
                  <div className='card-body-block'>
                    {errorMessage?.linkedin ? <div className="nodata-found text-danger">{errorMessage?.linkedin}</div> : loading ? <LoadingMessage className="page-loading" /> : (insightId?.linkedin_page_id === null || connectionFlag?.is_linkedin === 0) ? <PlanAccessImage name='linkedin-insights' /> : linkedinData?.length > 0 ?
                      <div className='social-card-items' style={{ '--color': '#0077B5' }}>
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.likeCount))}
                          title='Total Likes'
                        />
                        <CardItem
                          loading={loading}
                          totalFollowers={linkedinAccount?.followers}
                          // current={allDataList?.curr_data?.insight?.follower_count}
                          title='Total Followers'
                        />
                        <CardItem
                          loading={loading}
                          current={engagementCount ? engagementCount?.toFixed(1) : 0}
                          title='Total Engagement'
                          percentage={true}
                        />
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.uniqueImpressionsCount))}
                          title='Total Unique Impressions'
                        />
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.shareCount))}
                          title='Total Shares'
                        />
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.commentCount))}
                          title='Total Comments'
                        />
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.likeCount))}
                          title='Total like'
                        />
                        <CardItem
                          loading={loading}
                          current={calculateSum(isArrayValid(linkedinData)?.map(el => el?.impressionCount))}
                          title='Total Impressions'
                        />
                      </div> : linkedinExpireToken?.message ? <div className="nodata-found text-danger">{linkedinExpireToken?.message}</div> : <NodataImage />}
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="youtube_tab">
                  <div className='card-body-block'>
                    {errorMessage?.youtube ? <div className="nodata-found text-danger">{errorMessage?.youtube}</div> : youtubeLoading ? <LoadingMessage className="page-loading" /> : youtubeExpireToken?.message ? <div className="nodata-found text-danger">{youtubeExpireToken?.message}</div> : (youtubeDataList === null || connectionFlag?.is_youtube === 0) ? <PlanAccessImage name='youtube' /> : youtubeDataList ?
                      <div className='social-card-items' style={{ '--color': '#2d023D' }}>
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.likes}
                          previous={youtubeDataList?.pre?.likes}
                          title='Total Likes'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.shares}
                          previous={youtubeDataList?.pre?.shares}
                          title='Total Shares'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.views}
                          previous={youtubeDataList?.pre?.views}
                          title='Total Views'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.comments}
                          previous={youtubeDataList?.pre?.comments}
                          title='Total Comments'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.subscriber_gained}
                          previous={youtubeDataList?.pre?.subscriber_gained}
                          title='Total Subscriber'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.dislikes}
                          previous={youtubeDataList?.pre?.dislikes}
                          title='Total Dislikes'
                        />
                        <CardItem
                          loading={loading}
                          current={youtubeDataList?.curr?.subscriber_lost}
                          previous={youtubeDataList?.pre?.subscriber_lost}
                          title='Subscriber Lost'
                        />
                        <CardItem
                          loading={loading}
                          current={(youtubeDataList?.curr?.watch_time / 60)}
                          title='Watch time (hours)'
                          youtube_watchtime={true}
                        />
                      </div> : <NodataImage />
                    }
                  </div>
                </Tab.Pane>
              </Tab.Content>
              {hasConnection && activeTabData[activeTab]?.length > 0 && (
                <Splide options={{ gap: "1rem", perPage: 1, arrows: false, autoplay: true, type: "loop", pagination: false }} >
                  {activeTab === "facebook_tab" && connectionFlag?.is_insight_fb === 1 &&
                    isArrayValid(facebookData)?.map(
                      (item, i) => item?.count !== 0 && (
                        <SplideSlide key={i}>
                          <SliderStatusCard
                            condition={item?.count >= 0}
                            happyMsg={renderMessageContent(item)}
                            sadMsg={renderMessageContent(item)}
                          />
                        </SplideSlide>
                      )
                    )}

                  {activeTab === "instagram_tab" && connectionFlag?.is_insight_insta === 1 &&
                    isArrayValid(instagramData)?.map(
                      (item, i) => item?.count !== 0 && (
                        <SplideSlide key={i}>
                          <SliderStatusCard
                            condition={item?.count >= 0}
                            happyMsg={renderMessageContent(item)}
                            sadMsg={renderMessageContent(item)}
                          />
                        </SplideSlide>
                      )
                    )}

                  {activeTab === "linkedin_tab" && connectionFlag?.is_linkedin === 1 &&
                    isArrayValid(linkedinDataList)?.map(
                      (item, index) => item?.value !== 0 && (
                        <SplideSlide key={index}>
                          <SliderStatusCard
                            condition={item?.value >= item?.threshold}
                            happyMsg={item?.positiveMessage}
                            sadMsg={item?.negativeMessage}
                          />
                        </SplideSlide>
                      )
                    )}

                  {activeTab === "youtube_tab" && connectionFlag?.is_youtube === 1 &&
                    isArrayValid(youtubeData)?.map(
                      (item, i) => item?.count !== 0 && (
                        <SplideSlide key={i}>
                          <SliderStatusCard
                            condition={item?.count >= 0}
                            happyMsg={renderMessageContent(item)}
                            sadMsg={renderMessageContent(item)}
                          />
                        </SplideSlide>
                      )
                    )}
                </Splide>
              )}
            </Tab.Container>
          </div>
        }
      </div >
    </>
  )
}

export default SocialMedia
