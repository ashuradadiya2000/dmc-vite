import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import Chart from 'react-google-charts';
import { isArrayValid } from '../../../../../../helper';

const CounterMapChart = ({ countriesList, countriesLoading }) => {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    if (countriesList?.length > 0) {
      const arr = isArrayValid(countriesList)?.map((el) => {
        return [(el?.country), parseInt(el?.activeUsers)];
      });
      const newArray = [["Country", "Active Users"]];
      if (arr && arr?.length > 0) {
        newArray.push(...arr);
      }
      setSeries(newArray);
    }
  }, [countriesList]);

  const options = {
    
    datalessRegionColor: "#f5f5f5",
    defaultColor: "#8098F9",
    displayMode: "regions",
    enableRegionInteractivity: true,
    resolution: "countries",
    // legend: "none",
  };

  return (
    <>
      <div className='card metrics-card country-loading'>
        {countriesLoading ? (
          <div className='page-loading'>
            <Spinner animation="border" variant="secondary"/>
          </div>
        ) : series?.length > 0 ?
          <Chart
            chartType="GeoChart"
            width="100%"
            data={series}
            options={options}
          /> : <div className='page-loading'>No Data Found</div>}
      </div>
    </>
  )
}

export default CounterMapChart
