import React from 'react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import CompanyTable from '../Company/Company-List';
import { isArrayValid } from '../../helper';
import SocilaMediaExpiredCard from '../../components/expired-card/social-media-card';

const WhiteLabels = () => {
  const [isExistWhitelable, setExistWhitelable] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const teams = localStorage.getItem('teams');

  useEffect(() => {
    const userSubDetails = userInfo?.user_sub_details;
    if (Array.isArray(userSubDetails)) {
      isArrayValid(userSubDetails)?.some((item) => {
        if (item?.subscription_json) {
          const subscription = JSON.parse(item?.subscription_json);
          const list = subscription?.subscription_feature;
          if (list && list?.length > 0 && Array.isArray(list)) {
            for (const feature of list) {
              for (const item2 of feature?.feature_items) {
                if (item2?.default_label === "white_label" && item2?.value == 1) {
                  return setExistWhitelable(true);
                }
              }
            }
          }
        }
        return false;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  return (
    <>
      {teams === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          <div className="card mb-0">
            <div className="card-body p-4">
              {/* <h5 className="mb-4">White Labels</h5> */}
              {isExistWhitelable ? (
                <CompanyTable />
              ) : (
                <div className="alert alert-warning mb-0" role="alert">
                  You don't have subscription having "White Label", if you want to use this feature, you will have to upgrade to plan.
                </div>
              )}
            </div>
          </div>
        </>
      }
    </>
  );
};

export default WhiteLabels;
