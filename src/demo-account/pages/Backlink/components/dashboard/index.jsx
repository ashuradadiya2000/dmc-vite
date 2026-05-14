import React, { useEffect, useState } from 'react'
import ToxicChart from './toxicchart'
import BrokenTableList from './broken-table'
import ReferringChart from './referringchart'
import TopBacklinksTableList from './topbacklinks-table'
import DomainTableList from './domain-table'
import CountryTableList from './country-table'
import { dashboardData } from '../data';
import OverAllChart from './overall-chart';
import TabsChart from './tabs-chart';
import BacklinksCards from './backlinks-cards';

const DashboardPage = ({ setStatus, setCompareItem, compareItem }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dashboardData) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
      const compareData = dashboardData && dashboardData?.time_series_data?.slice(-1)[0];
      setCompareItem(compareData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dashboardData]);

  return (
    <>
      <div className='analytics-card'>
        <div className='row mb-4 g-4'>
          <div className='col-xxl-6'>
            <OverAllChart data={dashboardData?.time_series_data} loading={loading} />
          </div>
          <div className='col-xxl-6'>
            <TabsChart data={dashboardData?.time_series_data} loading={loading} />
          </div>
        </div>
        <BacklinksCards data={dashboardData} compareItem={compareItem} setStatus={setStatus}/>
        <div className='row g-4'>
          <div className='col-lg-6 col-xxl-4'>
            <ToxicChart data={dashboardData?.backlink_spam_score_count} loading={loading} />
          </div>
          <div className='col-lg-6 col-xxl-8'>
            <BrokenTableList data={dashboardData} loading={loading} />
          </div>
          <div className='col-12'>
            <ReferringChart data={dashboardData?.time_series_data} loading={loading} />
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <TopBacklinksTableList data={dashboardData?.dashboard_anchor_result} loading={loading} setStatus={setStatus} />
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <DomainTableList data={dashboardData?.domain_from_rank_range_count} loading={loading} setStatus={setStatus}/>
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <CountryTableList data={dashboardData?.domain_countries} loading={loading} setStatus={setStatus}/>
          </div>
        </div>
      </div>
    </>
  )
}

export default DashboardPage
