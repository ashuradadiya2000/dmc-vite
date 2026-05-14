import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { GetBudgetRecommendation } from '../../../../../services/google-ads';
import { Spinner } from 'react-bootstrap';

const BudgetRecommendation = ({ selectChartStatus }) => {
  const [campaignChart, setCampaignChart] = useState(null);
  const [loading, setLoading] = useState(false);
  const googleToken = localStorage.getItem('google_token');
  const g_ads_manager_id = localStorage.getItem('g_ads_manager_id');
  const g_ads_customer_id = localStorage.getItem('g_ads_customer_id');

  useEffect(() => {
    if (g_ads_manager_id && g_ads_customer_id) {
      ChartCampaignsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus])

  const ChartCampaignsList = async () => {
    setCampaignChart([]);
    try {
      setLoading(true);
      if (g_ads_manager_id && g_ads_customer_id) {
        let payload = {
          refreshToken: "True",
          mytoken: googleToken,
          customer_id: String(g_ads_customer_id),
          manager_id: String(g_ads_manager_id),
          campaign_id: "11210349243",
        };
        var { data, status } = await GetBudgetRecommendation(payload);
        if (status === 200) {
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
          <span className='score-count'>{avgScore?.toFixed(2) ?? "0"}%</span>
        </div>
        <div className="progress">
          <div className="progress-bar positive" role="progressbar" style={{ width: `${avgScore?.toFixed(2)}%` }} aria-valuenow={avgScore?.toFixed(2)} aria-valuemin="0" aria-valuemax="100"></div>
        </div>
      </>}
    </div>
  )
}

export default BudgetRecommendation
