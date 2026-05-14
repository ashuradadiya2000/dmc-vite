import React, { useEffect, useState } from 'react';
import { GetOptimizationScore } from '../../../../../services/google-ads';
import { Spinner } from 'react-bootstrap';
import moment from 'moment';

const OptimizationScore = ({ selectChartStatus, selectCustomDate, customerId, managerId, googleToken }) => {
  const [campaignChart, setCampaignChart] = useState(null);
  const [loading, setLoading] = useState(false);
  const g_ads_customer_id = localStorage.getItem('g_ads_customer_id');

  useEffect(() => {
    if (customerId && managerId) {
      ChartCampaignsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g_ads_customer_id])

  const ChartCampaignsList = async () => {
    setCampaignChart(null);
    try {
      setLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetOptimizationScore(payload);
      if (status === 200) {
        if (data?.length > 0) {
          setCampaignChart(data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  const scoreTotal = Array.isArray(campaignChart) ? campaignChart?.reduce((acc, cur) => acc + (cur?.optimizationScore ?? 0), 0) : 0;
  const totalScore = campaignChart?.length
  const avgScore = scoreTotal / totalScore

  return (
    <div className='card-body optimization-wrapper'>
      {loading ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
        <div className='optimization-progressbar'>
          <h6>Increase Your Score By Applying The Recommendations In These Campaigns</h6>
          <span className='score-count'>{avgScore ? avgScore?.toFixed(2) : '0'}%</span>
        </div>
        <div className="progress">
          <div className="progress-bar positive" role="progressbar" style={{ width: `${Math.round(avgScore)}%` }} aria-valuenow={Math.round(avgScore)} aria-valuemin="0" aria-valuemax="100"></div>
        </div>
      </>}
    </div>
  )
}

export default OptimizationScore
