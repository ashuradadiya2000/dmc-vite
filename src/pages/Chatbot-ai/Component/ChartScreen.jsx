import React, { useEffect, useState } from 'react'
import moment from 'moment';
import { getFaviconUrl, isArrayValid, htmlDataTag } from '../../../helper';
import { ArrowRightTopIcon, DMCLogo, WarningsIcons, WpConnectIcon } from '../../../components/icons/icons';
import { Modal, Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import AvatarImg from '../../../assets/images/default-avatar.png';
import { AiUserProjectList, ChatFeedback } from '../../../services/wp-subscription';
import { toast } from 'react-toastify';
import WpConnectModal from './WpConnectModal';
import AISummaryCard from '../../../components/summary-ai';
import { GadsCaptain } from '../../../services/google-api';
import AiOverviewData from './ai-overview';

const ChartScreenPage = ({ selectedProject, setWpMessageAnswers, wpMessageAnswers, wpMessageLimit, wpLoading, WpSendMessage, wpQuestion, wpMessageList, setShowSideBar, showSideBar, historyListLoading, bottomRef, GetChatHistory, questionsShow, isAllSelected, setShowPlanModal, questionsList, selectPlatForm }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [loading, setLoading] = useState(null);
  const [feedBackName, setFeedBackName] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [wpUserNumberList, setWpUserNumberList] = useState(false);
  const [noConnectionModal, setNoConnectionModal] = useState(false);
  const [chatIdOpen, setChatIdOpen] = useState(false);
  const wp_chat_id = localStorage.getItem('wp_chat_id');
  const wp_user_limit = localStorage.getItem('wp_user_limit');

  const handleNoConnectionCloseModal = () => {
    setNoConnectionModal(false);
  };

  const handleNoConnectionShowModal = () => {
    setNoConnectionModal(true);
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const chatInput = () => {
    return (
      <div className={`input-message-container ${isAllSelected && selectedProject?.is_ai_active === 1 ? '' : 'disabled'}`}
        onClick={!isAllSelected ? handleNoConnectionShowModal : undefined}
      >
        <form className="chatbot-input-form" onSubmit={isAllSelected && selectedProject?.is_ai_active === 1 ? WpSendMessage : (e) => e.preventDefault()}>
          {isAllSelected && selectedProject?.is_ai_active === 1 ? (
            <input
              type="text"
              placeholder="Type your message here..."
              className="form-control"
              value={wpMessageAnswers}
              onChange={(e) => setWpMessageAnswers(e.target.value)}
              disabled={!isAllSelected}
            />
          ) : (
            <div className="form-control" style={{ lineHeight: "36px" }}>
              Type your message here...
            </div>
          )}

          <button
            type="submit"
            disabled={wpLoading || !wpMessageAnswers || !isAllSelected}
            className="btn btn-primary btn-sm"
          >
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>
    );
  };

  const extractStrongText = (htmlString) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = htmlString;

    return tempDiv.textContent || tempDiv.innerText || "";
  }

  const copyToClipboard = (text, index) => {
    const data = extractStrongText(text)
    navigator.clipboard.writeText(data).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1000);
    });
  };

  const handleChatFeedback = async (item, feed_back, index) => {
    try {
      if (item?.message_id) {
        const payload = {
          message_id: item?.message_id,
          feedback: feed_back,
        };
        setLoading(index);
        setFeedBackName(feed_back);
        const { data, status } = await ChatFeedback(payload);
        if (status === 200) {
          toast.success(data?.message);
          await GetChatHistory(item?.chat_id);
        }
      }
      setLoading(null);
      setFeedBackName("");
    } catch (error) {
      setLoading(null);
      setFeedBackName("");

      toast.error(error?.response?.data?.error);
    }
  };

  const handleQuestions = (obj) => {
    setWpMessageAnswers(obj);
  }

  useEffect(() => {
    if (selectedProject?.id && wp_user_limit === 'true') {
      fetchProjectList(selectedProject?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  const fetchProjectList = async (project_id) => {
    try {
      const { data, status } = await AiUserProjectList(project_id);
      if (status === 200) {
        if (data?.data?.length == 0) {
          setWpUserNumberList(true);
        } else {
          setWpUserNumberList(false);
        }
      }
    } catch (error) {

    }
  };

  const CopyToChatId = (text, index) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1000);
    });
  };

  useEffect(() => {
    if (chatIdOpen) {
      const timer = setTimeout(() => {
        setChatIdOpen(false);
      }, 10000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatIdOpen]);

  const questionIcon = {
    "google_analytics_v4_simple_reports": require("../../../assets/images/social-media-icons/google_analytics.png"),
    "google_search_console": require("../../../assets/images/social-media-icons/gsc.png"),
    "google_ads_insights": require("../../../assets/images/social-media-icons/google_ads.png"),
    // "google_ads_keyword_ideas": require("../../../assets/images/social-media-icons/facebook_meta.png"),
    "facebook_ads_insights": require("../../../assets/images/social-media-icons/facebook_meta.png"),
    "facebook_page_insights": require("../../../assets/images/social-media-icons/facebook.png"),
    "Instagram_user_insights": require("../../../assets/images/social-media-icons/instagram.png"),
  };
  return (
    <>
      <div className="chat-screen-block">
        <div className="chat-title-heading">
          {!showSideBar && (
            <div className="mobileDrawer" onClick={() => setShowSideBar(true)} >
              <i className="ri-arrow-right-double-fill"></i>
            </div>
          )}
          <div className="heading">
            {selectedProject?.url ? <img src={getFaviconUrl(selectedProject?.url)} title={selectedProject?.url} width={20} alt={selectedProject?.url} /> : ''}
            {selectedProject?.title ? <>{selectedProject?.title} </> : ''}
            {selectedProject?.title && (
              <div className='ticket-icon' onClick={() => setChatIdOpen(true)}>
                {wp_chat_id && <img src={require("../../../assets/images/chatbot-ai/ticket.png")} alt="" />}
                {wp_chat_id && chatIdOpen && (
                  <div className='chat-id-block'>
                    <strong>chat ID:</strong>
                    <span className='text-lowercase' style={{ color: '#5bd982' }}>{wp_chat_id}</span>
                    <span
                      className="copy-btn custom-tooltip"
                      onClick={() => CopyToChatId(wp_chat_id, '00')}
                    >
                      <i className="ri-file-copy-line"></i>
                      <span className="hover-tooltip">
                        {copiedIndex ? "Copied!" : "Copy"}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="message-btn-action">
            {/* <button className="btn btn-sm btn-primary-outline">
              <i className="ri-flashlight-fill"></i>Message Limit: {`${wpMessageLimit?.reach ? wpMessageLimit?.reach : 0} / ${wpMessageLimit?.totalAccBalance ? wpMessageLimit?.totalAccBalance : 0}`}
            </button> */}
            {/* <button className={`btn btn-sm btn-green ${isAllSelected === false || selectedProject?.is_ai_active === 0 ? 'btn-light-green' : ''}`} disabled={isAllSelected === false || selectedProject?.is_ai_active === 0} onClick={handleShowModal}><WpConnectIcon />
              {isAllSelected === false || selectedProject?.is_ai_active === 0 || wpUserNumberList ? 'Connect' : ''} WhatsApp
            </button> */}
            {/* <button className="btn btn-primary btn-sm" onClick={() => setShowPlanModal(true)} >
              <i className="ri-sparkling-2-fill"></i>Add More Messages
            </button> */}
          </div>
        </div>
        <div className={`chat-screen-wrapper ${questionsShow ? 'defult-chart-screen' : ''}`}>
          <AiOverviewData
            selectedProject={selectedProject}
            selectPlatForm={selectPlatForm}
          />
          {/* {questionsShow ?
            <div className="defult-chart-block">
              <h1><img src={require("../../../assets/images/chatbot-ai/title-img.png")} alt="" />Frequently Ask!</h1>
              {chatInput()}
              <ul className='wp-default-questions-list'>
                {isArrayValid(questionsList)?.map((el, index) => {
                  return (
                    <li key={index} onClick={() => handleQuestions(el?.title)}>
                      <img src={questionIcon[el?.api_id]} alt="" />
                      {el?.title} <ArrowRightTopIcon />
                    </li>
                  )
                })}
              </ul>
            </div> :
            <>
              <div className="chat-screen">
                <div className="chats">
                  {historyListLoading ? <div className="page-loading"><Spinner size='md' /></div> : isArrayValid(wpMessageList)?.map((el, index) => {
                    const isLikeLoading = loading === index && feedBackName === 'like';
                    const isDislikeLoading = loading === index && feedBackName === 'dislike';
                    return (
                      <>
                        <div key={index} className="chats-list">
                          <div className="user-message">
                            <img src={userInfo?.profile_url ? userInfo?.profile_url : AvatarImg} alt="" />
                            <div className="userData">
                              <div className="username-time-block">
                                <span className="userName">{userInfo?.first_name ? userInfo?.first_name : ''} {userInfo?.last_name ? userInfo?.last_name : ''}</span>
                                <div className="time-block">
                                  {el?.start_date ? moment(el?.start_date)?.format('h.mm A') : ''}
                                </div>
                              </div>
                              <p>{el?.question}</p>
                            </div>
                          </div>
                          <div className="chat-message-answer">
                            <div className="user-message">
                              <div className="chatbot_icon">
                                <DMCLogo />
                              </div>
                              <div className="userData">
                                <div className="username-time-block">
                                  <span className="userName">DM Captain {selectedProject?.title ? <>- {selectedProject?.title}</> : ''}</span>
                                  <div className="time-block">
                                    {el?.end_date ? moment(el?.end_date)?.format('h.mm A') : ''}
                                  </div>
                                </div>
                                {el?.error_message ? <div className="wpmessage-text text-danger">{el?.error_message ? el?.error_message : ''}</div> : wpQuestion?.unique_id === el?.unique_id && wpLoading ? <div className="wpmessage-text"><Spinner animation="grow" size='sm' /></div> : <div className="wpmessage-text" dangerouslySetInnerHTML={{ __html: htmlDataTag(el?.html_code) }}></div>}
                              </div>
                            </div>
                            <div className="actions">
                              <i className="ri-restart-line"></i>
                              <div className='custom-tooltip'>
                                {copiedIndex === index ? (
                                  <i className="ri-check-double-line"></i>
                                ) : (
                                  <>
                                    {el?.html_code ? <i className="ri-file-copy-line" onClick={() => copyToClipboard(el?.html_code, index)}></i>
                                      : <i className="ri-file-copy-line"></i>
                                    }
                                  </>
                                )}
                                <span className="hover-tooltip">{copiedIndex === index ? "Copied!" : "Copy"}</span>
                              </div>
                              {el?.feedback === 'like' ?
                                <button className="ri-thumb-up-fill" disabled={isLikeLoading} onClick={() => handleChatFeedback(el, '', index)}></button> :
                                el?.feedback !== 'dislike' && <button className='custom-tooltip' disabled={isLikeLoading}>
                                  {isLikeLoading ? <Spinner size='sm' /> : <i className="ri-thumb-up-line" onClick={() => handleChatFeedback(el, 'like', index)}></i>}
                                  <span className="hover-tooltip">Good Response</span>
                                </button>
                              }
                              {el?.feedback === 'dislike' ?
                                <button className="ri-thumb-down-fill" disabled={isDislikeLoading} onClick={() => handleChatFeedback(el, '', index)}></button> :
                                el?.feedback !== 'like' && <button className='custom-tooltip' disabled={isDislikeLoading}>
                                  {isDislikeLoading ? <Spinner size='sm' /> : <i className="ri-thumb-down-line" onClick={() => handleChatFeedback(el, 'dislike', index)}></i>}
                                  <span className="hover-tooltip">Bad Response</span>
                                </button>
                              }
                              <i className="ri-share-line"></i>
                            </div>
                          </div>
                        </div>
                      </>
                    )
                  })}
                  <div ref={bottomRef} className='bottomref-block'></div>
                </div>
              </div>
              {chatInput()}
            </>
          } */}
        </div>
      </div>
      <Modal show={showModal} onHide={handleCloseModal} centered size={'xl'} className='connect-whatsapp-modal'>
        <WpConnectModal
          showModal={showModal}
          handleCloseModal={handleCloseModal}
          selectedProject={selectedProject}
          setWpUserNumberList={setWpUserNumberList}
        />
      </Modal>
      <Modal show={noConnectionModal} className='detele-modal' onHide={handleNoConnectionCloseModal} centered size={'md'}>
        <div className="modal-body">
          <button type="button" className="btn-close reconnect-close-btn" onClick={handleNoConnectionCloseModal}></button>
          <div className="delete-icons reconnect-icons">
            <div className="icon-content">
              <WarningsIcons />
            </div>
          </div>
          <div className="content-block mb-0">
            <div className="font-size-16">Please complete the necessary connections for Google Analytics, Google Ads, and other relevant integrations to launch DM Captain AI.</div>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ChartScreenPage
