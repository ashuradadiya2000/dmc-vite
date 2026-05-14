import React, { useEffect, useState } from 'react';
import { calculateSum, formatCash, getPercentage } from '../../../../helper';
import { Spinner } from 'react-bootstrap';

const MetricsData = ({ data, loading }) => {
  const [metricsList, setMetricsList] = useState(null);
  
  useEffect(() => {
    if (data) {
      setMetricsList(data);
    }else{
      setMetricsList(null);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [data]);

  const positionleanth = metricsList?.currentGSCData?.length;
  // Total clicks
  const clickSum = calculateSum(metricsList?.currentGSCData?.map(el => el?.clicks));
  const clickPreSum = calculateSum(metricsList?.prevGSCData?.map(el => el?.clicks));
  const totalClick = getPercentage(clickSum, clickPreSum);

  // Total impressions
  const impressionsSum = calculateSum(metricsList?.currentGSCData?.map(el => el?.impressions));
  const impressionsPreSum = calculateSum(metricsList?.prevGSCData?.map(el => el?.impressions));
  const totalImpressions = getPercentage(impressionsSum, impressionsPreSum);

  // Total ctr
  const ctrPercentage = metricsList?.currentGSCData?.map(item => item?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
  const ctrPrePercentage = metricsList?.prevGSCData?.map(item => item?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
  const totalCtr = getPercentage(ctrPercentage, ctrPrePercentage);
  const ctrSumPercentage = ctrPercentage / positionleanth;
  // const ctrSum = calculateSum(metricsList?.currentGSCData?.map(el => el?.ctr));
  // const ctrPreSum = calculateSum(metricsList?.prevGSCData?.map(el => el?.ctr));

  // Total position
  const positionSum = calculateSum(metricsList?.currentGSCData?.map(el => el?.position));
  const positionPreSum = calculateSum(metricsList?.prevGSCData?.map(el => el?.position));
  const totalPosition = getPercentage(positionSum, positionPreSum);
  const positionSumPercentage = positionSum / positionleanth;
  return (
    <div className='section-block scroll-block' id='metrics'>
      <div className='title-section'>
        <h2>Metrics</h2>
      </div>
      <div className='row g-3 g-sm-4 metrics-list'>
        <div className='col-6 col-md-6 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Url Clicks</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{clickSum ? formatCash(clickSum) : 0}</h2>
              {clickPreSum == 0 ? <span className="rate">0%</span> : <>
                {totalClick ? <span className={`rate ${totalClick > 0 ? 'text-green' : 'text-red'}`}><i className={totalClick > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalClick)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-6 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Impressions</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{impressionsSum ? formatCash(impressionsSum) : 0}</h2>
              {impressionsPreSum == 0 ? <span className="rate">0%</span> : <>
                {totalImpressions ? <span className={`rate ${totalImpressions > 0 ? 'text-green' : 'text-red'}`}><i className={totalImpressions > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalImpressions)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-6 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Average CTR</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{ctrPercentage ? <>{Number(ctrSumPercentage)?.toFixed(1)}%</> : '0%'}</h2>
              {ctrPrePercentage == 0 ? <span className="rate">0%</span> : <>
                {totalCtr ? <span className={`rate ${totalCtr > 0 ? 'text-green' : 'text-red'}`}><i className={totalCtr > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalCtr)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-6 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Average Position</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{positionSumPercentage ? formatCash(positionSumPercentage)?.toFixed(1) : 0}</h2>
              {positionPreSum == 0 ? <span className="rate">0%</span> : <>
                {totalPosition ? <span className={`rate ${totalPosition > 0 ? 'text-green' : 'text-red'}`}><i className={totalPosition > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalPosition)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MetricsData
