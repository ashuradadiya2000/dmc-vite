import React, { useEffect, useState } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { CustomShortTime, autoLinkText, formatDate, isArrayValid } from '../../../../../../helper';
import { Link, useParams } from 'react-router-dom';
import moment from 'moment';
import { InstaCreateComment, InstaDeleteComment, InstaRepliesComment } from '../../../../../../services/instagram';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
const ViewPost = ({ postItem, selectAccountList, selectedToken }) => {
  const { id } = useParams();
  const [commentsData, setCommentsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [messageValue, setMessageValue] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [commentsItem, setCommentsItem] = useState("");
  const [repliesItem, setRepliesItem] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleCloseDelete = () => {
    setCommentsItem('');
    setShowDelete(false);
  }
  const handleShowDelete = (item) => {
    setCommentsItem(item);
    setShowDelete(true);
  };

  useEffect(() => {
    if (postItem && postItem?.comments) {
      setCommentsData(postItem?.comments);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postItem]);

  const InstaCreateComments = async () => {
    try {
      if (selectAccountList?.id) {
        setLoading(true);
        const payload = {
          project_id: selectedToken?.id ? selectedToken?.id : atob(id),
          account_id: selectAccountList?.id,
          media_id: postItem?.id,
          message: messageValue?.trim(),
          user_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id
        }
        var { data, status } = await InstaCreateComment(payload);
        if (status === 200) {
          localStorage.setItem('add_comments', 'true');
          setMessageValue('');
          toast.success(data?.message);
          setCommentsData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const InstaDeleteComments = async () => {
    try {
      if (selectAccountList?.id) {
        setDeleteLoading(true);
        const payload = {
          project_id: selectedToken?.id ? selectedToken?.id : atob(id),
          account_id: selectAccountList?.id,
          media_id: postItem?.id,
          comment_id: commentsItem?.id,
          user_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id
        }
        var { data, status } = await InstaDeleteComment(payload);
        if (status === 200) {
          localStorage.setItem('add_comments', 'true');
          setShowDelete(false);
          toast.success(data?.message);
          setCommentsData(data?.data);
        }
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

    }
  };

  const InstaRepliesComments = async () => {
    try {
      if (selectAccountList?.id) {
        setLoading(true);
        const payload = {
          project_id: selectedToken?.id ? selectedToken?.id : atob(id),
          account_id: selectAccountList?.id,
          media_id: postItem?.id,
          comment_id: commentsItem?.id,
          message: messageValue?.trim(),
          user_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id
        }
        var { data, status } = await InstaRepliesComment(payload);
        if (status === 200) {
          localStorage.setItem('add_comments', 'true');
          setRepliesItem("");
          setMessageValue('');
          toast.success(data?.message);
          setCommentsData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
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
                  <img src={selectAccountList && selectAccountList?.profile_picture_url} alt="DM Cockpit" />
                </div>
                <div className="post-img-content">
                  <h5>{selectAccountList && selectAccountList?.name}</h5>
                  <span>{formatDate(postItem?.created_time || postItem?.start_date * 1000)}</span>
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
                              <img src={require('../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                            </div>
                            <div className='content-block'>
                              <div className='chart-list'>
                                <Link to={item?.user} target='_blank'>{username?.slice(-1)[0]}</Link>
                                {autoLinkText(item?.message)}
                                <div className='time-block'>
                                  <time title={moment(item?.created_time).format("DD MMM YYYY")}><CustomShortTime date={item?.created_time} /></time>
                                  <div className='reply-block'>
                                    <span onClick={() => handleRepliesComment(item)}>Reply</span>
                                    <i className="ri-delete-bin-5-fill delete-btn" onClick={() => handleShowDelete(item)}></i>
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
                                    <img src={require('../../../../../../assets/images/default-avatar.png')} alt="DM Cockpit" />
                                  </div>
                                  <div className='content-block'>
                                    <div className='chart-list'>
                                      <Link to={el?.user} target='_blank'>{subname?.slice(-1)[0]}</Link>
                                      <span>{autoLinkText(el?.message)}</span>
                                      <div className='time-block'>
                                        <time title={moment(el?.created_time).format("DD MMM YYYY")}><CustomShortTime date={el?.created_time} /></time>
                                        <div className='reply-block'>
                                          <span onClick={() => handleRepliesComment(el)}>Reply</span>
                                          <i className="ri-delete-bin-5-fill delete-btn" onClick={() => handleShowDelete(el)}></i>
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
              {postItem?.scheduled_publish_time !== 1 &&
                <div className='post-chat-box'>
                  {repliesItem && <div className='replies-comment-overly'>
                    Replying to {repliesItem ? repliesItem : ''}
                    <i className="ri-close-line close-icon" onClick={handleRepliesCommentClose}></i>
                  </div>
                  }
                  <div className='form-group'>
                    <div className="post-img">
                      <img src={selectAccountList && selectAccountList?.profile_picture_url} alt="DM Cockpit" />
                    </div>
                    <input
                      className="form-control"
                      type="text"
                      name="caption"
                      placeholder="Add a comment…"
                      value={messageValue ?? ''}
                      onChange={(e) => setMessageValue(e.target.value?.trimStart())}
                    />
                    {commentsItem?.is_reply === true ? <button className={`post-btn ${messageValue?.length == 0 ? 'disabled' : ''}`} disabled={messageValue?.length == 0 || loading} onClick={InstaRepliesComments}>{loading ? <Spinner size='sm' /> : 'Post'}</button> : <button className={`post-btn ${messageValue?.length == 0 ? 'disabled' : ''}`} disabled={messageValue?.length == 0 || loading} onClick={InstaCreateComments}>{loading ? <Spinner size='sm' /> : 'Post'}</button>}
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      <Modal backdropClassName="backdrop-overly" show={showDelete} onHide={handleCloseDelete} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title">Delete Comments</h5>
          <button type="button" className="btn-close" onClick={handleCloseDelete}></button>
        </div>
        <div className="modal-body">
          <div className="content-block">
            <p className="font-size-16 mb-2">Do you want to delete your Comments?</p>
          </div>
          <div className="action-btn text-end">
            <button className='btn btn-danger btn-sm' disabled={deleteLoading} type="submit" onClick={InstaDeleteComments}>
              Yes, Delete {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ViewPost