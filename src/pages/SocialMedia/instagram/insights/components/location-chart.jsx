import React, { useEffect} from 'react'
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { formatCash, isArrayValid, processLocationData } from '../../../../../helper';
import { InstaLocation } from '../../../../../services/instagram';

const LocationCharts = ({ instaPageId, locationChart, setLocationChart, locationCountry, setLocationCountry, setAgeChartData, loadingData, setLoading, setPdfData }) => {
  const { id } = useParams();
  const { getName } = require('country-list');

  useEffect(() => {
    if (instaPageId) {
      InstaLocationList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instaPageId]);
  // FbGetLocation Api
  const InstaLocationList = async () => {
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        account_id: instaPageId,
      }
      var { data, status } = await InstaLocation(payload);
      if (status === 200) {
        setAgeChartData(data?.data?.gender_age_data);
        const countryList = data?.data?.country_age_data && Object.entries(data?.data?.country_age_data)?.map(([country, value]) => {
          return {
            country,
            value
          };
        });
        const cityList = data?.data?.city_data && Object.entries(data?.data?.city_data)?.map(([city, value]) => {
          return {
            city,
            value
          };
        });

        ManageLocationList({ country_age_data: countryList, city_data: cityList });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  }
  const ManageLocationList = (list) => {
    const cityData = list?.city_data;
    const countryData = list?.country_age_data;

    const cityItem = processLocationData(cityData);
    setLocationChart(cityItem);
    if (cityItem?.length > 0) {
      setPdfData((prevData) => ({
        ...prevData,
        citiesChat: [...cityItem],
      }));
    }

    const countryItem = processLocationData(countryData);
    setLocationCountry(countryItem);
    if (countryItem?.length > 0) {
      setPdfData((prevData) => ({
        ...prevData,
        countryChat: [...countryItem],
      }));
    }
  }

  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <div className='row g-3 mb-3'>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Cities</h6>
          </div>
          {loadingData ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            locationChart?.length > 0 ?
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
              : <div className='page-loading'><h6>No Data Found</h6></div>}
        </div>
      </div>
      <div className='col-md-6'>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'>
            <h6 className='mb-0'>Top Countries</h6>
          </div>
          {loadingData ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            locationCountry?.length > 0 ?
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
              : <div className='page-loading'><h6>No Data Found</h6></div>}
        </div>
      </div>
    </div>
  )
}

export default LocationCharts
