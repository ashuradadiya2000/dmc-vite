import React from 'react'
import { Link, useParams } from 'react-router-dom'
import AvatarImg from '../../../assets/images/default-avatar.png';
import { Spinner } from 'react-bootstrap';

export const ConnectionHeader = ({ bgcolor, color, titleLogo, handleMenuItem, activeTab }) => {
  const { id } = useParams();
  return (
    <div className='insights-active-tab' style={{ "--bgcolor": bgcolor }}>
      <div className='row g-2'>
        <div className='col-md-4'>
          <div className='tab-title text-start'>{titleLogo}</div>
        </div>
        <div className='col-md-8'>
          <div className='platform-block'>
            <span className='title'>Select Platform</span>
            <ul className='social-list'>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'instagram' ? 'active' : ''} onClick={() => handleMenuItem('ins-insights')}>
                <Link to={`/demo/project/${id}/ins-insights`}><i className="ri-instagram-line"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'facebook' ? 'active' : ''} onClick={() => handleMenuItem('facebook-insights')}>
                <Link to={`/demo/project/${id}/facebook-insights`} ><i className="ri-facebook-fill"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'linkedin' ? 'active' : ''} onClick={() => handleMenuItem('linkedin-insights')}>
                <Link to={`/demo/project/${id}/linkedin-insights`}><i className="ri-linkedin-fill"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'youtube' ? 'active' : ''} onClick={() => handleMenuItem('youtube')}>
                <Link to={`/demo/project/${id}/youtube`}><i className="ri-youtube-line"></i></Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export const TopConnectHeader = ({ bgcolor, color, titleLogo, loadingData, selectAccountList, handleStroge, activeTab, accountName, accountLogo, accountFollowers }) => {
  const { id } = useParams();
  return (
    <div className='insights-active-tab' style={{ "--bgcolor": bgcolor }}>
      <div className='row g-2'>
        <div className='col-md-4'>
          <div className='account-name-list'>
            {selectAccountList && loadingData ? <div className='text-center'><Spinner animation="grow" size="sm" /></div> :
              <>
                <div className='user-img'><img src={accountLogo ? accountLogo : AvatarImg} width={40} /> </div>
                <div className='account-name-block'>
                  <h6>{accountName ? accountName : ''}</h6>
                  <span>{accountFollowers ? accountFollowers : '0'} {activeTab === 'youtube' ? 'Subscribers' : 'Followers'}</span>
                  {activeTab === 'instagram' && <span>{selectAccountList?.follows_count ? selectAccountList?.follows_count : '0'} Following</span>}
                </div>
              </>
            }
          </div>
        </div>
        <div className='col-md-4'>
          <div className='tab-title d-md-flex'>{titleLogo}</div>
        </div>
        <div className='col-md-4'>
          <div className='platform-block'>
            <span className='title'>Select Platform</span>
            <ul className='social-list'>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'instagram' ? 'active' : ''} onClick={() => handleStroge('ins-insights')}>
                <Link to={`/demo/project/${id}/ins-insights`}><i className="ri-instagram-line"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'facebook' ? 'active' : ''} onClick={() => handleStroge('facebook-insights')}>
                <Link to={`/demo/project/${id}/facebook-insights`} ><i className="ri-facebook-fill"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'linkedin' ? 'active' : ''} onClick={() => handleStroge('linkedin-insights')}>
                <Link to={`/demo/project/${id}/linkedin-insights`}><i className="ri-linkedin-fill"></i></Link>
              </li>
              <li style={{ "--color": activeTab ? color : `#45025e` }} className={activeTab === 'youtube' ? 'active' : ''} onClick={() => handleStroge('youtube')}>
                <Link to={`/demo/project/${id}/youtube`}><i className="ri-youtube-line"></i></Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
