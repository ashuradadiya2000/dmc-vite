import React, { useEffect, useState } from 'react'
import { Link} from 'react-router-dom';
import { isArrayValid } from '../../../../../../helper';
import moment from 'moment';
import { Calendar, momentLocalizer } from "react-big-calendar";
import timezones from 'timezones-list';
import { fbSchedulePost, instaSchedulePost, linSchedulePost, scheduleTime } from './data';

const CreatePost = ({setLast7DaysCount}) => {
  const [postData, setPostData] = useState([]);
  const [instaPostData, setInstaPostData] = useState([]);
  const [linkedinPostData, setLinkedinPostData] = useState([]);
  const localizer = momentLocalizer(moment)
  const startDate = moment().startOf('month').toDate();
  const endDate = moment().endOf('month').toDate();
  const [dateRange, setDateRange] = useState({ start: startDate, end: endDate });
  const [selectedTimeZone, setSelectedTimeZone] = useState([]);

  useEffect(() => {
    if (fbSchedulePost || linSchedulePost || instaSchedulePost) {
      const fbList = isArrayValid(fbSchedulePost)?.map(item => ({
        social_label: 'facebook',
        title: item?.message,
        start: moment(new Date(item?.start_date * 1000)).toDate(),
        end: moment(new Date(item?.end_date * 1000)).toDate(),
        ...item
      }));
      setPostData(fbList);
      const instaList = isArrayValid(instaSchedulePost)?.map(item => ({
        social_label: 'instagram',
        title: item?.message,
        start: moment(new Date(item?.start_date * 1000)).toDate(),
        end: moment(new Date(item?.end_date * 1000)).toDate(),
        ...item
      }));
      setInstaPostData(instaList);
      const LinkedinList = isArrayValid(linSchedulePost)?.map(item => ({
        social_label: 'linkedin',
        title: item?.text,
        start: moment(new Date(item?.start_date)).toDate(),
        end: moment(new Date(item?.end_date)).toDate(),
        ...item
      }));
      setLinkedinPostData(LinkedinList);
      const obj = Array.isArray(timezones) ? timezones?.find(item => item?.tzCode === scheduleTime?.fb_schedule_time) : null;
      setSelectedTimeZone(obj);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRangeChange = (date) => {
    if (date) {
      const firstDayOfMonth = moment(date).startOf('month').toDate();
      const lastDayOfMonth = moment(date).endOf('month').toDate();
      setDateRange({ start: firstDayOfMonth, end: lastDayOfMonth });
    }
  };
  const [selectedRow, setSelectedRow] = useState(null);

  const handleSelect = (event) => {
    setSelectedRow(event.resourceId);
  };
  const iconComponents = {
    instagram: <i className='ri-instagram-line'></i>,
    facebook: <i className='ri-facebook-fill'></i>,
    linkedin: <i className='ri-linkedin-fill'></i>,
  };
  const EventComponent = ({ event }) => {
    const isActive = event?.resourceId === selectedRow;
    return (
      <div className={`cell ${isActive ? 'active' : ''}`}>
        <Link to={event?.post_link} target='_blank' className='title-event-link'>
          <div className="rbc-event-title">{event?.title ? event?.title : ''}</div>
          {iconComponents[event?.social_label] ?? ''}
        </Link>
        <div className='event-action'>
          {event?.social_label === 'linkedin' ? event?.is_editable === true && event?.scheduled_publish_time === 1 && <>
          </> :
            event?.is_editable === true && event?.pname !== null && event?.scheduled_publish_time === 1 && <>
              <i className="ri-pencil-fill font-size-16 text-primary" ></i>
            </>
          }
          <i className="ri-delete-bin-5-fill font-size-14 text-danger"></i>
        </div>
      </div>
    );
  }

  const mergedData = [...linkedinPostData, ...instaPostData, ...postData];

  useEffect(() => {
    if (mergedData) {
      const today = new Date();
      const date15DaysAgo = new Date(today);
      date15DaysAgo.setDate(today.getDate() - 15);
      const recentActivities = mergedData?.filter(post => {
        const postDate = new Date(post?.start);
        return postDate >= date15DaysAgo && postDate <= today;
      });
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 7);
      const postsLast7Days = mergedData?.filter(post => {
        const postDate = new Date(post?.start);
        return postDate >= sevenDaysAgo && postDate <= today;
      });
      const last7Days = postsLast7Days?.length;
      setLast7DaysCount(last7Days);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mergedData]);

  return (
    <>
      <div className="myCustomHeight">
        <Calendar
          onSelect={handleSelect}
          localizer={localizer}
          events={mergedData}
          views={['month', 'week', 'day']}
          defaultView="month"
          defaultDate={new Date()}
          onNavigate={handleRangeChange}
          selectable
          startAccessor="start"
          endAccessor="end"
          style={{ height: 800 }}
          components={{ event: EventComponent }}
          styles={{
            daySlot: {
              height: event => (event ? 100 : 50),
            },
          }}
        />
      </div>
    </>
  )
}

export default CreatePost