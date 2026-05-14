import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import CustomProgressBar from '../../../../components/custom-progressbar';
import { formatPercentage } from '../../../../helper';

const LinksChart = ({ data, handleSeoFilter, handleCollapse }) => {

  const HTTPSPra = data?.https?.httpsCount * 100 / data?.crawledPages?.crawled;
  const HTTPPra = data?.https?.httpCount * 100 / data?.crawledPages?.crawled;

  return (
    <div className='links-chart'>
      <ul className='links-items'>
        <li>Links with HTTPS: <strong>{HTTPSPra ? formatPercentage(HTTPSPra) : 0}%</strong></li>
        <li>Links with HTTP: <strong>{HTTPPra ? formatPercentage(HTTPPra) : 0}%</strong></li>
      </ul>
      <ProgressBar>
        <CustomProgressBar progress={HTTPSPra} hoverTooltip={true} />
        <CustomProgressBar progress={HTTPPra} hoverTooltip={true} />
      </ProgressBar>
      {/* <div className='text-center mt-2'><a href='#javascript' className='btn btn-gray btn-sm' onClick={() => { handleSeoFilter("all_issues"); handleCollapse("javascript") }}>View Details</a></div> */}
    </div>
  )
}

export default LinksChart
