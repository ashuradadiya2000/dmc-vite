import React from "react";

import competitiveResearchImage from "../../../../../src/assets/images/competitive-research/images/MainBody/competitive-research-section-img.webp";
const CompetiiveResearchImgSectin = () => {
  return (
    <>
      <div className="cr-section-wrapper">
        <div className="cr-left">
          <h3>
            Get a Snapshot of <span>Competitor Site</span> Visits — in One Click
          </h3>
        </div>
        <div className="cr-right">
          Understand the organic traffic profile of any rival with a single
          search. Instantly access a detailed overview of their search
          visibility, explore how their traffic evolves over time, and identify
          which strategies drive consistent growth in organic reach.
        </div>
      </div>
      <div className="competitive-research-img-section">
        <img src={competitiveResearchImage} alt=""/>
      </div>
    </>
  );
};

export default CompetiiveResearchImgSectin;
