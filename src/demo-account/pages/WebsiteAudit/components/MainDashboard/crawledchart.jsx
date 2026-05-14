import React, { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import CustomProgressBar from '../../../../../components/custom-progressbar';

const CrawledChart = ({ data, loading }) => {
  const [summaryData, setSummaryData] = useState(null);
  useEffect(() => {
    if (data) {
      setSummaryData(data)
    }
  }, [data])
  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='crawled-chart'>
          <div className='crawled-progressbar'>
            <div className='progress-items'>
              <div className='progress-title'>Healthy</div>
              <div className="progress" style={{ '--bg-color': '#5bd982' }}>
                <CustomProgressBar progress={summaryData?.healthPR} />
              </div>
              <div className='total-count'>{summaryData?.healthCount ?? 0}</div>
            </div>
            <div className='progress-items'>
              <div className='progress-title'>Broken</div>
              <div className="progress" style={{ '--bg-color': '#ac1e21' }}>
                <CustomProgressBar progress={summaryData?.brokenPR} />
              </div>
              <div className='total-count'>{summaryData?.brokenCount ?? 0}</div>
            </div>
            <div className='progress-items'>
              <div className='progress-title'>Have issues</div>
              <div className="progress" style={{ '--bg-color': '#fd6257' }}>
                <CustomProgressBar progress={summaryData?.issuePr} />
              </div>
              <div className='total-count'>{summaryData?.issueCount ?? 0}</div>
            </div>
            <div className='progress-items'>
              <div className='progress-title'>Redirects</div>
              <div className="progress" style={{ '--bg-color': '#fad148' }}>
                <CustomProgressBar progress={summaryData?.redirectPR} />
              </div>
              <div className='total-count'>{summaryData?.redirectCount ?? 0}</div>
            </div>
            <div className='progress-items'>
              <div className='progress-title'>Blocked</div>
              <div className="progress" style={{ '--bg-color': '#2d023d' }}>
                <CustomProgressBar progress={summaryData?.blockedPR} />
              </div>
              <div className='total-count'>{summaryData?.blockedCount ?? 0}</div>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default CrawledChart
