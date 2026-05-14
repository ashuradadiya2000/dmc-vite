import React from 'react'
import IndexingChartCard from './indexing-chart'
import PerformingTableData from './best-performing-table'
import MetricsChartCard from './metrics-chart'
import ClicksChartCard from './clicks-chart'
import OpportunityTableData from './opportunity-table'
import SlowGrowthTableData from './growth-table'
import GscTableData from './gsc-table'
import ImprovementsTableData from './improvements-table'
import BestPerformingChart from './best-performing-chart'

const OverviewTab = ({ allDataList, loading }) => {
  return (
    <>
      <MetricsChartCard
        allDataList={allDataList}
        loading={loading}
      />
      {/* <ClicksChartCard
        allDataList={allDataList}
        loading={loading}
      /> */}
      <IndexingChartCard
        allDataList={allDataList}
        loading={loading}
      />
      <BestPerformingChart />
      <ImprovementsTableData />
      <OpportunityTableData />
      <SlowGrowthTableData />
      <GscTableData />
      <PerformingTableData />
    </>
  )
}

export default OverviewTab
