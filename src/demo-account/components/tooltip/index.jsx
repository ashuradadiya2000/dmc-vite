import React from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';

const ToolTipCustom = (props) => {
  return (
    <>
      <OverlayTrigger
        key="tooltip"
        overlay={ <Tooltip className="url-tooltip custom-tooltip" id="tooltip">{props?.values}</Tooltip> }
      >
        <span className="tooltip-icons">{props?.icons ? props?.icons : 'i'}</span>
      </OverlayTrigger>
    </>
  )
}

export default ToolTipCustom
