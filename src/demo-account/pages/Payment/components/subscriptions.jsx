import React from 'react'
import ServicesTableList from './services-table'
import ServicesTransactionsTableList from './services-transactions-table';
import { useNavigate } from 'react-router-dom';

const SubscriptionsPage = ({ invoiceDownload, activeTab, setActiveTab }) => {
  const navigate = useNavigate();
  const SubscriptionBanner = ({ title, subtitle, buttonText, buttonAction, footerText, imageSrc }) => {
    return (
      <div className="subscriptions-top-banner mb-3" style={{ backgroundImage: `url(${imageSrc})` }}>
        <div className="content-block">
          <div className="content-text">
            <h3>{title}</h3>
            <h6>{subtitle}</h6>
            <button className="btn-sm btn btn-green" onClick={buttonAction}> {buttonText} </button>
          </div>
          {footerText && (
            <div className='free-plan-text mt-2'>
              <img src={require('../../../../assets/images/progress-bar.webp')} alt="" />
              <h6 className="mb-0">{footerText}</h6>
            </div>
          )}
        </div>
      </div>
    );
  };
  return (
    <>
      <div className='subscriptions-pages'>
        <SubscriptionBanner
          title="You're All Set with DM Cockpit!"
          subtitle={<>Enjoy the Best of Both Worlds with Unlimited SEO & Social Media Power 🚀 Keep an eye on your dashboard,<br /> for upcoming features and exclusive content!</>}
          buttonText="Explore Your Dashboard Now"
          buttonAction={() => navigate('/projects-dashboard')}
          imageSrc={require('../../../../assets/images/seo-social.webp')}
        />
        <ServicesTableList
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <ServicesTransactionsTableList setActiveTab={setActiveTab} invoiceDownload={invoiceDownload} />
      </div>
    </>
  )
}

export default SubscriptionsPage