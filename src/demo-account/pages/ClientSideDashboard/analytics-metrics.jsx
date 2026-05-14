import React, { useEffect, useState } from 'react';
import { formatCash, getPercentage } from '../../../helper';
import SearchSelect from '../../../components/select';
import analyticsData from '../ClientSideDashboard/json/Analytics-Metrics.json';


const AnalyticsMetrics = () => {
  const [metricsList, setMetricsList] = useState({
    currentMetrics: analyticsData.currentMetrics, 
    previousMetrics: analyticsData.previousMetrics,
  });

  const [conversionsList, setConversionsList] = useState({
    currentConversions: analyticsData.conversions.currentConversions, 
    preConversions: analyticsData.conversions.preConversions, 
  });

  const [conversionDimension, setConversionDimension] = useState([]);
  const [selectDimension, setSelectDimension] = useState({});

  useEffect(() => {
    const currentOptions = conversionsList.currentConversions.map(conversion => ({
      dimensionValue: conversion.dimensionValue,
      conversions: conversion.conversions,
    }));

    setConversionDimension(currentOptions);
    setSelectDimension(currentOptions[0]); 
  }, [conversionsList]);

  const calculateConversions = () => {
    const currentConversionValue = conversionsList.currentConversions.find(
      item => item.dimensionValue === selectDimension.dimensionValue
    )?.conversions;

    const previousConversionValue = conversionsList.preConversions.find(
      item => item.dimensionValue === selectDimension.dimensionValue
    )?.conversions;

    return {
      current: currentConversionValue || 0,
      previous: previousConversionValue || 0
    };
  };

  const { current, previous } = calculateConversions();

  const CardItem = ({ title, current, previous, className }) => {
    const progressValue = getPercentage(current, previous);
    const progressCount = Math.abs(progressValue);
    const displayValue = current ? formatCash(current) : '0'; // Format the current value

    return (
      <div className={`col-sm-6 col-md-6 col-xl-3`}>
        <div className={`card-items ${className ? className : ''}`}>
          <div className='card-title'>
            <h5>{title}</h5>
          </div>
          <div className='card-content'>
            <div className='left-content'>
              <h3>{displayValue}</h3> 
            </div>
            {previous > 0 && (
              <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
                <span>{previous === 0 ? '0' : progressValue.toFixed(1)}%</span>
                <div className="progress">
                  <div className="progress-bar custom-tooltip" role="progressbar"
                    style={{ width: `${progressCount}%` }}
                    aria-valuenow={progressCount}
                    aria-valuemin="0"
                    aria-valuemax="100">
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className='card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>Analytics Metrics</h6>
        </div>
        <div className='card-body p-3'>
          <div className='row align-items-center g-3'>
            <div className='analytics-metrics-items backlinks-card-items'>
              <div className='row g-3'>
                <CardItem
                  title="Total Revenue"
                  current={metricsList.currentMetrics.totalRevenue}
                  previous={metricsList.previousMetrics.totalRevenue}
                />
                <CardItem
                  title="Total Users"
                  current={metricsList.currentMetrics.totalUsers}
                  previous={metricsList.previousMetrics.totalUsers}
                />
                <CardItem
                  title="Sessions"
                  current={metricsList.currentMetrics.sessions}
                  previous={metricsList.previousMetrics.sessions}
                />
                <CardItem
                  title="Bounce Rate"
                  current={metricsList.currentMetrics.bounceRate}
                  previous={metricsList.previousMetrics.bounceRate}
                  className="percentage-card"
                />
                <CardItem
                  title="Avg Session Duration"
                  current={metricsList.currentMetrics.averageSessionDuration}
                  previous={metricsList.previousMetrics.averageSessionDuration}
                />
                <CardItem
                  title="Engaged Sessions"
                  current={metricsList.currentMetrics.engagedSessions}
                  previous={metricsList.previousMetrics.engagedSessions}
                />
                <CardItem
                  title="Event Count"
                  current={metricsList.currentMetrics.eventCount}
                  previous={metricsList.previousMetrics.eventCount}
                />
                <CardItem
                  title={
                    <SearchSelect
                      options={conversionDimension}
                      getOptionLabel={(opt) => opt.dimensionValue}
                      getOptionValue={(opt) => opt.dimensionValue}
                      value={selectDimension}
                      onChange={(value) => setSelectDimension(value)}
                      placeholder="Select conversion..."
                      isSearchable={true}
                      className="select-group-dropdown"
                      formatOptionLabel={(option) => (
                        <div className="project-item">
                          <span>{option.dimensionValue}</span>
                        </div>
                      )}
                    />
                  }
                  current={current}
                  previous={previous}
                  className="event-card"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsMetrics;

