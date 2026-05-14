import React from 'react';

const OptimizationScore = () => {
  return (
    <div className='card-body optimization-wrapper'>
      <div className='optimization-progressbar'>
        <h6>Increase Your Score By Applying The Recommendations In These Campaigns</h6>
        <span className='score-count'>96.46%</span>
      </div>
      <div className="progress">
        <div className="progress-bar positive" role="progressbar" style={{ width: '96%' }} aria-valuenow='96' aria-valuemin="0" aria-valuemax="100"></div>
      </div>
    </div>
  )
}

export default OptimizationScore
