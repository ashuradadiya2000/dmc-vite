import React, { useEffect, useState } from 'react'
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { formatCash, isArrayValid, processLocationData } from '../../../../helper';

const LocationCards = ({ data, currentItem, loading, linkdinPage }) => {
  const { getName } = require('country-list');
  const [dataList, setDataList] = useState({ cityItem: [], countryItem: [] });

  useEffect(() => {
    if (data) {
      if (data?.country_age_data || data?.city_data || data?.city?.length > 0 || data?.country?.length > 0 || data?.country_data?.length > 0 || data?.region_data
        ?.length > 0) {
        const countryList = data?.country_age_data && Object.entries(data?.country_age_data)?.map(([country, value]) => {
          return {
            country,
            value
          };
        });
        let cityList = data?.city_data && Object.entries(data?.city_data)?.map(([city, value]) => {
          return {
            city,
            value
          };
        });
        const cityItem = processLocationData(cityList ? cityList : data?.city || data?.region_data);
        const countryItem = processLocationData(countryList ? countryList : data?.country || data?.country_data);
        setDataList({ cityItem, countryItem });
      }
    }
  }, [data]);

  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  const LocationProgressList = ({ items, labelKey, tooltipLabel }) => (
    <div className='card-body p-3'>
      {isArrayValid(items)?.map((item, i) => {
        const color = chartColor[i % chartColor.length];
        const name = tooltipLabel(item[labelKey]) || item?.name;
        return (
          <div className='chart-list-items' key={i}>
            <span className='chart-title'>{name}</span>
            <div className='progress-list'>
              {item?.percentage > 0 && <OverlayTrigger overlay={<Tooltip className="url-tooltip custom-tooltip">{`${name}: ${formatCash(item.value)}`}</Tooltip>}>
                <div className="progress-bar" style={{ width: `${parseFloat(item?.percentage)}%`, backgroundColor: color }} />
              </OverlayTrigger>
              }
              <span>{parseFloat(item.percentage)}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className='row g-4'>
      {currentItem?.tabs?.find(el => el?.value === 'top_cities') && <div className={currentItem?.tabs?.length > 1 ? 'col-md-6' : 'col-12'}>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'><h6 className='mb-0'>Top Cities</h6></div>
          {loading
            ? <div className='page-loading'><Spinner animation="border" variant="secondary" /></div>
            : dataList?.cityItem?.length > 0
              ? <LocationProgressList items={dataList?.cityItem} labelKey={"city" || "name"} tooltipLabel={(name) => name} />
              : <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
      }

      {currentItem?.tabs?.find(el => el?.value === 'top_countries') && <div className={currentItem?.tabs?.length > 1 ? 'col-md-6' : 'col-12'}>
        <div className='analytics-card card location-chart-block'>
          <div className='title-text'><h6 className='mb-0'>Top Countries</h6></div>
          {loading
            ? <div className='page-loading'><Spinner animation="border" variant="secondary" /></div>
            : dataList?.countryItem?.length > 0
              ? <LocationProgressList items={dataList?.countryItem} labelKey={"country" || "name"} tooltipLabel={linkdinPage ? (name) => name : getName} />
              : <div className='page-loading'><h6>No Data Found</h6></div>
          }
        </div>
      </div>
      }
    </div>

  )
}

export default LocationCards
