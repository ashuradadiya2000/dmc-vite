// import "./DisplayCard.css";
import greenPlaneIcon from "../../../.././assets/images/competitive-research/icons/Dashboard/greenPlaneIcon.svg";
import redPlaneIcon from "../../../.././assets/images/competitive-research/icons/Dashboard/redPlaneIcon.svg";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

const DisplayCard = ({
  title,
  value,
  percentage,
  icon,
  borderColor,
  isDown,
  isUp,
  blurValue = false,
  newKeywordsValue,
}) => {
  return (
    <div className="display-card">
      <div
        className="card-left-border"
        style={{ backgroundColor: borderColor }}
      ></div>
      <div className="display-card-content">
        <p className="display-card-title">{title}</p>
        <div
          className="card-data"
          style={blurValue ? { filter: "blur(10px)" } : {}}
        >
          <span className="card-value">{value}</span>
          {percentage && (
            <span
              className="card-percentage"
              style={{ color: percentage < 0 ? "#f44336" : "" }}
            >
              {percentage}%{" "}
              <span
                className="display-card-icon"
                style={{ rotate: percentage < 0 ? "180deg" : "" }}
              >
                <img
                  style={{ width: "20px", height: "20px" }}
                  src={percentage < 0 ? redPlaneIcon : greenPlaneIcon}
                />
              </span>
            </span>
          )}
          {isUp && (
            <>
              <OverlayTrigger
                key="tooltip"
                overlay={
                  <Tooltip className="url-tooltip custom-tooltip" id="tooltip">
                    Rank Went Up : The number of keywords for this domain that
                    have improved their positions in Google Search results.
                  </Tooltip>
                }
              >
                <span
                  className="card-percentage"
                  // style={{ color: percentage < 0 ? "#f44336" : "" }}
                >
                  {isUp}%{" "}
                  <span
                    className="display-card-icon"
                    // style={{ rotate: percentage < 0 ? "180deg" : "" }}
                  >
                    <img
                      style={{ width: "20px", height: "20px" }}
                      src={greenPlaneIcon}
                    />
                  </span>
                </span>
              </OverlayTrigger>
            </>
          )}
          {isDown && (
            <OverlayTrigger
              key="tooltip"
              overlay={
                <Tooltip className="url-tooltip custom-tooltip" id="tooltip">
                  Rank Went Down : The number of keywords for this domain that
                  have dropped in their positions in Google Search results.
                </Tooltip>
              }
            >
              <span className="card-percentage" style={{ color: "#f44336" }}>
                {isDown}%{" "}
                <span
                  className="display-card-icon"
                  style={{ rotate: "180deg" }}
                >
                  <img
                    style={{ width: "20px", height: "20px" }}
                    src={redPlaneIcon}
                  />
                </span>
              </span>
            </OverlayTrigger>
          )}
        </div>
        {newKeywordsValue && newKeywordsValue != "-" && (
          <div className="" style={blurValue ? { filter: "blur(10px)" } : {}}>
            <p className="" style={{fontSize:"16px"}}>
              <span style={{ color: "hsl(0, 100%, 50%)" }}>New: </span>
              {newKeywordsValue}
            </p>
          </div>
        )}
      </div>
      <div className="card-icon-container">
        <img src={icon} alt="icon" className="w-full h-full" />
      </div>
    </div>
  );
};

export default DisplayCard;
