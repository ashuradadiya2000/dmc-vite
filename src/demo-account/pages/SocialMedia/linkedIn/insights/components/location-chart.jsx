import React, { useEffect, useState } from 'react'
import { OverlayTrigger,Tooltip } from 'react-bootstrap';
import { formatCash, isArrayValid, processLocationData } from '../../../../../../helper';
import { pageInsights } from '../data';

const LocationCharts = () => {
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  useEffect(() => {
    if (pageInsights) {
      ManageLocationList({ country_data: pageInsights?.country_data, region_data: pageInsights?.region_data });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const ManageLocationList = (list) => {
    const cityData = list?.region_data;
    const countryData = list?.country_data;

    const cityItem = processLocationData(cityData);
    setLocationChart(cityItem);

    const countryItem = processLocationData(countryData);
    setLocationCountry(countryItem);
  }

  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <>
      <div className='analytics-card card insights-location-chart-block mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>audience location</h6>
          <ul className="nav nav-tabs nav-tabs-custom-1" id="myTab" role="tablist">
            <li className="nav-item" role="presentation">
              <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Countries</button>
            </li>
            <li className="nav-item" role="presentation">
              <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Cities</button>
            </li>
          </ul>
        </div>
        <div className="tab-content" id="myTabContent">
          <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabIndex="0">
            <div className='card-body p-3'>
              {isArrayValid(locationCountry)?.map((item, i) => {
                const colorIndex = i % chartColor?.length;
                const color = chartColor[colorIndex];
                return (
                  <div className='chart-list-items' key={i}>
                    <span className='chart-title'>{item?.name}</span>
                    <div className='progress-list'>
                      <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.name + ': ' + formatCash(item?.value)}</Tooltip>}>
                        <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax={item?.percentag}>
                        </div>
                      </OverlayTrigger>
                      <span>{parseFloat(item?.percentage)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabIndex="0">
            <div className='card-body p-3'>
              {isArrayValid(locationChart)?.map((item, i) => {
                const colorIndex = i % chartColor?.length;
                const color = chartColor[colorIndex];
                return (
                  <div className='chart-list-items' key={i}>
                    <span className='chart-title'>{item?.name}</span>
                    <div className='progress-list'>
                      <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.name + ': ' + formatCash(item?.value)}</Tooltip>}>
                        <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax={item?.percentag}>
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
    </>
  )
}

export default LocationCharts
