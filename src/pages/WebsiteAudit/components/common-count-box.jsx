import React from 'react';

const CountBox = ({ color, bgColor, icon, count }) => {
  const seo_filter = localStorage.getItem("seo_filter");
  return (
    seo_filter !== 'passed' && count ?
      <div className='error-item' style={{ "--color": color, "--bg-color": bgColor }}>
        <div className='icons-block'>
          <img src={icon} alt="count" />
        </div>
        {/* <span>{label}</span> */}
        <h5>{count}</h5>
      </div> : ''
  );
};

export default CountBox;
