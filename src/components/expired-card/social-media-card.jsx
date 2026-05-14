import SubscriptionPlan from '../../pages/SubscriptionPlanList'

const SocilaMediaExpiredCard = () => {
  const freeplan_validity = localStorage.getItem('freeplan_validity');
  return (
    <>
      <div className='subscription-expiry-block card mb-0'>
        <div className='content-block'>
          <h5>Accelerate Your <strong>Social Media and Ads</strong> Growth</h5>
          <p>Unlock the tools you need to plan, analyze,<br /> and optimize your Social Media and Ads campaigns like never before.</p>
          <p>🚀 Start Your {freeplan_validity ? freeplan_validity : 0}-Day Free Trial Now!</p>
        </div>
        <SubscriptionPlan
          socialPlan={true}
          plan_category='social_and_ads'
        />
      </div>
    </>
  )
}

export default SocilaMediaExpiredCard
