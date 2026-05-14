import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom';
import { FbDeletePost, FbSchedulePostData, FbScheduledDeletePost } from '../../../../../services/facebook-meta';
import { errorToast, isArrayValid } from '../../../../../helper';
import moment from 'moment';
import { Calendar, momentLocalizer } from "react-big-calendar";
import { toast } from 'react-toastify';
import UpdateList from '../../insights/components/insights-table/update-list';
import { InstaSchedulePostData, InstaScheduledDeletePost } from '../../../../../services/instagram';
import UpdateSchedulingPost from './update-scheduled-post';
import { MetaGetScheduleTime } from '../../../../../services/google-api';
import timezones from 'timezones-list';
import { LinkedinDeletePost, LinkedinScheduledDeletePost, LinkedinScheduledPost } from '../../../../../services/linkedin';
import DeleteModal from '../../../../../components/common-modal/delete-modal';
import { useSelector } from 'react-redux';
import ViewPost from '../../../instagram/insights/components/insights-table/view-post';
import LinkedinViewPost from './linkedin-view-post';
import FbViewPost from '../../insights/components/insights-table/view-post';

const CreatePost = ({ getPost, setNotificationList, fbInsightsToken, fbPageId, setLast7DaysCount, setPostLoading, selectInstaAccountList, selectLinkedinAccountList, selectFbAccountList, isUpdated, isUpdatedLinkedin, instaPageId, linkedinPageId, handleSelectSlot, metaAccess, handleUpdatePost }) => {
  const { id } = useParams();
  const [postData, setPostData] = useState([]);
  const [instaPostData, setInstaPostData] = useState([]);
  const [linkedinPostData, setLinkedinPostData] = useState([]);
  const localizer = momentLocalizer(moment)
  const [postItem, setPostItem] = useState('');
  const [updateShow, setUpdateShow] = useState(false);
  const [updateSchedulingShow, setUpdateSchedulingShow] = useState(false)
  const [showDelete, setShowDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const startDate = moment().startOf('month').toDate();
  const endDate = moment().endOf('month').toDate();
  const [dateRange, setDateRange] = useState({ start: startDate, end: endDate });
  const [selectedTimeZone, setSelectedTimeZone] = useState([]);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [postShow, setPostShow] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [currentView, setCurrentView] = useState('month');

  useEffect(() => {
    if (metaAccess === false) {
      setPostData([]);
      setInstaPostData([]);
      setLinkedinPostData([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metaAccess]);

  const handleCloseDelete = () => {
    setPostItem('');
    setShowDelete(false);
  }
  const handleShowDelete = (item) => {
    setPostItem(item);
    setShowDelete(true);
  };
  const handleUpdateClose = () => {
    setPostItem('');
    setUpdateShow(false);
  };
  const handleUpdateShow = (item) => {
    setPostItem(item);
    setUpdateShow(true);
  };
  const handleUpdateSchedulingClose = () => {
    setPostItem('');
    setUpdateSchedulingShow(false);
  };
  const handleUpdateSchedulingShow = (item) => {
    FbGetScheduleTime();
    setPostItem(item);
    setUpdateSchedulingShow(true);
  };

  useEffect(() => {
    if (fbInsightsToken && fbPageId) {
      FbGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbInsightsToken, fbPageId, dateRange, getPost]);

  const FbGetPostData = async () => {
    setPostData([]);
    try {
      setPostLoading(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken,
        page_id: fbPageId,
        date_range: "CUSTOM" + ' ' + moment(dateRange?.start).format('YYYY-MM-DD') + ' ' + moment(dateRange?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbSchedulePostData(payload);
      if (status === 200) {
        const fbList = isArrayValid(data?.data)?.map(item => ({
          social_label: 'facebook',
          title: item?.message,
          start: moment(new Date(item?.start_date * 1000)).toDate(),
          end: moment(new Date(item?.end_date * 1000)).toDate(),
          ...item
        }));
        setPostData(fbList);
      }
      setPostLoading(false);
    } catch (error) {
      setPostLoading(false);
       
    }
  };

  useEffect(() => {
    if (instaPageId) {
      InstaGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId, dateRange, isUpdated]);

  const InstaGetPostData = async () => {
    setInstaPostData([]);
    try {
      setPostLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
        date_range: "CUSTOM" + ' ' + moment(dateRange?.start).format('YYYY-MM-DD') + ' ' + moment(dateRange?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await InstaSchedulePostData(payload);
      if (status === 200) {
        const instaList = isArrayValid(data?.data)?.map(item => ({
          social_label: 'instagram',
          title: item?.message,
          start: moment(new Date(item?.start_date * 1000)).toDate(),
          end: moment(new Date(item?.end_date * 1000)).toDate(),
          ...item
        }));
        setInstaPostData(instaList);
      }
      setPostLoading(false);
    } catch (error) {
      setPostLoading(false);
       
    }
  };

  useEffect(() => {
    if (linkedinPageId) {
      LinkedInGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedinPageId, isUpdatedLinkedin, dateRange]);

  const LinkedInGetPostData = async () => {
    setLinkedinPostData([]);
    try {
      setPostLoading(true);
      const payload = {
        project_id: atob(id),
        org_id: linkedinPageId,
        date_range: "CUSTOM" + ' ' + moment(dateRange?.start).format('YYYY-MM-DD') + ' ' + moment(dateRange?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await LinkedinScheduledPost(payload);
      if (status === 200) {
        const LinkedinList = isArrayValid(data?.data)?.map(item => ({
          social_label: 'linkedin',
          title: item?.text,
          start: moment(new Date(item?.start_date)).toDate(),
          end: moment(new Date(item?.end_date)).toDate(),
          ...item
        }));
        setLinkedinPostData(LinkedinList);
      }
      setPostLoading(false);
    } catch (error) {
      setPostLoading(false);
       
    }
  };
  const handleRangeChange = (date) => {
    if (date) {
      const firstDayOfMonth = moment(date).startOf('month').toDate();
      const lastDayOfMonth = moment(date).endOf('month').toDate();
      setDateRange({ start: firstDayOfMonth, end: lastDayOfMonth });
    }
  };
  const FbMetaPostDelete = async () => {
    try {
      if (postItem?.pname == 'fb-feed' || postItem?.pname == 'fb-post' || postItem?.pname == 'fb-reel' || postItem?.pname == 'fb-story') {
        setIsLoading(true);
        const { data, status } = await FbScheduledDeletePost(postItem?.id, postItem?.schedule_id, userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
        if (status === 200) {
          setPostItem('');
          await FbGetPostData();
          setShowDelete(false);
          toast.success(data?.message);
        }
        setIsLoading(false);
      } else {
        setIsLoading(true);
        const payload = {
          project_id: atob(id),
          post_id: postItem?.id,
          access_token: fbInsightsToken,
          user_id: userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id
        }
        const { data, status } = await FbDeletePost(payload);
        if (status === 200) {
          setPostItem('');
          setShowDelete(false);
          toast.success(data?.message);
          await FbGetPostData();
        }
        setIsLoading(false);
      }
    } catch (error) {
      
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };

  const InstaMetaPostDelete = async () => {
    try {
      if (postItem?.pname == 'insta-feed' || postItem?.pname == 'insta-story' || postItem?.pname == 'insta-reel') {
        setIsLoading(true);
        const { data, status } = await InstaScheduledDeletePost(postItem?.id, postItem?.schedule_id, userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
        if (status === 200) {
          setPostItem('');
          setShowDelete(false);
          toast.success(data?.message);
          await InstaGetPostData();
        }
        setIsLoading(false);
      }
    } catch (error) {
      
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };

  const LinkedinPostDelete = async () => {
    try {
      if (postItem?.scheduled_publish_time == 1) {
        setIsLoading(true);
        const { data, status } = await LinkedinScheduledDeletePost(postItem?.id, postItem?.schedule_id, userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
        if (status === 200) {
          setPostItem('');
          setShowDelete(false);
          toast.success(data?.message);
          await LinkedInGetPostData();
        }
      } else {
        setIsLoading(true);
        const { data, status } = await LinkedinDeletePost(atob(id), postItem?.id, userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id);
        if (status === 200) {
          setPostItem('');
          setShowDelete(false);
          toast.success(data?.message);
          await LinkedInGetPostData();
        }
      }
      setIsLoading(false);
    } catch (error) {
      
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };

  const handleSelect = (event) => {
    setSelectedRow(event.resourceId);
  };

  const iconComponents = {
    instagram: <i className='ri-instagram-line'></i>,
    facebook: <i className='ri-facebook-fill'></i>,
    linkedin: <i className='ri-linkedin-fill'></i>,
  };

  const handlePostShow = (item) => {
    setPostItem(item);
    setPostShow(true);
    localStorage.removeItem('add_comments');
  };
  const handlePostClose = () => {
    setPostItem('');
    setPostShow(false);
  };

  const EventComponent = ({ event }) => {
    const isActive = event?.resourceId === selectedRow;
    return (
      <div className={`cell ${isActive ? 'active' : ''}`}>
        {event?.scheduled_publish_time === 1 ?
          <div className='title-event-link' onClick={() => handlePostShow(event)}>
            {event?.title ? <div className="rbc-event-title">{event?.title}</div> : ''}
            {iconComponents[event?.social_label] ?? ''}
          </div> :
          <Link to={event?.social_label === 'linkedin' ? event?.url : event?.post_link} target='_blank' className='title-event-link'>
            {event?.title ? <div className="rbc-event-title">{event?.title}</div> : ''}
            {iconComponents[event?.social_label] ?? ''}
          </Link>
        }
        <div className='event-action'>
          {/* {event?.view_type !== 'reel' && event?.is_editable === true && <i className="ri-pencil-fill font-size-16 text-primary" onClick={() => handleUpdateShow(event)}></i>} */}
          {event?.social_label === 'linkedin' ? event?.is_editable === true && event?.scheduled_publish_time === 1 && <>
            {/* <i className="ri-pencil-fill font-size-16 text-primary" onClick={() => handleUpdateSchedulingShow(event)}></i> */}
          </> :
            event?.is_editable === true && event?.pname !== null && event?.scheduled_publish_time === 1 && <>
              <i className="ri-pencil-fill font-size-16 text-primary" onClick={() => handleUpdateSchedulingShow(event)}></i>
            </>
          }
          {event?.scheduled_publish_time === 1 &&
            <i className="ri-pencil-fill font-size-16 text-primary" onClick={() => handleUpdatePost(event)}></i>
          }
          {
            (event?.social_label === "instagram" && event?.scheduled_publish_time === 1) || event?.social_label !== "instagram" ?
              <i className="ri-delete-bin-5-fill font-size-14 text-danger" onClick={() => handleShowDelete(event)}></i>
              : ''
          }
        </div>
      </div>
    );
  }

  const mergedData = [...linkedinPostData, ...instaPostData, ...postData];

  useEffect(() => {
    if (mergedData) {
      const endOfMonth = moment().endOf('month').format('YYYY-MM-DD hh:mm');
      if (moment(dateRange?.end).format('YYYY-MM-DD') === moment(endOfMonth).format('YYYY-MM-DD')) {
        const today = new Date();
        const date15DaysAgo = new Date(today);
        date15DaysAgo.setDate(today.getDate() - 15);
        const recentActivities = mergedData?.filter(post => {
          const postDate = new Date(post?.start);
          return postDate >= date15DaysAgo && postDate <= today;
        });
        if (recentActivities?.length > 0) {
          setNotificationList('');
        } else {
          setNotificationList(<>No activity in the last <strong>15 days</strong></>);
        }

        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);
        const postsLast7Days = mergedData?.filter(post => {
          const postDate = new Date(post?.start);
          return postDate >= sevenDaysAgo && postDate <= today;
        });
        const last7Days = postsLast7Days?.length;
        setLast7DaysCount(last7Days);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedinPostData, instaPostData, postData]);

  const FbGetScheduleTime = async () => {
    try {
      var { data, status } = await MetaGetScheduleTime(atob(id));
      if (status === 200) {
        if (data?.data?.fb_schedule_time && data?.data?.fb_schedule_time?.length > 0) {
          const obj = Array.isArray(timezones) ? timezones?.find(item => item?.tzCode === data?.data?.fb_schedule_time) : null;
          setSelectedTimeZone(obj);
        }
      }
    } catch (error) {
       
      errorToast(error);
    }
  };

  const CustomDateCell = ({ children, value, scheduledPosts }) => {
    const itemStartDate = moment(value).startOf('day');
    const minDate = moment().startOf('day');
    const hasScheduledPost = scheduledPosts.some(post =>
      moment(post.start).isSame(itemStartDate, 'day')
    );

    return (
      <div className={`rbc-day-bg ${itemStartDate.isSame(minDate, 'day') ? "rbc-today" : ""}`}>
        {!hasScheduledPost && itemStartDate.isSameOrAfter(minDate) && (
          <div className="slot-plus-icons">
            <i className="ri-add-fill"></i>
          </div>
        )}
      </div>
    );
  };
  return (
    <>
      <div className={`scheduling-calendar-block ${currentView === "week" ? 'week-view' : currentView === "day" ? 'day-view' : ''}`}>
        <Calendar
          onSelect={handleSelect}
          localizer={localizer}
          events={mergedData}
          views={['month', 'week', 'day']}
          view={currentView} // set controlled view
          onView={(view) => setCurrentView(view)} // update view on change
          defaultView="month"
          defaultDate={new Date()}
          onNavigate={handleRangeChange}
          selectable
          startAccessor="start"
          endAccessor="end"
          style={{ height: 800 }}
          onSelectSlot={handleSelectSlot}
          // components={{ event: EventComponent }}
          components={{
            dateCellWrapper: (props) => <CustomDateCell {...props} scheduledPosts={mergedData} />,
            event: EventComponent
          }}
          styles={{
            daySlot: {
              height: event => (event ? 100 : 50),
            },
          }}
        />
      </div>
      <Modal
        className="add-features-modal"
        size={'md'}
        show={updateShow}
        onHide={handleUpdateClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Post </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateList
            setUpdateShow={setUpdateShow}
            FbGetPostData={FbGetPostData}
            postItem={postItem}
          />
        </>
      </Modal>
      <Modal
        className="add-features-modal"
        size={'lg'}
        show={updateSchedulingShow}
        onHide={handleUpdateSchedulingClose}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Post</h5>
            <button type="button" className="btn-close" onClick={handleUpdateSchedulingClose}></button>
          </div>
          <UpdateSchedulingPost
            setUpdateSchedulingShow={setUpdateSchedulingShow}
            FbGetPostData={FbGetPostData}
            InstaGetPostData={InstaGetPostData}
            LinkedInGetPostData={LinkedInGetPostData}
            postItem={postItem}
            setSelectedTimeZone={setSelectedTimeZone}
            selectedTimeZone={selectedTimeZone}
            fbInsightsToken={fbInsightsToken}
            fbPageId={fbPageId}
            selectInstaAccountList={selectInstaAccountList}
          // selectLinkedinAccountList={selectLinkedinAccountList}
          />
        </>
      </Modal>
      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText="post"
        btnComponent={<>
          {postItem?.pname == 'insta-feed' || postItem?.pname == 'insta-story' || postItem?.pname == 'insta-reel' ?
            <button className='btn btn-danger btn-sm' disabled={isLoading} type="submit" onClick={InstaMetaPostDelete}>
              Yes, Delete {isLoading && <Spinner className="ms-2" size='sm' />}
            </button>
            : postItem?.social_label === 'linkedin' ?
              <button className='btn btn-danger btn-sm' disabled={isLoading} type="submit" onClick={LinkedinPostDelete}>
                Yes, Delete {isLoading && <Spinner className="ms-2" size='sm' />}
              </button> :
              <button className='btn btn-danger btn-sm' disabled={isLoading} type="submit" onClick={FbMetaPostDelete}>
                Yes, Delete {isLoading && <Spinner className="ms-2" size='sm' />}
              </button>
          }
        </>}
      />
      <Modal
        className={postItem?.social_label === "linkedin" ? '' : postItem?.social_label === "instagram" ? 'insta-post-modal' : 'view-post-modal'}
        size={postItem?.social_label === "linkedin" ? 'md' : 'lg'}
        show={postShow}
        onHide={handlePostClose}
        centered
        keyboard={false}
        backdrop="static"
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> View Post </h5>
            <button type="button" className="btn-close" onClick={handlePostClose}></button>
          </div>
          {postItem?.social_label === "facebook" &&
            <FbViewPost
              setPostShow={setPostShow}
              postItem={postItem}
              selectAccountList={selectFbAccountList}
            />}
          {postItem?.social_label === "instagram" &&
            <ViewPost
              setPostShow={setPostShow}
              postItem={postItem}
              selectAccountList={selectInstaAccountList}
            />}
          {postItem?.social_label === "linkedin" &&
            <LinkedinViewPost
              setPostShow={setPostShow}
              postItem={postItem}
              selectAccountList={selectLinkedinAccountList}
            />
          }
        </>
      </Modal>
    </>
  )
}

export default CreatePost