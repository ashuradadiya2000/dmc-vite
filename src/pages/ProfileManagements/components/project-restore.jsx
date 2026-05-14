import React, { useEffect, useState } from 'react'
import ProjectRestore from '../../ProjectRestore';
import { useSelector } from 'react-redux';
import SubscriptionPlan from '../../SubscriptionPlanList';

const ProjectRestoreList = () => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [activePlan, setActivePlan] = useState([]);

  useEffect(() => {
    if (userInfo) {
      const activePlanList = userInfo?.user_sub_details?.filter(item => item?.is_active == 1);
      setActivePlan(activePlanList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  return (
    <>
      {activePlan?.length > 0 ?
        <div className="card api-card mb-0">
          <div className="card-body p-4">
            <div className="alert alert-warning" role="alert">If you don't recover your projects, it will be automatically delete within 30 days</div>
            <ProjectRestore />
          </div>
        </div>
        : <SubscriptionPlan activePlanSatus={true} />
      }
    </>
  )
}

export default ProjectRestoreList