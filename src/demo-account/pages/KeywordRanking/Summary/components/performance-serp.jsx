import React from 'react';
import ToolTipCustom from '../../../../../components/tooltip';

const PerFormanceSERP = () => {
  // Define static data for keyword performance in SERP
  const staticData = {
    keywordPerformanceInSerp: {
      positiveKeyword: '29.17%',  // Example value
      negativeKeyword: '16.67%',  // Example value
      noChangeKeyword: '54.17%'    // Example value
    }
  };

  return (
    <div className="card card-h-100">
      <div className="card-body">
        <h6 className="card-title mb-3">
          Keyword In SERP 
          <ToolTipCustom values="Track your web pages' top search rankings with DM Cockpit. The bar chart visualizes changes in keyword rankings, highlighting jumps, drops, and stability."/>
        </h6>
        <div className="keyword-performance-bar">
          <div className="progress">
            <div className="progress-bar positive" role="progressbar" style={{ width: staticData.keywordPerformanceInSerp.positiveKeyword }} aria-valuenow={staticData.keywordPerformanceInSerp.positiveKeyword} aria-valuemin="0" aria-valuemax="100"></div>
            <div className="progress-bar negative" role="progressbar" style={{ width: staticData.keywordPerformanceInSerp.negativeKeyword }} aria-valuenow={staticData.keywordPerformanceInSerp.negativeKeyword} aria-valuemin="0" aria-valuemax="100"></div>
            <div className="progress-bar nochange" role="progressbar" style={{ width: staticData.keywordPerformanceInSerp.noChangeKeyword }} aria-valuenow={staticData.keywordPerformanceInSerp.noChangeKeyword} aria-valuemin="0" aria-valuemax="100"></div>
          </div>
        </div>
        <div className="row pt-4 g-2">
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="greenboxsm"></span>
              <span>{staticData.keywordPerformanceInSerp.positiveKeyword} Positive</span>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="redboxsm"></span>
              <span>{staticData.keywordPerformanceInSerp.negativeKeyword} Negative</span>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-sm-6">
            <div className='performance-count'>
              <span className="greyboxsm"></span>
              <span>{staticData.keywordPerformanceInSerp.noChangeKeyword} No Changes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerFormanceSERP;
