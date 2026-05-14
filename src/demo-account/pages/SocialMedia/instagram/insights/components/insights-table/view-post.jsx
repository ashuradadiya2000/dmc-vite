import React, { useEffect, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { CustomShortTime, autoLinkText, formatDate, isArrayValid } from '../../../../../../../helper';
import { Link } from 'react-router-dom';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import { pageDetail } from '../../data';
const ViewPost = ({ postItem }) => {
  const [commentsData, setCommentsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [messageValue, setMessageValue] = useState('');
  const [commentsItem, setCommentsItem] = useState("");
  const [repliesItem, setRepliesItem] = useState("");

  useEffect(() => {
    if (postItem && postItem?.comments) {
      setCommentsData(postItem?.comments);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const handleRepliesComment = (item) => {
    const username = item?.user?.split('/');
    setCommentsItem({ ...item, is_reply: true });
    setMessageValue(`@${username?.slice(-1)[0]} `);
    setRepliesItem(username?.slice(-1)[0]);
  };
  const handleRepliesCommentClose = () => {
    setCommentsItem("");
    setMessageValue("");
    setRepliesItem("");
  };
  return (
    <>
      <div className='post-item-block modal-body'>
        <div className='row g-0'>
          <div className='col'>
            <div className="post-image-slider">
              <Splide options={{ gap: '1rem', perPage: 1, arrows: false }}>
                {isArrayValid(postItem?.attachments)?.map((item, i) => {
                  return (
                    <>
                      {item?.src && item?.media_type === "VIDEO" ? <SplideSlide>
                        <video
                          width={"100%"}
                          height={"100%"}
                          title="Welcome to DM Cockpit"
                          loop
                          src={item?.src}
                          autoPlay={true}
                          muted="muted">
                        </video>
                      </SplideSlide> : item?.src && item?.media_type === "IMAGE" ? <SplideSlide> <img src={item?.src} alt="DM Cockpit" /> </SplideSlide> : ''
                      }
                    </>
                  );
                })}
              </Splide>
            </div>
          </div>
          <div className='col-md-5'>
            <div className='insta-post-block'>
              <div className="post-img-block">
                <div className="post-img">
                  <img src={pageDetail && pageDetail?.profile_picture_url} alt="DM Cockpit" />
                </div>
                <div className="post-img-content">
                  <h5>{pageDetail && pageDetail?.name}</h5>
                  <span>{formatDate(postItem?.created_time)}</span>
                </div>
              </div>
              <div className='message-chat-block'>
                <div className='comments-list'>
                  <div className="post-message">{autoLinkText(postItem?.message, 'instagram')}</div>
                  <div className='post-chart-block'>
                    {isArrayValid(commentsData)?.map((item, i) => {
                      const username = item?.user?.split('/');
                      return (
                        <div className='chart-items' key={i}>
                          <div className='chart-item'>
                            <div className='image-block'>
                              <img src={require('../../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                            </div>
                            <div className='content-block'>
                              <div className='chart-list'>
                                <Link to={item?.user} target='_blank'>{username?.slice(-1)[0]}</Link>
                                {autoLinkText(item?.message)}
                                <div className='time-block'>
                                  <time title={moment(item?.created_time).format("DD MMM YYYY")}><CustomShortTime date={item?.created_time} /></time>
                                  <div className='reply-block'>
                                    <span onClick={() => handleRepliesComment(item)}>Reply</span>
                                    <i className="ri-delete-bin-5-fill delete-btn"></i>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className='sub-comments'>
                            {isArrayValid(item?.sub_comments)?.map((el, i) => {
                              const subname = el?.user?.split('/');
                              return (
                                <div className='chart-item' key={i}>
                                  <div className='image-block'>
                                    <img src={require('../../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                                  </div>
                                  <div className='content-block'>
                                    <div className='chart-list'>
                                      <Link to={el?.user} target='_blank'>{subname?.slice(-1)[0]}</Link>
                                      <span>{autoLinkText(el?.message)}</span>
                                      <div className='time-block'>
                                        <time title={moment(el?.created_time).format("DD MMM YYYY")}><CustomShortTime date={el?.created_time} /></time>
                                        <div className='reply-block'>
                                          <span onClick={() => handleRepliesComment(el)}>Reply</span>
                                          <i className="ri-delete-bin-5-fill delete-btn"></i>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className='post-chat-box'>
                {repliesItem && <div className='replies-comment-overly'>
                  Replying to {repliesItem ? repliesItem : ''}
                  <i className="ri-close-line close-icon" onClick={handleRepliesCommentClose}></i>
                </div>
                }
                <div className='form-group'>
                  <div className="post-img">
                    <img src={pageDetail && pageDetail?.profile_picture_url} alt="DM Cockpit" />
                  </div>
                  <input
                    className="form-control"
                    type="text"
                    name="caption"
                    placeholder="Add a comment…"
                    value={messageValue ?? ''}
                    onChange={(e) => setMessageValue(e.target.value?.trimStart())}
                  />
                  {commentsItem?.is_reply === true ? <button className={`post-btn ${messageValue?.length == 0 ? 'disabled' : ''}`} disabled={messageValue?.length == 0 || loading}>{loading ? <Spinner size='sm' /> : 'Post'}</button> : <button className={`post-btn ${messageValue?.length == 0 ? 'disabled' : ''}`} disabled={messageValue?.length == 0 || loading}>{loading ? <Spinner size='sm' /> : 'Post'}</button>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewPost