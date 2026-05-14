import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import CustomProgressBar from '../../../../../components/custom-progressbar';

const LinksChart = ({data}) => {

  const HTTPSPra = data?.https?.httpsCount * 100 / data?.crawledPages?.crawled;
  const HTTPPra = data?.https?.httpCount * 100 / data?.crawledPages?.crawled;
  
  return (
    <div className='links-chart'>
      <ul className='links-items'>
        <li>Links with HTTPS: <strong>{HTTPSPra ? Math.round(HTTPSPra) : 0}%</strong></li>
        <li>Links with HTTP: <strong>{HTTPPra ? Math.round(HTTPPra) : 0}%</strong></li>
      </ul>
      <ProgressBar>
        <CustomProgressBar progress={HTTPSPra} hoverTooltip={true}/>
        <CustomProgressBar progress={HTTPPra} hoverTooltip={true}/>
      </ProgressBar>
    </div>
  )
}

export default LinksChart
