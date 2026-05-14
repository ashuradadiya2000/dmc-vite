import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { textCapitalize } from "../../helper";

const SerpIcons = (props) => {
  return (
    <>
      <OverlayTrigger overlay={<Tooltip className="url-tooltip">{textCapitalize(props.name?.replaceAll('_',' '))}</Tooltip>}>
        <span className={props.enable ? '' : 'icon-gray'}>
          <img src={props.image} alt={props.name?.replaceAll('_',' ')} />
        </span>
      </OverlayTrigger>
    </>
  );
};

export default SerpIcons;
