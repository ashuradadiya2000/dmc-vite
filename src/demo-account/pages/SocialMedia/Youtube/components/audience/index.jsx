import React from 'react'
import WatchChart from './watch-chart'
import LocationCharts from './location-chart'
import TopContent from './top-content'
import AgeCharts from './age-chart'
import LikesBox from '../content/videos/likesbox'
import InsightsChart from '../content/videos/insights-chart'

const AudienceTab = () => {
  return (
    <>
      <LikesBox />
      <InsightsChart />
      <div className='row g-3 g-lg-4'>
        <div className='col-xxl-8'>
          <div className='row g-3 g-lg-4'>
            <div className='col-lg-6'>
              <TopContent />
            </div>
            <div className='col-lg-6'>
              <WatchChart/>
            </div>
            <LocationCharts />
          </div>
        </div>
        <div className='col-xxl-4'>
          <AgeCharts />
        </div>
      </div>
    </>
  )
}

export default AudienceTab