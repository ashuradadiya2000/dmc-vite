import { useEffect, useState } from 'react'
import WatchChart from './watch-chart'
import LocationCharts from './location-chart'
import TopContent from './top-content'
import AgeCharts from './age-chart'
import { YoutubeMetricsData } from '../../../../../services/youtube'
import { useParams } from 'react-router-dom'
import moment from 'moment'
import LikesBox from '../content/videos/likesbox'
import InsightsChart from '../content/videos/insights-chart'

const AudienceTab = ({ acccountConnect, selectCustomDate, setShowReConnect, setExpireToken }) => {
  const { id } = useParams();
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [likesData, setLikesData] = useState('');
  useEffect(() => {
    if (acccountConnect) {
      GetYoutubeMetrics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, acccountConnect]);
  const GetYoutubeMetrics = async () => {
    try {
      setLoadingInsights(true);
      var { data, status } = await YoutubeMetricsData(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), '');
      if (status === 200) {
        setLikesData(data?.data);
      }
      setLoadingInsights(false);
    } catch (error) {
      setLoadingInsights(false);
      setLikesData('');
      if (error?.response?.status == 422) {
        setShowReConnect(true);
        setExpireToken(error?.response?.data);
      }
    }
  }
  return (
    <>
      <LikesBox data={likesData} loadingInsights={loadingInsights} />
      <InsightsChart data={likesData?.graph} loadingInsights={loadingInsights} />
      <div className='row g-3 g-lg-4'>
        <div className='col-xxl-8'>
          <div className='row g-3 g-lg-4'>
            <div className='col-lg-6'>
              <TopContent acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} />
            </div>
            <div className='col-lg-6'>
              <WatchChart acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} />
            </div>
            <LocationCharts acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} />
          </div>
        </div>
        <div className='col-xxl-4'>
          <AgeCharts acccountConnect={acccountConnect} selectCustomDate={selectCustomDate} />
        </div>
      </div>
    </>
  )
}

export default AudienceTab