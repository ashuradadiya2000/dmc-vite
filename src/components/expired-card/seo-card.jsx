import React from 'react'
import SubscriptionPlan from '../../pages/SubscriptionPlanList';

const SeoExpiredCard = () => {
  const freeplan_validity = localStorage.getItem('freeplan_validity');
  return (
    <>
      <div className='subscription-expiry-block card mb-0'>
        <div className='content-block'>
          <h5>Analyze Your <strong>SEO</strong> Like Never Before</h5>
          <p>Unlock the powerful tools you need to plan, analyze,<br /> and optimize your SEO strategies with precision.</p>
          <p>🚀 Start Your {freeplan_validity ? freeplan_validity : 0}-Day Free Trial Now!</p>
        </div>
        <SubscriptionPlan
          seoPlan={true}
          plan_category='seo'
        />
      </div>
    </>
  )
}

export default SeoExpiredCard