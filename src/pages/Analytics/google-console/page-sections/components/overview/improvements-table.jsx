import React, { useState } from 'react';
import { ProgressBar } from 'react-bootstrap';
import ToolTipCustom from '../../../../../../components/tooltip';
import { BrandedList } from '../../../common-data';

const ImprovementsTableData = ({ data, loading }) => {
  const ProgressBarCard = ({ label, valid, invalid }) => {
    const total = valid + invalid;
    const validWidth = (valid / total) * 100;
    const invalidWidth = (invalid / total) * 100;

    return (
      <div className="progress-container">
        <span className="label">{label}</span>
        <ProgressBar>
          <ProgressBar style={{ '--bg-color': "#3022AC" }} now={validWidth} key={1} />
          <ProgressBar style={{ '--bg-color': "#FFCC25" }} now={invalidWidth} key={2} />
        </ProgressBar>
      </div>
    );
  };
  const [selectValue, setSelectValue] = useState('branded');
  const dataListdata = [
    { label: "Breadcrumbs", valid: 100, invalid: 80 },
    { label: "FAQ", valid: 120, invalid: 100 },
    { label: "Review Snippet", valid: 140, invalid: 50 },
    { label: "Sitelink Checkbox", valid: 60, invalid: 90 }
  ];
  return (
    <div className='section-block'>
      <div className='card metrics-card p-4 pt-3 improvements-block'>
        <div className='table-title-wrapper'>
          <h5>Improvements in Website <ToolTipCustom values="Improvements in Website" icons={<><i className="ri-information-line"></i></>} /></h5>
          <BrandedList
            value={selectValue ?? ''}
            onChange={(obj) => {
              setSelectValue(obj);
            }}
          />
        </div>
        <div className='apexcharts-legend justify-content-end'>
          <div className='apexcharts-legend-series'>
            <span className='apexcharts-legend-marker' style={{ '--color': "#3022ac" }}></span>
            <span className='apexcharts-legend-text'>Valid</span>
          </div>
          <div className='apexcharts-legend-series'>
            <span className='apexcharts-legend-marker' style={{ '--color': "#ffcc25" }}></span>
            <span className='apexcharts-legend-text' >Invalid</span>
          </div>
        </div>
        {dataListdata?.map((item, index) => (
          <ProgressBarCard key={index} {...item} />
        ))}
      </div>
    </div>
  )
}

export default ImprovementsTableData
