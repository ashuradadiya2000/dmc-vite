import React from 'react';
import ToolTipCustom from '../../../../../components/tooltip';

const PerFormanceSERP = () => {

  const detailsEventsList = {
    keywordPerformanceInSerp: {
      positiveKeyword: '29.17%',
      negativeKeyword: '29.17%',
      noChangeKeyword: '41.67%'
    }
  };

  return (
    <div className="card card-h-100">
      <div className="card-body">
        <h6 className="card-title mb-3">
          Keyword In SERP 
          <ToolTipCustom 
            values="Easily track the number of keywords where your web pages are ranking at the top of search results. Our intuitive bar chart visually displays changes in keyword rankings, helping you identify ranking jumps, drops, and stability." 
          />
        </h6>
        <div className="keyword-performance-bar">
          <div className="progress">
            <div 
              className="progress-bar positive" 
              role="progressbar" 
              style={{ width: detailsEventsList.keywordPerformanceInSerp.positiveKeyword }} 
              aria-valuenow={detailsEventsList.keywordPerformanceInSerp.positiveKeyword} 
              aria-valuemin="0" 
              aria-valuemax="100"
            ></div>
            <div 
              className="progress-bar negative" 
              role="progressbar" 
              style={{ width: detailsEventsList.keywordPerformanceInSerp.negativeKeyword }} 
              aria-valuenow={detailsEventsList.keywordPerformanceInSerp.negativeKeyword} 
              aria-valuemin="0" 
              aria-valuemax="100"
            ></div>
            <div 
              className="progress-bar nochange" 
              role="progressbar" 
              style={{ width: detailsEventsList.keywordPerformanceInSerp.noChangeKeyword }} 
              aria-valuenow={detailsEventsList.keywordPerformanceInSerp.noChangeKeyword} 
              aria-valuemin="0" 
              aria-valuemax="100"
            ></div>
          </div>
        </div>
        <div className="row pt-4 g-2">
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="greenboxsm"></span>
              <span>{detailsEventsList.keywordPerformanceInSerp.positiveKeyword ?? 0} Positive</span>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="redboxsm"></span>
              <span>{detailsEventsList.keywordPerformanceInSerp.negativeKeyword ?? 0} Negative</span>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="greyboxsm"></span>
              <span>{detailsEventsList.keywordPerformanceInSerp.noChangeKeyword ?? 0} No Changes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerFormanceSERP;
