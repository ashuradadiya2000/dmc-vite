import React from "react";
// import "./AllInOneToolSection.scss";
import allInOneIcon from "../../../../../src/assets/images/competitive-research/images/MainBody/all-in-one-icon.svg";
const AllInOneToolSection = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <section className="all-in-one-section">
      <div className="all-in-one-section__content">
        <h3 className="all-in-one-section__title">
          All-in-One Tool for Digital
          <img src={allInOneIcon} alt="growth" className="icon" />
          Marketers, SEO Experts, PPC Strategists
        </h3>
        <button className="all-in-one-section__cta" onClick={handleScrollToTop}>
          Ready to try?
        </button>
      </div>
    </section>
  );
};

export default AllInOneToolSection;
