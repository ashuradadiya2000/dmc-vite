import { OverlayTrigger, Tooltip } from 'react-bootstrap';

const ToolTipCustom = (props) => {
  return (
    <>
      <OverlayTrigger
        key="tooltip"
        overlay={<Tooltip className={`url-tooltip custom-tooltip ${props.tooltipClass ? props.tooltipClass : ''}`} id="tooltip">{props?.values}</Tooltip>}
      >
        <div className={props.className ? props.className : 'tooltip-icons'}>{props?.icons ? props?.icons : 'i'}</div>
      </OverlayTrigger>
    </>
  )
}

export default ToolTipCustom
