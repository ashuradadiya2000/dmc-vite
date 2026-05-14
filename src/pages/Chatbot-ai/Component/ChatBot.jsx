import { useEffect, useRef, useState } from "react";
import Drawer from "../../../assets/images/chatbot-ai/drawer.png";
import menuIcon from "../../../assets/images/chatbot-ai/menu-icon.png";
import share from "../../../assets/images/chatbot-ai/share.png";
import edit from "../../../assets/images/chatbot-ai/edit.png";
import deleteIcon from "../../../assets/images/chatbot-ai/delete.png";
import useMediaQuery from "../../../helper/useMediaQuery";
import { Dropdown, Modal, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import SearchSelect from "../../../components/select";
import { useDispatch, useSelector } from "react-redux";
import { ChatbotMessage, ChatHistory, ChatHistoryDelete, ChatHistoryList, ChatQuestion, GetAiProjectList, GetEnterpriseBalance, ProjectConnection, ProjectDisConnection } from "../../../services/wp-subscription";
import { toast } from "react-toastify";
import { CheckSubscription, errorToast, getFaviconUrl, isArrayValid } from "../../../helper";
import { DMCLogo, GoogleAdsBigIcons, GoogleAnalyticsIcons, GSCMenuIcons, KeywordRankingIcons, MetaAdsBigIcons, WebsiteAuditIcons } from "../../../components/icons/icons";
import { WP_CHAT } from "../../../redux/constants/actionTypes";
import ChartScreenPage from "./ChartScreen";
import { dateRanges, groupChatsByLabel, matchChatsWithDateLabels } from "./common-data";
import ChabotPlanModal from "./ChabotPlanModal";
import usePermission from "../../../helper/usePermission";
import { CheckWpUser } from "../../../services/user";
import { useLocation, useNavigate } from "react-router-dom";
import ConnectionProjectList from "./connection";

export const ChatBot = () => {
  const { expired, varified } = CheckSubscription();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const dispatch = useDispatch();
  const isMobile = useMediaQuery(1200);
  const [loading, setLoading] = useState(false);
  const [wpProject, setWpProject] = useState([]);
  const [showSideBar, setShowSideBar] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');
  const [wpMessageLimit, setWpMessageLimit] = useState('');
  const [wpMessageAnswers, setWpMessageAnswers] = useState("");
  const { wpChatDataList } = useSelector((state) => state?.wpChatItemList);
  const [wpMessageList, setWpMessageList] = useState([]);
  const [wpQuestion, setWpQuestion] = useState("");
  const wp_chat_id = localStorage.getItem('wp_chat_id');
  const [chatId, setChatId] = useState(wp_chat_id ? wp_chat_id : '');
  const [wpLoading, setWpLoading] = useState(false);
  const chat_project_id = localStorage.getItem('chat_project_id');
  const [historyListLoading, setHistoryListLoading] = useState(false);
  const [wpChatHistory, setWpChatHistory] = useState([]);
  const [wpChatHistoryLoading, setWpChatHistoryLoading] = useState(false);
  const [deleteloading, setDeleteLoading] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [chatDeleteId, setChatDeleteId] = useState("");
  const wp_new_chat = localStorage.getItem("wp_new_chat");
  const [questionsShow, setQuestionsShow] = useState(false);
  const [newChatId, setNewChatId] = useState('');
  const [questionsList, setQuestionsList] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const wp_plan = localStorage.getItem('wp_plan');
  const [wpUserStatus, setWpUserStatus] = useState(false);
  const { role, userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  useEffect(() => {
    if (queryParams.get('mode') === 'show_wp_api') {
      // setShowPlanModal(true);
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')])

  useEffect(() => {
    const hasRequiredPermissions = hasPermissions(["wp_ai_chatbot"]);
    if (hasRequiredPermissions && !['super_admin', 'executive', 'others', 'client'].includes(role)) {
      // GetWpUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wp_plan]);

  const GetWpUser = async () => {
    try {
      const { data, status } = await CheckWpUser();
      if (status === 200) {
        localStorage.setItem('wp_user_limit', data?.data);
        setWpUserStatus(data?.data);
        if (data?.data === false) {
          setShowPlanModal(true);
          localStorage.removeItem('wp_plan');
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  useEffect(() => {
    if (wpUserStatus === true) {
      fetchEnterpriseBalance();
      localStorage.removeItem('wp_plan');
      if (!queryParams.get('mode') == 'show_wp_api') {
        setShowPlanModal(false);
      }
      if (wpChatDataList) {
        setWpMessageList(wpChatDataList);
      }
    }
  }, [wpUserStatus]);

  const handleShowDeleteModal = (item) => {
    setChatDeleteId(item);
    setShowProjectModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowProjectModal(false);
    setChatDeleteId("");
  };

  const handleNewChat = () => {
    // fetchChatQuestion(selectedProject?.id);
    setQuestionsShow(true);
    if (isMobile) {
      setShowSideBar(false);
    }
    localStorage.setItem('wp_new_chat', true);
    setWpMessageList('');
    setWpMessageAnswers('');
    dispatch({ type: WP_CHAT, payload: [] });
  };

  const fetchChatQuestion = async (project_id) => {
    try {
      const payload = {
        user_id: userInfo?.email,
        client_project_id: project_id,
        client_type: "web"
      };
      const { data, status } = await ChatQuestion(payload);
      if (status === 200) {
        setNewChatId(data?.data?.session_id);
        if (data?.data?.questions?.length > 0) {
          setQuestionsList(data?.data?.questions);
        } else {
          setQuestionsShow(false);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (selectedProject?.id && selectedProject?.is_ai_active === 1 && !wp_chat_id) {
      // fetchChatQuestion(selectedProject?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  useEffect(() => {
    if (isMobile) {
      setShowSideBar(false);
    } else {
      setShowSideBar(true);
    }
  }, [isMobile]);

  const fetchEnterpriseBalance = async () => {
    try {
      const { data, status } = await GetEnterpriseBalance();
      if (status === 200) {
        setWpMessageLimit(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const GetWpProject = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetAiProjectList();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          project_id: item?.id,
          ...item
        }));
        setWpProject(arrList);
        if (chat_project_id) {
          const selectProject = arrList?.find(item => item?.id === chat_project_id);
          setSelectedProject(selectProject);
        } else {
          setSelectedProject(arrList?.length > 0 ? arrList[0] : '');
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  useEffect(() => {
    if (expired && varified) {
      GetWpProject();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified]);

  const wpPlatFormData = [
    { permissions: 'google_ads', key: 'googleAds', title: 'Google Ads', icon: <GoogleAdsBigIcons /> },
    { permissions: 'facebook_ads', key: 'metaAds', title: 'Meta Ads', icon: <MetaAdsBigIcons /> },
    { permissions: 'keyword_ranking', key: 'is_ranking_setup', title: 'Ranking', icon: <KeywordRankingIcons /> },
    { permissions: 'website_audit', key: 'seo_status', title: 'Website Audit', icon: <WebsiteAuditIcons /> },
    { permissions: 'backlinks', key: 'backlink', title: 'Backlink', icon: <img src={require("../../../assets/images/connections/backlink-bg.png")} alt="" /> },
    { permissions: 'google_analytics', key: 'googleAnalytics', title: 'Google Analytics', icon: <GoogleAnalyticsIcons /> },
    { permissions: 'gsc', key: 'gsc', title: 'GSC', icon: <GSCMenuIcons /> },
    // { permissions: 'facebook',key: 'fbInsight', title: 'Facebook', icon: <img src={require("../../../assets/images/chatbot-ai/facebook.png")} alt="" /> },
    // { permissions: 'instagram',key: 'instagram', title: 'Instagram', icon: <img src={require("../../../assets/images/social-media-icons/instagram.png")} alt="" /> },
    // { permissions: 'linkedin',key: 'linkedIn', title: 'LinkedIn', icon: <img src={require("../../../assets/images/chatbot-ai/linkedIn.png")} alt="" /> }
  ]

  const [selectPlatForm, setSelectPlatForm] = useState(wpPlatFormData[0]);

  const bottomRef = useRef(null);

  const WpSendMessage = async (e) => {
    e.preventDefault();
    try {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      let chatIds = null;
      if (wp_chat_id) {
        chatIds = wp_chat_id;
      } else {
        chatIds = newChatId;
        localStorage.setItem('wp_chat_id', chatIds);
      }
      if (selectedProject?.project_id && chatIds) {
        setQuestionsShow(false);
        localStorage.removeItem('wp_new_chat');
        setChatId(chatIds);
        const uniqueId = Math.floor(Math.random() * 100);
        const startDate = new Date();
        const defaultData = {
          question: wpMessageAnswers,
          chat_id: chatIds,
          start_date: startDate,
          unique_id: uniqueId,
        };
        setWpQuestion(defaultData);
        setWpLoading(true);
        setWpMessageAnswers('');
        setWpMessageList((prevData) => {
          const safePrevData = Array.isArray(prevData) ? prevData : [];
          const updatedData = [...safePrevData, defaultData];
          return updatedData;
        });
        const payload = {
          search_details: {
            user_id: userInfo?.email,
            client_project_id: selectedProject?.project_id,
            user_query: wpMessageAnswers,
            chat_id: chatIds,
            client_type: "web"
          }
        };
        const { data, status } = await ChatbotMessage(payload);
        if (status === 200) {
          if (data?.status_code === 0) {
            setWpMessageList((prevData) => {
              const updatedData = prevData?.map((item) =>
                item?.unique_id === uniqueId
                  ? { ...item, html_code: data?.data, end_date: new Date(), message_id: data?.id ? data?.id : '' }
                  : item
              );
              dispatch({ type: WP_CHAT, payload: updatedData });
              return updatedData;
            });
            await fetchEnterpriseBalance();
            setWpQuestion('');
          } else {
            setWpMessageList((prevData) => {
              const updatedData = prevData?.map((item) =>
                item?.unique_id === uniqueId
                  ? { ...item, error_message: data?.status_message }
                  : item
              );
              dispatch({ type: WP_CHAT, payload: updatedData });
              return updatedData;
            });
          }
        }
      }
      setWpLoading(false);
    } catch (error) {
      setWpLoading(false);
      errorToast(error);
    }
  };

  const GetChatHistoryList = async (history_delete) => {
    try {
      setWpChatHistoryLoading(true);
      const { data, status } = await ChatHistoryList(selectedProject?.id, userInfo?.email);
      if (status === 200) {
        const arrList = isArrayValid(data)?.map(item => ({
          startDate: new Date(item?.chat_start_time * 1000),
          ...item
        }));
        const labeledChats = matchChatsWithDateLabels(arrList, dateRanges);
        const groupedChats = groupChatsByLabel(labeledChats);
        const currentList = Object.entries(groupedChats)?.map(([currentTime, itemList]) => {
          return {
            currentTime,
            itemList
          };
        });
        setWpChatHistory(currentList);
        if (wp_chat_id && history_delete !== "history_delete") {
          GetChatHistory(wp_chat_id);
        }
      }
      setWpChatHistoryLoading(false);
    } catch (error) {
      setWpChatHistoryLoading(false);

    }
  };

  useEffect(() => {
    if (selectedProject?.id && userInfo?.email && wpUserStatus === true) {
      GetChatHistoryList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject?.id, userInfo?.email, wpUserStatus]);

  const GetChatHistory = async (chatIds, key) => {
    try {
      if (chatIds) {
        setHistoryListLoading(true);
        const { data, status } = await ChatHistory(chatIds);
        if (status === 200) {
          const sortedData = data?.messages?.length ? [...data.messages]?.sort((a, b) => a?.timestamp - b?.timestamp) : [];
          const filterData = [];
          for (let i = 0; i < sortedData.length - 1; i++) {
            const first = sortedData[i];
            const second = sortedData[i + 1];

            let humanItem, aiItem;

            if (first.type === "human" && second.type === "ai") {
              humanItem = first;
              aiItem = second;
            } else if (first.type === "ai" && second.type === "human") {
              humanItem = second;
              aiItem = first;
            } else {
              continue;
            }
            filterData.push({
              chat_id: data?.chat_id,
              question_id: humanItem?.id,
              start_date: humanItem?.timestamp ? new Date(humanItem?.timestamp * 1000) : new Date(),
              question: humanItem?.content,
              message_id: aiItem?.id ? aiItem?.id : null,
              end_date: aiItem?.timestamp ? new Date(aiItem?.timestamp * 1000) : new Date(),
              html_code: aiItem?.content,
              feedback: aiItem?.feedback ? aiItem?.feedback : null,
              unique_id: Math.floor(Math.random() * 100),
            });

            i++;
          }
          let finalData;

          if (!wpChatDataList || wpChatDataList?.length === 0) {
            finalData = filterData;
          } else {
            finalData = wpChatDataList?.map(baseItem => {
              const matches = filterData?.filter(f => f?.question === baseItem?.question);
              if (matches?.length > 0) {
                // Merge matches into baseItem, then force unique_id from baseItem
                const merged = matches.reduce((acc, curr) => ({ ...acc, ...curr }), baseItem);
                return { ...merged, unique_id: baseItem?.unique_id };
              }
              return baseItem;
            });
          }
          setWpMessageList(finalData);
        }
      }
      setHistoryListLoading(false);
    } catch (error) {
      if (key === 'change_history') {
        setWpMessageList([]);
        toast.error(error?.response?.data?.error);
      }
      setHistoryListLoading(false);

    }
  };

  useEffect(() => {
    if (!selectedProject || !isArrayValid(wpPlatFormData)) return;

    const overallStatus = wpPlatFormData?.some(el => selectedProject?.[el?.key]);
    setIsAllSelected(overallStatus);
    if (selectedProject?.is_ai_active === 0 && overallStatus === true && wpUserStatus === true) {
      ProjectConnect(selectedProject?.id);
    } else if (selectedProject?.is_ai_active === 1 && overallStatus === false && wpUserStatus === true) {
      ProjectDisconnect(selectedProject?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject, wpUserStatus]);

  const handleChangeProject = (obj) => {
    setQuestionsShow(true);
    if (obj?.is_ai_active === 0) {
      setQuestionsList([]);
    }
    localStorage.setItem('wp_new_chat', true);
    setSelectedProject(obj);
    setChatId('');
    localStorage.setItem("chat_project_id", obj?.id);
    setWpMessageList('');
    setWpMessageAnswers('');
    dispatch({ type: WP_CHAT, payload: [] });
    let keysToRemove = ['project_title', 'table_name', 'project_name', 'wp_chat_id', 'wp_plan']
    keysToRemove.forEach(function (key) {
      localStorage.removeItem(key);
    });
  }

  const handleChangeHistory = (obj) => {
    setQuestionsShow(false);
    localStorage.removeItem('wp_new_chat');
    setChatId(obj?.chat_id);
    GetChatHistory(obj?.chat_id, 'change_history');
    localStorage.setItem('wp_chat_id', obj?.chat_id);
    dispatch({ type: WP_CHAT, payload: [] });
    if (isMobile) {
      setShowSideBar(false);
    }
  }

  const historyDelete = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await ChatHistoryDelete(chatDeleteId?.chat_id);
      if (status === 200) {
        if (wp_chat_id === chatDeleteId?.chat_id) {
          // setQuestionsShow(true);
          // localStorage.setItem('wp_new_chat', true);
          setChatId('');
          localStorage.removeItem("wp_chat_id");
          setWpMessageList([]);
          dispatch({ type: WP_CHAT, payload: [] });
        }
        await GetChatHistoryList("history_delete");
        toast.success(data?.message);
        setChatDeleteId("");
        setShowProjectModal(false);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      errorToast(error);
    }
  };

  const ProjectConnect = async (project_id) => {
    try {
      if (project_id) {
        const { data, status } = await ProjectConnection(project_id);
        if (status === 200) {
          if (data?.status === true) {
            setSelectedProject(prev => ({
              ...prev,
              is_ai_active: 1,
            }));
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const ProjectDisconnect = async (project_id) => {
    try {
      if (project_id) {
        const { data, status } = await ProjectDisConnection(project_id);
        if (status === 200) {
          if (data?.status === true) {
            setSelectedProject(prev => ({
              ...prev,
              is_ai_active: 0,
            }));
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  return (
    <>
      <div className="chatbotpage-wrapper">
        <div className={`chatbot-left-sidebar ${isMobile ? "chatbot_left_side_container_mobile" : "chatbot_left_side_Container"} ${showSideBar ? "chatbot_left_side_container_active" : "chatbot_left_side_container_deactive"}`} >
          <div className="title_container">
            <div className="icon_and_title">
              <div className="chatbot_icon">
                <DMCLogo />
              </div>
              <h4 className="title"> DM Captain <span> AI </span> </h4>
            </div>
            {isMobile && <div className="d-flex justify-content-center align-items-center">
              <img src={Drawer} alt="drawer" style={{ width: "max-content", height: "max-content", cursor: "pointer", }} onClick={() => isMobile && setShowSideBar(false)} />
            </div>
            }
          </div>
          <SearchSelect
            options={wpProject || []}
            getOptionLabel={(opt) =>
              opt?.title?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "")
            }
            getOptionValue={(opt) => opt?.id}
            onChange={(obj) => {
              handleChangeProject(obj);
            }}
            formatOptionLabel={(project) => (
              <div className="project-item">
                <img src={getFaviconUrl(project?.url)} title={project?.url} width={16} alt={project?.url} />
                <span>{project?.title}</span>
              </div>
            )}
            placeholder="Search Project"
            value={selectedProject}
            isLoading={loading}
            maxMenuHeight={180}
          />
          {selectedProject ? <ConnectionProjectList
            selectedProject={selectedProject}
            wpPlatFormData={wpPlatFormData}
            setSelectPlatForm={setSelectPlatForm}
            selectPlatForm={selectPlatForm}
          /> : ''}

          {/* <div className="chat-history-wrapper">
            <div className="history-title">Chat History</div>
            {wpChatHistoryLoading ? <div className="text-center"><Spinner size='sm' /></div> : <>
              {wpChatHistory?.length > 0 ? isArrayValid(wpChatHistory)?.map((item, i) => {
                return (
                  <div className="chat-history-card">
                    <h6>{item?.currentTime ? item?.currentTime : ''}</h6>
                    {isArrayValid(item?.itemList)?.map((el, index) => {
                      return (
                        <div className={`chat-history-item ${el?.chat_id === chatId ? 'active' : ''}`} key={index}>
                          <p className="chat-title text-truncate" onClick={() => handleChangeHistory(el)}>{el?.chat_title?.replaceAll('"', '')}</p>
                          <Dropdown className="history-dropdown">
                            <Dropdown.Toggle variant="link" id="dropdown-basic" className="custom-tooltip"> <img src={menuIcon} alt="menuIcon" className="menuIcon" />
                              <span className="hover-tooltip">Options</span>
                            </Dropdown.Toggle>
                            <Dropdown.Menu align="end" className="dropdown_div_action_button_container" >
                              <Dropdown.Item href="#/action-1"> <img src={share} alt="share" /> Share</Dropdown.Item>
                              <Dropdown.Item href="#/action-2"> <img src={edit} alt="share" /> Rename </Dropdown.Item>
                              <Dropdown.Item onClick={() => handleShowDeleteModal(el)}><img src={deleteIcon} alt="share" />Delete</Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      )
                    })}
                  </div>
                );
              }) : <span className="text-center d-block">No Data Found</span>}
            </>}
          </div>

          <div className="message-btn-action">
            <button className="btn btn-primary w-100" onClick={handleNewChat} disabled={isAllSelected === false || selectedProject?.is_ai_active === 0}> <i className="ri-add-fill"></i> Start new chat </button>
          </div> */}
        </div>
        <div className="right-chat-screen">
          <ChartScreenPage
            selectedProject={selectedProject}
            setWpMessageAnswers={setWpMessageAnswers}
            wpMessageAnswers={wpMessageAnswers}
            wpMessageLimit={wpMessageLimit}
            wpLoading={wpLoading}
            wpMessageList={wpMessageList}
            WpSendMessage={WpSendMessage}
            wpQuestion={wpQuestion}
            showSideBar={showSideBar}
            setShowSideBar={setShowSideBar}
            wpChatHistory={wpChatHistory}
            historyListLoading={historyListLoading}
            bottomRef={bottomRef}
            GetChatHistory={GetChatHistory}
            handleNewChat={handleNewChat}
            questionsShow={questionsShow}
            isAllSelected={isAllSelected}
            setShowPlanModal={setShowPlanModal}
            questionsList={questionsList}
            selectPlatForm={selectPlatForm}
          />
        </div>
        <ChabotPlanModal
          show={showPlanModal}
          handleClose={() => setShowPlanModal(false)}
        />
        {isMobile && showSideBar ? <div className='header-overly' onClick={() => setShowSideBar(false)}></div> : ''}
      </div>
      <Modal show={showProjectModal} onHide={handleCloseDeleteModal} centered size={'md'} className='detele-modal'>
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content">!</div>
          </div>
          <div className="content-block">
            <h5>Delete chat?</h5>
            <div className="font-size-16">This will delete {chatDeleteId?.chat_title && <strong>{chatDeleteId?.chat_title?.replaceAll('"', '')}</strong>}</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDeleteModal} className="btn btn-secondary btn-sm">Cancel</button>
            <button type="button" onClick={historyDelete} disabled={deleteloading} className="btn btn-danger btn-sm">
              Yes, delete it! {deleteloading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
