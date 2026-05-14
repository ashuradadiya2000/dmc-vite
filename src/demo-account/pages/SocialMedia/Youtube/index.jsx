import React, { useState } from 'react'
import { companyDetails } from './components/data'
import YouTubeDatePicker from '../../../../pages/SocialMedia/Youtube/datepicker'
import { isArrayValid } from '../../../../helper'
import moment from 'moment'
import ContentTabs from './components/content'
import AudienceTab from './components/audience'
import { TopConnectHeader } from '../top-header'

const YouTubePage = () => {
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(7, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [status, setStatus] = useState('content');
  const handleSetStroge = (key) => {
    localStorage.setItem('menu_item', key)
  }
  const mainTabItems = [
    { key: 'content', label: 'Content' },
    { key: 'audience', label: 'Audience' }
  ];
  return (
    <div className='analytics-card'>
      <div className='youtube-header'>
        <TopConnectHeader
          color='#FD0100'
          bgcolor='#DBDBDB'
          titleLogo={<img src={require('../../../../assets/images/youtube-logo.png')} alt="" />}
          selectAccountList={companyDetails}
          handleStroge={handleSetStroge}
          activeTab="youtube"
          accountName={companyDetails?.name}
          accountLogo={companyDetails?.img_url}
          accountFollowers={companyDetails?.subscriber_count}
        />
        <div className='connections-wrapper'>
          <div className='link-tab-block'>
            <ul className='link-tab-list'>
              {isArrayValid(mainTabItems)?.map(item => (
                <li key={item?.key} className={status === item?.key ? 'active' : ''}
                  onClick={() => {
                    setStatus(item?.key);
                  }}
                >
                  {item?.label}
                </li>
              ))}
            </ul>
            <div className='title-list-block mb-0 ms-auto'>
              <YouTubeDatePicker
                callback={(start, end) => {
                  setSelectCustomDate({ start, end });
                }}
                lifetime_date={companyDetails?.published_at}
              />
            </div>
          </div>
        </div>
        {status === 'content' && <ContentTabs />}
        {status === 'audience' && <AudienceTab />}
      </div>
    </div>
  )
}

export default YouTubePage