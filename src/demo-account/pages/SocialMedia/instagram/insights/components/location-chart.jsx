import React, { useEffect, useState } from 'react'
import { OverlayTrigger ,Tooltip } from 'react-bootstrap';
import { formatCash, isArrayValid, processLocationData } from '../../../../../../helper';
import { countryAgeData } from '../data';

const LocationCharts = () => {
  const { getName } = require('country-list');
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  useEffect(() => {
    if (countryAgeData) {
      const countryList = countryAgeData?.country_age_data && Object.entries(countryAgeData?.country_age_data)?.map(([country, value]) => {
        return {
          country,
          value
        };
      });
      const cityList = countryAgeData?.city_data && Object.entries(countryAgeData?.city_data)?.map(([city, value]) => {
        return {
          city,
          value
        };
      });

      ManageLocationList({ country_age_data: countryList, city_data: cityList });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryAgeData]);
  const ManageLocationList = (list) => {
    const cityData = list?.city_data;
    const countryData = list?.country_age_data;

    const cityItem = processLocationData(cityData);
    setLocationChart(cityItem);

    const countryItem = processLocationData(countryData);
    setLocationCountry(countryItem);
  }

  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <div className='row g-3 mb-3'>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Cities</h6>
          </div>
          <div className='card-body p-3'>
            {isArrayValid(locationChart)?.map((item, i) => {
              const colorIndex = i % chartColor?.length;
              const color = chartColor[colorIndex];
              return (
                <div className='chart-list-items' key={i}>
                  <span className='chart-title'>{item?.city}</span>
                  <div className='progress-list'>
                    <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.city + ': ' + formatCash(item?.value)}</Tooltip>}>
                      <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(Math.round(item?.percentage))}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax={item?.percentage}>
                      </div>
                    </OverlayTrigger>
                    <span>{parseFloat(item?.percentage)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Countries</h6>
          </div>
          <div className='card-body p-3'>
            {isArrayValid(locationCountry)?.map((item, i) => {
              const colorIndex = i % chartColor?.length;
              const color = chartColor[colorIndex];
              return (
                <div className='chart-list-items' key={i}>
                  <span className='chart-title'>{getName(item?.country)}</span>
                  <div className='progress-list'>
                    <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{getName(item?.country) + ': ' + formatCash(item?.value)}</Tooltip>}>
                      <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax={item?.percentage}>
                      </div>
                    </OverlayTrigger>
                    <span>{parseFloat(item?.percentage)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocationCharts
