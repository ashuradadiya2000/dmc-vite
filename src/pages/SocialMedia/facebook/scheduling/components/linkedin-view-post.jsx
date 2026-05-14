import React, { useEffect, useState, Fragment } from 'react';
import AvatarImg from '../../../../../assets/images/default-avatar.png';
import { autoLinkText, CustomShortTime, formatMoney, isArrayValid } from '../../../../../helper';
import { SuccessChecked } from '../../../../../components/icons/icons';
import moment from 'moment';
import { useParams } from 'react-router-dom';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { Spinner } from 'react-bootstrap';
const LinkedinViewPost = ({ postItem, selectAccountList }) => {
  const { id } = useParams();
  const [commentsData, setCommentsData] = useState([]);
  const [postData, setPostData] = useState('');
  const [domainData, setDomainData] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (postItem) {
      setCommentsData(postItem);
      if (postItem?.c_type === "article") {
        const domainUrl = postItem?.content?.data?.source
        const domain = new URL(domainUrl).hostname;
        setDomainData(domain);
      }
      setPostData(postItem);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const highestVoteItem = commentsData?.content && commentsData?.content?.data?.options?.reduce((max, item) => item?.voteCount > max.voteCount ? item : max, commentsData?.content?.data?.options[0]);

  return (
    <>
      <div className='post-item-block modal-body'>
        <div className='linkedin-post-block'>
          <div className="post-img-block">
            <div className="post-img">
              <img src={selectAccountList?.logo ? selectAccountList?.logo : AvatarImg} alt="DM Cockpit" />
            </div>
            <div className="post-img-content">
              <h5>{selectAccountList && selectAccountList?.name}</h5>
              <span>{selectAccountList?.followers ? formatMoney(selectAccountList?.followers) : 0} followers</span>
              <span>
                {postItem?.scheduled_publish_time == 1 ? <time title={moment(postItem?.start_date).format("DD MMM YYYY, HH:mm:ss")}><CustomShortTime date={postItem?.start_date} /></time> :
                  <time title={moment(commentsData?.created_at).format("DD MMM YYYY, HH:mm:ss")}><CustomShortTime date={commentsData?.created_at} /></time>}
              </span>
            </div>
          </div>
          <div className='message-chat-block'>
            <div className='comments-list'>
              <div className="post-message">{autoLinkText(postItem?.text, 'linkedin')}</div>
              {commentsData?.c_type === 'poll' &&
                <div className='linkedin-content-data'>
                  <h6>{commentsData?.content && commentsData?.content?.data?.question}</h6>
                  <div className='linkedin-progress-block'>
                    {isArrayValid(commentsData?.content?.data?.options)?.map((el, i) => {
                      return (
                        <div className='content-item' key={i}>
                          <div className='progress-block' style={{ '--total': Math.round((el?.voteCount / commentsData?.content?.data?.uniqueVotersCount) * 100) + '%', '--bg-color': highestVoteItem?.voteCount === el?.voteCount ? '#d7e9fa' : '#e8e8e8' }}>
                            <span>{el?.text} {el?.isVotedByViewer === true ? <SuccessChecked /> : ''}</span>
                          </div>
                          <div className='progress-total'>{el?.voteCount == 0 ? 0 : Math.round((el?.voteCount / commentsData?.content?.data?.uniqueVotersCount) * 100)}%</div>
                        </div>
                      );
                    })}
                  </div>
                  <p className='total-votes'>{commentsData?.content && commentsData?.content?.data?.uniqueVotersCount} votes</p>
                </div>
              }
              {postItem?.c_type === "image" || postItem?.c_type === "multiImage" || postItem?.c_type === "carousel" || postItem?.c_type === "video" || postItem?.c_type === "document" ?
                <div className="post-image-slider mb-0">
                  {loading ? <div className='page-loading'><Spinner animation="border" size='sm' variant="secondary" /></div> :
                    <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                      {isArrayValid(postData?.content?.data)?.map((item, i) => {
                        const url = item?.file_url;
                        return (
                          <Fragment>
                            {commentsData?.c_type === "video" ?
                              <>
                                <SplideSlide>
                                  <video
                                    controls="controls"
                                    width={"100%"}
                                    height={"100%"}
                                    title="Welcome to DM Cockpit"
                                    loop
                                    src={item?.file_url}
                                    autoPlay={true}
                                    muted="muted">
                                  </video>
                                </SplideSlide>
                              </> :
                              postItem?.c_type === "document" ?
                                <SplideSlide><iframe
                                  src={url}
                                  type="application/pdf"
                                  style={{ height: "340px", width: "100%" }}
                                  title="PDF Viewer"
                                /></SplideSlide>
                                : <SplideSlide> <img src={item?.file_url} alt="DM Cockpit" /> </SplideSlide>
                            }
                          </Fragment>
                        );
                      })}
                    </Splide>}
                </div>
                : ''}
              {commentsData?.c_type === 'article' &&
                <div className='article-block'>
                  <div className='article-card'>
                    {commentsData?.content?.data?.thumbnail && <div className='img-block'>
                      <img src={commentsData?.content?.data?.thumbnail} alt="" />
                    </div>}
                    <a href={commentsData?.content?.data?.source} target='_blank' rel="noreferrer">
                      <div className='d-block'>{commentsData?.content?.data?.title}</div>
                      <span>{domainData && domainData}</span>
                    </a>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LinkedinViewPost