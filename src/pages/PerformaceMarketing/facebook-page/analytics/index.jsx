import React, { useEffect, useState } from 'react';
import CampaignsTable from './components/campaigns-table';
import { FbMetaCampaigns, FbMetaGraphInsights } from '../../../../services/facebook-meta';
import moment from 'moment';
import CampaignsChartData from './components/campaigns-chart';
import { useParams } from 'react-router-dom';
import OverViewData from './components/overview-chart';
import PlatFormChartData from './components/platform-chart';
import EngagementTable from './components/engagement-table';

const FacebookMetaTab = ({ dateList, selectChartStatus, accountId, campaignsData, setCampaignsData }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const meta_accountid = localStorage.getItem('meta_accountid');
  const [campaignsGraph, setCampaignsGraph] = useState([]);
  const [loadingGraph, setLoadingGraph] = useState(false);
  const [topAdsList, setTopAdsList] = useState([]);

  useEffect(() => {
    if (meta_accountid) {
      FbGetCampaigns();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, accountId])

  const FbGetCampaigns = async () => {
    setTopAdsList([]);
    try {
      setLoading(true);
      const payload = {
        account_id: accountId,
        project_id: atob(id),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbMetaCampaigns(payload);
      if (status === 200) {
        // toast.success(data?.message);
        setCampaignsData(data?.data);
        setTopAdsList(data?.top_ads);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
      
    }
  };

  useEffect(() => {
    if (meta_accountid) {
      FbGetGraphInsights();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, accountId])

  const FbGetGraphInsights = async () => {
    setCampaignsGraph([]);
    try {
      setLoadingGraph(true);
      const payload = {
        account_id: accountId,
        project_id: atob(id),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(dateList?.start).format('YYYY-MM-DD') + ' ' + moment(dateList?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbMetaGraphInsights(payload);
      if (status === 200) {
        setCampaignsGraph(data?.data);
      }
      setLoadingGraph(false);
    } catch (error) {
      setLoadingGraph(false);
       
      
    }
  };
  return (
    <>
      <OverViewData
        accountId={accountId}
        campaignsGraph={campaignsGraph}
        loadingGraph={loadingGraph}
        dateList={dateList}
        selectChartStatus={selectChartStatus}
      />
      <div className='row g-3 mb-3'>
        <div className='col-xl-6'>
          <div className='mb-0 card platForm-card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>Platform Demographics</h6>
            </div>
            <div className='card-body p-3'>
              <PlatFormChartData
                campaignsGraph={campaignsGraph}
                loadingGraph={loadingGraph}
              />
            </div>
          </div>
        </div>
        <div className='col-xl-6'>
          <div className='mb-0 card platForm-card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>CAMPAIGN OVERVIEW</h6>
            </div>
            <div className='card-body p-3'>
              <CampaignsChartData
                accountId={accountId}
              />
            </div>
          </div>
        </div>
      </div>
      <div className='scroll-block mb-4'>
        <EngagementTable
          data={topAdsList}
          loading={loading}
        />
      </div>
      <div className='scroll-block' id='summary'>
        <CampaignsTable
          data={campaignsData}
          loading={loading}
        />
      </div>
    </>
  )
}

export default FacebookMetaTab
