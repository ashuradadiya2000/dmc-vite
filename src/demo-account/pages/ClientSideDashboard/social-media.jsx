import React, { useState } from 'react';
import { calculateSum, formatCash } from '../../../helper';
import { Nav, Tab } from 'react-bootstrap';
import { FacebookWhiteIcons, InstagramWhiteIcons, LinkedinWhiteIcons, PlaneGreenIcons, PlaneRedIcons, YoutubeWhiteIcons } from '../../../components/icons/icons';
import staticData from '../ClientSideDashboard/json/social-media-data.json'; // Import the JSON data

const SocialMedia = () => {
  const [activeTab, setActiveTab] = useState('facebook_tab');

  const CardItem = ({ current, previous, title, totalFollowers, percentage }) => {
    const totalValue = previous ? ((current - previous) / previous) * 100 : 100;
    const upDownData = previous == 0 ? <sup className="success-text"><PlaneGreenIcons /> 100%</sup> : current == 0 ? <sup className="danger-text"><PlaneRedIcons /> 100%</sup> : <sup className={totalValue >= 0 ? 'success-text' : 'danger-text'}>{totalValue >= 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />}{totalValue.toFixed(1)}%</sup>;

    const upDownCount = current - previous == 0 ? '' : <sup className={current - previous >= 0 ? 'success-text' : 'danger-text'}>{current - previous >= 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />}{current - previous}</sup>;

    return (
      <div className='card-item'>
        <h4>
          {totalFollowers ? formatCash(totalFollowers) : current ? formatCash(current) : 0}{percentage ? '%' : ''}
          {previous ? upDownCount : ''}
        </h4>
        <span>{title}</span>
      </div>
    );
  };

  const engagement = staticData.linkedin.linkedinData.reduce((acc, cur) => acc + (cur.likeCount ?? 0), 0);
  const engagementCount = (engagement / staticData.linkedin.linkedinData.length) * 100;

  return (
    <>
      <div className='card mb-0 font-18'>
        <div className='title-text'>
          <h6 className='mb-0'>Social Media</h6>
        </div>
        <div className='card-body p-3 social-media-tabs'>
          <Tab.Container id="left-tabs-example" defaultActiveKey='facebook_tab' activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
            <Nav variant="pills">
              <Nav.Item>
                <Nav.Link eventKey="facebook_tab" style={{ "--bg-gradient": '90deg, #125CDE 0%, #125CDE 50%', "--boder": '#125CDE' }}><FacebookWhiteIcons /></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="instagram_tab" style={{ "--bg-gradient": '90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%', "--boder": '#A308AE' }}><InstagramWhiteIcons /></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="linkedin_tab" style={{ "--bg-gradient": '90deg, #0077B5 0%, #0077B5 50%', "--boder": '#0077B5' }}><LinkedinWhiteIcons /></Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="youtube_tab" style={{ "--bg-gradient": '90deg, #ff0000 0%, #ff0000 50%', "--boder": '#ff0000' }}><YoutubeWhiteIcons /></Nav.Link>
              </Nav.Item>
            </Nav>
            <Tab.Content>
              <Tab.Pane eventKey="facebook_tab">
                <div className='card-body-block'>
                  <div className='social-card-items' style={{ '--color': '#125CDE' }}>
                    <CardItem
                      current={staticData.facebook.curr_data.insight.like}
                      previous={staticData.facebook.pre_data.insight.like}
                      title='Total Likes'
                    />
                    <CardItem
                      totalFollowers={staticData.facebook.curr_data.followers_count}
                      current={staticData.facebook.curr_data.insight.follower}
                      previous={staticData.facebook.pre_data.insight.unfollower}
                      title='Total Followers'
                    />
                    <CardItem
                      current={staticData.facebook.curr_data.insight.posts}
                      previous={staticData.facebook.pre_data.insight.posts}
                      title='Total Posts'
                    />
                    <CardItem
                      current={staticData.facebook.curr_data.insight.organic_impressions}
                      previous={staticData.facebook.pre_data.insight.organic_impressions}
                      title='Organic Impressions'
                    />
                    <CardItem
                      current={staticData.facebook.share_count}
                      title='Total Shares'
                    />
                    <CardItem
                      current={staticData.facebook.comment_count}
                      title='Total Comments'
                    />
                    <CardItem
                      current={staticData.facebook.curr_data.insight.link_clicks}
                      previous={staticData.facebook.pre_data.insight.link_clicks}
                      title='Total Link Clicks'
                    />
                    <CardItem
                      current={staticData.facebook.curr_data.insight.impression}
                      previous={staticData.facebook.pre_data.insight.impression}
                      title='Total Impressions'
                    />
                  </div>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="instagram_tab">
                <div className='card-body-block'>
                  <div className='social-card-items' style={{ '--color': '#ae11b3' }}>
                    <CardItem
                      current={staticData.instagram.curr_data.total_likes}
                      title='Total Likes'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.impressions}
                      title='Total Impressions'
                    />
                    <CardItem
                      totalFollowers={staticData.instagram.curr_data.total_followers}
                      current={staticData.instagram.curr_data.follower_count}
                      title='Total Followers'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.posts}
                      title='Total Posts'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.reach}
                      title='Total Reach'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.shares}
                      title='Total Shares'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.comments}
                      title='Total Comments'
                    />
                    <CardItem
                      current={staticData.instagram.curr_data.saves}
                      title='Total Saved'
                    />
                  </div>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="linkedin_tab">
                <div className='card-body-block'>
                  <div className='social-card-items' style={{ '--color': '#0077B5' }}>
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.likeCount))}
                      title='Total Likes'
                    />
                    <CardItem
                      totalFollowers={staticData.linkedin.linkedinAccount.followers}
                      current={staticData.linkedin.curr_data.insight.follower_count}
                      title='Total Followers'
                    />
                    <CardItem
                      current={engagementCount}
                      title='Total Engagement'
                      percentage={true}
                    />
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.uniqueImpressionsCount))}
                      title='Total Unique Impressions'
                    />
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.shareCount))}
                      title='Total Shares'
                    />
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.commentCount))}
                      title='Total Comments'
                    />
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.likeCount))}
                      title='Total Like'
                    />
                    <CardItem
                      current={calculateSum(staticData.linkedin.linkedinData.map(data => data.impressionCount))}
                      title='Total Impressions'
                    />
                  </div>
                </div>
              </Tab.Pane>
              <Tab.Pane eventKey="youtube_tab">
                <div className='card-body-block'>
                  <div className='social-card-items' style={{ '--color': '#ff0000' }}>
                    <CardItem
                      current={staticData.youtube.curr_data.total_likes}
                      title='Total Likes'
                    />
                    <CardItem
                      totalFollowers={staticData.youtube.curr_data.total_followers}
                      current={staticData.youtube.curr_data.total_followers}
                      title='Total Followers'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.total_posts}
                      title='Total Posts'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.total_reach}
                      title='Total Reach'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.total_shares}
                      title='Total Shares'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.total_comments}
                      title='Total Comments'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.link_clicks}
                      title='Total Link Clicks'
                    />
                    <CardItem
                      current={staticData.youtube.curr_data.total_impressions}
                      title='Total Impressions'
                    />
                  </div>
                </div>
              </Tab.Pane>
            </Tab.Content>
            <div className='card-status-block'>
              {95 ? <img src={require('../../../assets/images/extreme-happy.webp')} /> : 50 ? <img src={require('../../../assets/images/happy.gif')} /> : <img src={require('../../../assets/images/sad.gif')} />}
              <p>Wohoo! your performance has increased by <strong>63%</strong> compared to <strong>last month</strong></p>
            </div>
          </Tab.Container>
        </div>
      </div>
    </>
  );
};

export default SocialMedia;
