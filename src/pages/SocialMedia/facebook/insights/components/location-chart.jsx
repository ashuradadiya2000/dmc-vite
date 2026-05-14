import React, { useEffect, useState } from 'react'
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { formatCash, isArrayValid, processLocationData } from '../../../../../helper';
import { FbMetaLocation } from '../../../../../services/facebook-meta';

const LocationCharts = ({ fbPageId, fbInsightsToken, locationChart, setLocationChart, selectCustomDate, selectChartStatus, locationCountry, setLocationCountry }) => {
  const { id } = useParams();
  const { getName } = require('country-list');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fbPageId && fbInsightsToken) {
      FbGetLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId]);
  // FbGetLocation Api
  const FbGetLocation = async () => {
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken,
        page_id: fbPageId,
        // date_range:selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate ?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate ?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbMetaLocation(payload);
      if (status === 200) {
        ManageLocationList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };
  const ManageLocationList = (list) => {
    const cityData = list?.city;
    const countryData = list?.country;

    const cityItem = processLocationData(cityData);
    setLocationChart(cityItem);

    const countryItem = processLocationData(countryData);
    setLocationCountry(countryItem);
  }
  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <div className='row g-4 mb-4'>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Cities</h6>
          </div>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            locationChart?.length > 0 ?
              <div className='card-body p-3'>
                {isArrayValid(locationChart)?.map((item, i) => {
                  const colorIndex = i % chartColor?.length;
                  const color = chartColor[colorIndex];
                  return (
                    item?.percentage > 0 && <div className='chart-list-items' key={i}>
                      <span className='chart-title'>{item?.city}</span>
                      <div className='progress-list'>
                        <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{item?.city + ': ' + formatCash(item?.value)}</Tooltip>}>
                          <div className="progress-bar" role="progressbar" style={{ width: `${parseFloat(item?.percentage)}%`, backgroundColor: color, }} aria-valuenow={item?.percentage} aria-valuemin="0" aria-valuemax={item?.percentage}>
                          </div>
                        </OverlayTrigger>
                        <span>{parseFloat(item?.percentage)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              : <div className='page-loading'><h6>No Data Found</h6></div>}
        </div>
      </div>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Countries</h6>
          </div>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            locationCountry?.length > 0 ?
              <div className='card-body p-3'>
                {isArrayValid(locationCountry)?.map((item, i) => {
                  const colorIndex = i % chartColor?.length;
                  const color = chartColor[colorIndex];
                  return (
                    item?.percentage > 0 && <div className='chart-list-items' key={i}>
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
              : <div className='page-loading'><h6>No Data Found</h6></div>}
        </div>
      </div>
    </div>
  )
}

export default LocationCharts
