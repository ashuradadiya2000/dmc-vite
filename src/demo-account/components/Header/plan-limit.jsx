import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getWpProgressColor, isArrayValid } from '../../../helper';
import CustomProgressBar from '../../../components/custom-progressbar';

const PlanServicesPage = () => {
  const navigate = useNavigate();
  const [servicesList, setServicesList] = useState([]);
  const PlanName = {
    project: 'Projects',
    team: "Team members",
    keywordRange: "Keywords",
    backlink: "Backlinks per Month",
    websiteAudit: "Website Audit Pages per Month",
    fbInsight: "Facebook",
    instagram: "Instagram",
    linkedIn: "LinkedIn",
    planner: "Social Media Planner",
    googleAds: "Google Ads",
    fbAds: "Facebook Ads",
    youtube: "Youtube",
  };
  const dataList = [
    {
      "keyName": "project",
      "reach": 14,
      "limit": "50",
      "id": 1
    },
    {
      "keyName": "team",
      "reach": 1,
      "limit": "20",
      "id": 2
    },
    {
      "keyName": "keywordRange",
      "reach": 99,
      "limit": 10000,
      "id": 1
    },
    {
      "keyName": "backlink",
      "reach": 0,
      "limit": "60000",
      "id": 1
    },
    {
      "keyName": "websiteAudit",
      "reach": 13,
      "limit": "15000",
      "id": 1
    },
    {
      "keyName": "fbInsight",
      "reach": 2,
      "limit": "50",
      "id": 2
    },
    {
      "keyName": "instagram",
      "reach": 5,
      "limit": "50",
      "id": 2
    },
    {
      "keyName": "linkedIn",
      "reach": 3,
      "limit": "50",
      "id": 2
    },
    {
      "keyName": "youtube",
      "reach": 0,
      "limit": 0,
      "id": 2
    },
    {
      "keyName": "planner",
      "reach": 0,
      "limit": "10000",
      "id": 2
    },
    {
      "keyName": "googleAds",
      "reach": 4,
      "limit": "50",
      "id": 2
    },
    {
      "keyName": "fbAds",
      "reach": 1,
      "limit": "50",
      "id": 2
    }
  ]

  useEffect(() => {
    if (dataList) {
      setServicesList(dataList);
    }
  }, []);

  return (
    <>
      <div className='plan-limit-block'>
        <div className='plan-limit-header'>MY PLAN : Dhani, Dhani</div>
        <div className='plan-limit-body'>
          {isArrayValid(servicesList)?.map((item, i) => {
            const progressValue = (item?.reach === 0 && item?.limit === 0 || item?.limit === 0) ? 0 : (parseInt(item?.reach) / parseInt(item?.limit)) * 100;
            const TotalValue = Math.min(progressValue, 100);
            const color = getWpProgressColor(TotalValue);
            return (
              <div className="plan-item-list" key={i}>
                <div className='plan-name-limit'>
                  <span className='plan-name'>{PlanName[item?.keyName]}</span>
                  <span className='plan-limit'>{item?.reach ?? 0}/{item?.limit ?? 0}</span>
                </div>
                <div className='progress custom-progress-bar' style={{ '--color': color }}>
                  <CustomProgressBar progress={Math.round(TotalValue)} hoverTooltip={true} />
                </div>
              </div>
            );
          })}
        </div>
        <div className='plan-limit-footer'>
          <button className='btn btn-primary btn-sm' onClick={() => navigate('/demo/payment?key=services')}>See Plans and Pricing</button>
        </div>
      </div>
    </>
  )
}

export default PlanServicesPage