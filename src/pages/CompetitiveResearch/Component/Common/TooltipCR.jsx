import { OverlayTrigger, Tooltip } from "react-bootstrap";

const TooltipCR = (props) => {
  return (
    <>
      <OverlayTrigger
        key="tooltip"
        overlay={
          <Tooltip className="url-tooltip custom-tooltip" id="tooltip">
            {props?.values}
          </Tooltip>
        }
      >
        {props?.triggerElement ? (
          props?.triggerElement
        ) : (
          <span className="tooltip-icons-CR">
            {props?.icons ? props?.icons : "i"}
          </span>
        )}
      </OverlayTrigger>
    </>
  );
};

export default TooltipCR;
