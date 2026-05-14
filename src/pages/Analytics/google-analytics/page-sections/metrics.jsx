import React, { useEffect, useState } from 'react';
import { convertSecondsToMinutes, formatCash, formatTime, getPercentage } from '../../../../helper';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../../components/select';
import getSymbolFromCurrency from 'currency-symbol-map';

const MetricsData = ({ metricsList, loading, conversionsList }) => {
  const [percentageConversion, setPercentageConversion] = useState([]);

  // Total users
  const currentUsers = metricsList?.currentMetrics?.totalUsers;
  const previousUsers = metricsList?.previousMetrics?.totalUsers;
  const totalUser = getPercentage(currentUsers, previousUsers);

  // Total sessions
  const currentSessions = metricsList?.currentMetrics?.sessions;
  const previousSessions = metricsList?.previousMetrics?.sessions;
  const totalSessions = getPercentage(currentSessions, previousSessions);

  // Total bounceRate
  const currentRate = metricsList?.currentMetrics?.bounceRate;
  const previousRate = metricsList?.previousMetrics?.bounceRate;
  const totalRate = getPercentage(currentRate, previousRate);

  // Total engagedSessions
  const currentEngaged = metricsList?.currentMetrics?.engagedSessions;
  const previousEngaged = metricsList?.previousMetrics?.engagedSessions;
  const totalEngaged = getPercentage(currentEngaged, previousEngaged);

  // Total averageSessionDuration
  const currentDuration = metricsList?.currentMetrics?.averageSessionDuration;
  const previousDuration = metricsList?.previousMetrics?.averageSessionDuration;
  const totalDuration = getPercentage(currentDuration, previousDuration);

  // Total eventCount
  const currentEvent = metricsList?.currentMetrics?.eventCount;
  const previousEvent = metricsList?.previousMetrics?.eventCount;
  const totalCount = getPercentage(currentEvent, previousEvent);

  // Total totalRevenue
  const currentRevenue = metricsList?.currentMetrics?.totalRevenue;
  const previousRevenue = metricsList?.previousMetrics?.totalRevenue;
  const totalRevenue = getPercentage(currentRevenue, previousRevenue);

  const [conversionDimension, setConversionDimension] = useState([]);
  const [selectDimension, setSelectDimension] = useState("");

  const dimensionValueSum = conversionsList && conversionsList?.currentConversions?.reduce((accumulator, entry) => {
    if (entry && entry?.conversionItem) {
      if (Array.isArray(entry?.conversionItem)) {
        entry?.conversionItem?.forEach(item => {
          if (item && item?.dimensionValue && item?.conversions) {
            const dimensionValue = item?.dimensionValue;
            const conversions = parseInt(item?.conversions);
            accumulator[dimensionValue] = (accumulator[dimensionValue] || 0) + conversions;
          }
        });
      }
    }
    return accumulator;
  }, {});

  const preDimensionValueSum = conversionsList?.preConversions?.reduce((accumulator, entry) => {
    if (entry && entry?.conversionItem) {
      if (Array.isArray(entry?.conversionItem)) {
        entry?.conversionItem?.forEach(item => {
          if (item && item?.dimensionValue && item?.conversions) {
            const dimensionValue = item?.dimensionValue;
            const conversions = parseInt(item?.conversions);
            accumulator[dimensionValue] = (accumulator[dimensionValue] || 0) + conversions;
          }
        });
      }
    }
    return accumulator;
  }, {});

  const conversionsArray = dimensionValueSum && Object.entries(dimensionValueSum)?.map(([dimensionValue, conversions]) => ({
    dimensionValue,
    conversions: conversions.toString()
  }));

  useEffect(() => {
    if (conversionsArray && conversionsArray?.length > 0) {
      let totalConversions = 0;
      for (const item of conversionsArray) {
        if (item?.conversions) {
          totalConversions += parseInt(item?.conversions);
        }
      }
      const customArray = { dimensionValue: 'All Conversions', conversions: String(totalConversions) }
      setSelectDimension(customArray);
      const conversionsOption = [customArray, ...conversionsArray];
      setConversionDimension(conversionsOption);
    }
    if (dimensionValueSum && preDimensionValueSum) {
      const keys = Array.from(new Set([...Object.keys(dimensionValueSum), ...Object.keys(preDimensionValueSum)]));
      const combinedData = keys?.map(key => ({
        dimensionvalue: key,
        curr_conversions: dimensionValueSum[key] || 0,
        pre_conversions: preDimensionValueSum[key] || 0
      }));
      const totalCurrConversions = combinedData?.reduce((acc, curr) => acc + curr?.curr_conversions, 0);
      const totalPreConversions = combinedData?.reduce((acc, curr) => acc + curr?.pre_conversions, 0);
      const allConversions = { dimensionvalue: 'All Conversions', curr_conversions: totalCurrConversions, pre_conversions: totalPreConversions }
      const conversionsOption = [allConversions, ...combinedData];
      setPercentageConversion(conversionsOption);
    }else{
      setConversionDimension([]);
      setSelectDimension('');
    }
  }, [conversionsList])

  const filteredPercentage = percentageConversion?.filter(item => item?.dimensionvalue === selectDimension?.dimensionValue);
  const currentConversions = filteredPercentage?.map(item => item?.curr_conversions);
  const previousConversions = filteredPercentage?.map(item => item?.pre_conversions);
  const totalConversions = getPercentage(currentConversions, previousConversions);

  return (
    <div className='section-block'>
      <div className='title-section'>
        <h2>Metrics</h2>
      </div>
      <div className='row g-3 g-sm-4 metrics-list'>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Total users</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{metricsList?.currentMetrics?.totalUsers ? formatCash(metricsList?.currentMetrics?.totalUsers) : 0}</h2>
              {metricsList?.previousMetrics?.totalUsers == 0 ? <span className="rate">0%</span> : <>
                {totalUser ? <span className={`rate ${totalUser > 0 ? 'text-green' : 'text-red'}`}><i className={totalUser > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalUser.toFixed(1))}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Sessions</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{metricsList?.currentMetrics?.sessions ? formatCash(metricsList?.currentMetrics?.sessions) : 0}</h2>
              {metricsList?.previousMetrics?.sessions == 0 ? <span className="rate">0%</span> : <>
                {totalSessions ? <span className={`rate ${totalSessions > 0 ? 'text-green' : 'text-red'}`}><i className={totalSessions > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalSessions)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Bounce rate</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{metricsList?.currentMetrics?.bounceRate ? Number(metricsList?.currentMetrics?.bounceRate * 100)?.toFixed(2) : 0}</h2>
              {metricsList?.previousMetrics?.bounceRate == 0 ? <span className="rate">0%</span> : <>
                {totalRate ? <span className={`rate ${totalRate > 0 ? 'text-green' : 'text-red'}`}><i className={totalRate > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalRate)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Engaged sessions</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{metricsList?.currentMetrics?.engagedSessions ? formatCash(metricsList?.currentMetrics?.engagedSessions) : 0}</h2>
              {metricsList?.previousMetrics?.engagedSessions == 0 ? <span className="rate">0%</span> : <>
                {totalEngaged ? <span className={`rate ${totalEngaged > 0 ? 'text-green' : 'text-red'}`}><i className={totalEngaged > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalEngaged)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Average session duration</span>
            {/* <h2>{metricsList?.currentMetrics?.averageSessionDuration ? Number(metricsList?.currentMetrics?.averageSessionDuration)?.toFixed(2) : 0}</h2> */}
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{metricsList?.currentMetrics?.averageSessionDuration ? convertSecondsToMinutes(metricsList?.currentMetrics?.averageSessionDuration) : ''}</h2>
              {metricsList?.previousMetrics?.averageSessionDuration == 0 ? <span className="rate">0%</span> : <>
                {totalDuration ? <span className={`rate ${totalDuration > 0 ? 'text-green' : 'text-red'}`}><i className={totalDuration > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalDuration)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title conversions-dropdown'>Conv. by
              {loading ? "" : <>
                <div className='metrics-conversion-list'>
                  <SearchSelect
                    options={conversionDimension ?? ''}
                    getOptionLabel={(opt) => opt.dimensionValue}
                    getOptionValue={(opt) => opt.dimensionValue}
                    value={selectDimension ?? ''}
                    placeholder="conversion..."
                    onChange={(obj) => {
                      setSelectDimension(obj);
                    }}
                    formatOptionLabel={conversionDimension => (
                      <div className="project-item">
                        <span>{conversionDimension?.dimensionValue?.replaceAll('_', ' ')}</span>
                      </div>
                    )}
                    maxMenuHeight={190}
                  />
                </div></>}</span>

            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{selectDimension ? selectDimension?.conversions : 0}</h2>
              {selectDimension?.conversions ?
                metricsList?.previousMetrics?.conversions == 0 ? <span className="rate">0%</span> : <>
                  {previousConversions == 0 ? <span className="rate">0%</span> : <>
                    {totalConversions ? <span className={`rate ${totalConversions > 0 ? 'text-green' : 'text-red'}`}><i className={totalConversions > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalConversions)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
                  </>}
                </> : ''}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Event count</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{currentEvent ? formatCash(currentEvent) : 0}</h2>
              {metricsList?.previousMetrics?.eventCount == 0 ? <span className="rate">0%</span> : <>
                {totalCount ? <span className={`rate ${totalCount > 0 ? 'text-green' : 'text-red'}`}><i className={totalCount > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalCount)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
        <div className='col-6 col-md-4 col-xxl-3'>
          <div className='card metrics-card'>
            <span className='sub-title'>Total revenue</span>
            {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
              <h2>{getSymbolFromCurrency(metricsList?.currencyCode)}{metricsList?.currentMetrics?.totalRevenue ? formatCash(Number(metricsList?.currentMetrics?.totalRevenue || 0).toFixed(1)) : 0}</h2>
              
              {metricsList?.previousMetrics?.totalRevenue == 0 ? <span className="rate">0%</span> : <>
                {totalRevenue ? <span className={`rate ${totalRevenue > 0 ? 'text-green' : 'text-red'}`}><i className={totalRevenue > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line'}></i> {Math.abs(totalRevenue)?.toFixed(1)}%</span> : <span className="rate">0%</span>}
              </>}
            </>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MetricsData

