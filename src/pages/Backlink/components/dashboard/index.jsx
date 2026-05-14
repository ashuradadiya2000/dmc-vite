import React, { useEffect, useState } from 'react'
import TabsChart from './tabs-chart'
import BacklinksCards from './backlinks-cards'
import ToxicChart from './toxicchart'
import BrokenTableList from './broken-table'
import ReferringChart from './referringchart'
import TopBacklinksTableList from './topbacklinks-table'
import DomainTableList from './domain-table'
import CountryTableList from './country-table'
import OverAllChart from './overall-chart'
import { GetBacklinkDashboardList } from '../../../../services/backlink'
import { toast } from 'react-toastify'
import { useParams } from 'react-router-dom'

const DashboardPage = ({ setStatus, setCompareItem, compareItem, backlinkStatus }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [dashboardList, setDashboardList] = useState("");

  useEffect(() => {
    if (id && backlinkStatus == 1) {
      fetchDashboardList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, backlinkStatus == 1]);

  const fetchDashboardList = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetBacklinkDashboardList(atob(id));
      if (status === 200) {
        setDashboardList(data?.data);
        const compareData = data?.data && data?.data?.time_series_data?.slice(-1)[0];
        setCompareItem(compareData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };
  return (
    <>
      <div className='analytics-card'>
        <BacklinksCards data={dashboardList} compareItem={compareItem} setStatus={setStatus} />
        <div className='row mb-4 g-4'>
          <div className='col-xxl-6'>
            <OverAllChart data={dashboardList?.time_series_data} loading={loading} />
          </div>
          <div className='col-xxl-6'>
            <TabsChart data={dashboardList?.time_series_data} loading={loading} />
          </div>
        </div>
        <div className='row g-4'>
          <div className='col-lg-6 col-xxl-4'>
            <ToxicChart data={dashboardList?.backlink_spam_score_count} loading={loading} />
          </div>
          <div className='col-lg-6 col-xxl-8'>
            <BrokenTableList data={dashboardList} loading={loading} />
          </div>
          <div className='col-12'>
            <ReferringChart data={dashboardList?.time_series_data} loading={loading} />
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <TopBacklinksTableList data={dashboardList?.dashboard_anchor_result} loading={loading} setStatus={setStatus} />
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <DomainTableList data={dashboardList?.domain_from_rank_range_count} loading={loading} setStatus={setStatus} />
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <CountryTableList data={dashboardList?.domain_countries} loading={loading} setStatus={setStatus} />
          </div>
        </div>
      </div>
    </>
  )
}

export default DashboardPage
