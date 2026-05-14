import moment from 'moment';
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { OfferCodeIcons } from '../../../components/icons/icons';

const SubscriptionsBannerPage = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [freePlan, setFreePlan] = useState("");

  useEffect(() => {
    if (!userInfo?.user_sub_details) return;
    const activePlan = userInfo?.user_sub_details?.find((el) => el?.is_active === 1);
    if (activePlan) {
      const planDetails = JSON.parse(activePlan?.subscription_json);
      if (planDetails?.is_free === 1) {
        let dayLeft = 0;
        const today = moment();
        const expiryDate = moment(activePlan?.sub_expiry_date, "YYYY-MM-DD HH:mm:ss");

        if (expiryDate?.isValid()) {
          const daysLeft = Math.ceil(expiryDate.diff(today, 'days', true));
          dayLeft = daysLeft > 0 ? `${daysLeft}` : `Expired ${Math.abs(daysLeft)} day${Math.abs(daysLeft) !== 1 ? 's' : ''} ago`;
        }
        setFreePlan({
          totalDay: planDetails?.validity ?? 0,
          planName: planDetails?.name,
          dayLeft,
        });
      } else {
        setFreePlan(null)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const SubscriptionBanner = ({ title, subtitle, buttonText, buttonAction, footerText, imageSrc }) => {
    return (
      <div className="subscriptions-top-banner ag-dashboard-banner">
        <div className="content-block">
          <div className='offer-icons'>
            <OfferCodeIcons />
            <h5>⏳ Only {freePlan?.dayLeft ? freePlan?.dayLeft : 0} days left - upgrade to continue uninterrupted.</h5>
          </div>
          <div className="content-text">
            <h3>{title}</h3>
            <h6>{subtitle}</h6>
            <div className='free-plan-text'>
              {footerText && (<h6 className="mb-0 order-sm-2">{footerText}</h6>)}
              <button className="btn-sm btn btn-green order-sm-1" onClick={buttonAction}> {buttonText} </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {freePlan ? <>
        <SubscriptionBanner
          title={<>You’re on the DM Cockpit <br className='d-none d-lg-block' /><span>FREE</span> plan — great start!</>}
          subtitle="Upgrade now to manage more projects, increase limits, and access premium digital tools."
          buttonText="Upgrade Now"
          buttonAction={() => navigate('/subscription-plan')}
          footerText={<>Stay cool, we have a <strong>{freePlan?.totalDay ? freePlan?.totalDay : 0} Days</strong><br className='d-none d-lg-block' /> money back guaranteed!</>}
          imageSrc={require('../../../assets/images/free-plan.webp')}
        />
      </> : ''}
    </>
  )
}

export default SubscriptionsBannerPage