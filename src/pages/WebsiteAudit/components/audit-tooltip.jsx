import React from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';

const CustomTooltip = ({ issueDescription, resolution }) => {
  const renderTooltip = (id, issueDescription, resolution) => (
    <Tooltip className="custom-tooltip audit-tooltip" id={`tooltip-${id}`}>
      <div className="audit-tooltip-wrapper">
        <div className="audit-tooltip-block error-item">
          <div className="icons-block">
            <i className="ri-error-warning-line"></i>
          </div>
          <h5>Issue Description</h5>
          <div className="dec-content">{issueDescription}</div>
        </div>
        <div className="audit-tooltip-block success-item">
          <div className="icons-block">
            <i className="ri-check-line"></i>
          </div>
          <h5>How To Resolve</h5>
          <div className="dec-content">{resolution}</div>
        </div>
      </div>
    </Tooltip>
  );
  return (
    <>
      <div className='audit-tooltip-info' onClick={(e) => e.stopPropagation()}>
        <OverlayTrigger
          placement="right"
          overlay={renderTooltip('tooltip1', issueDescription, resolution)}
          trigger="focus"
          rootClose
        >
          <button type="button" className="info-icon">
            <img src={require('../../../assets/images/info-icon.png')} alt="" />
          </button>
        </OverlayTrigger>
      </div>

    </>
  );
}

export default CustomTooltip;
