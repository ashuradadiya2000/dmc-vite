import React, { useEffect, useState } from 'react'
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { formatCash, isArrayValid, processLocationData } from '../../../../../helper';
import ExportTableData from '../../../../../components/common-table';
import { YoutubeLocation } from '../../../../../services/youtube';
import moment from 'moment';

const LocationCharts = ({ acccountConnect, selectCustomDate }) => {
  const { id } = useParams();
  const { getName } = require('country-list');
  const [loading, setLoading] = useState(false);
  const [locationChart, setLocationChart] = useState([]);
  const [locationCountry, setLocationCountry] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [showExportCountry, setShowExportCountry] = useState(false);

  useEffect(() => {
    if (acccountConnect) {
      YoutubeLocationList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acccountConnect, selectCustomDate]);

  // FbGetLocation Api
  const YoutubeLocationList = async () => {
    try {
      setLoading(true);
      var { data, status } = await YoutubeLocation(atob(id), moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'));
      if (status === 200) {
        ManageLocationList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  }

  const ManageLocationList = (list) => {
    const cityData = list?.city;
    const countryData = list?.country;

    const cityItem = processLocationData(cityData, 'youtube');
    setLocationChart(cityItem);

    const countryItem = processLocationData(countryData, 'youtube');
    setLocationCountry(countryItem);
  }

  const chartColor = ['#003f5c', '#2f4b7c', '#665191', '#a05195', '#d45087', '#f95d6a', '#ff7c43', '#ffa600', '#00876c', '#6bac77', '#b5cf8a', '#fff1a9', '#f6ba74', '#ea8056', '#d43d51']

  return (
    <>
      <div className='col-lg-6'>
        <div className='card location-chart-block'>
          <div className='title-text title-tab-block'>
            <h6 className='mb-0'>Top Cities</h6>
            {locationChart?.length > 0 && <ExportTableData
              csvdata={locationChart}
              showExport={showExport}
              setShowExport={setShowExport}
              page_name="cities_youtube"
            />}
          </div>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
            locationChart?.length > 0 ?
              <div className='card-body p-3 youtube-location'>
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
      <div className='col-lg-6'>
        <div className='card location-chart-block'>
          <div className='title-text title-tab-block'>
            <h6 className='mb-0'>Top Countries</h6>
            {locationCountry?.length > 0 && <ExportTableData
              csvdata={locationCountry}
              showExport={showExportCountry}
              setShowExport={setShowExportCountry}
              page_name="countries_youtube"
            />}
          </div>
          {loading ?
            <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
            locationCountry?.length > 0 ?
              <div className='card-body p-3 youtube-location'>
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
    </>
  )
}

export default LocationCharts
