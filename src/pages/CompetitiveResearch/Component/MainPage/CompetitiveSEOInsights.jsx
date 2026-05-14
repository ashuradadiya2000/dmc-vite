import React from "react";
import { FaCheckCircle } from "react-icons/fa";
// import "./TrafficMetrics.scss";
import competitiveSeoInsightsIcon from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/CompetitiveSEOInsights-icon.svg";
import competitiveSeoInsightsImg1 from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/competitive-seo-insights-img-1.webp";
import competitiveSeoInsightsImg2 from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/competitive-seo-insights-img-2.webp";
import competitiveSeoInsightsImg3 from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/competitive-seo-insights-img-3.webp";
import competitiveSeoInsightsImg4 from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/competitive-seo-insights-img-4.webp";
import competitiveSeoInsightsImg5 from "../../../../../src/assets/images/competitive-research/images/MainBody/CompetitiveSEOInsightsImgs/competitive-seo-insights-img-5.webp";
const trafficMetricSections = [
  {
    title: "Access Complete Data on Your Competitors’ Keywords",
    image: competitiveSeoInsightsImg1,
    para: "Unlock deep keyword intelligence:",
    bullets: [
      "Keyword rankings across search engines",
      "Search volume and difficulty scores",
      "CPC and competition metrics",
      "Estimated cost per keyword",
      "Search intent and live SERP insights",
    ],
  },
  {
    title: "Access Competitors’ Organic Traffic Metrics",
    image: competitiveSeoInsightsImg2,
    para: "Measure your rival’s organic success:",
    bullets: [
      "Estimated monthly organic traffic",
      "Traffic value in dollars",
      "Number of keywords ranked",
      "Country-wise traffic distribution",
    ],
  },
  {
    title: "Research Your Website Competition",
    image: competitiveSeoInsightsImg3,
    para: "See how your site stacks up:",
    bullets: [
      "Newly discovered organic keywords",
      "Average position compared to competitors",
      "Shared and missing keyword intersections",
      "Total ranking keywords and estimated traffic cost",
    ],
  },
  {
    title: "Analyze Competitors’ Backlinks",
    image: competitiveSeoInsightsImg4,
    para: "Get full visibility into their backlink profile:",
    bullets: [
      "Downloadable backlink lists",
      "Domain authority and toxic score check",
      "Referring domains and link sources",
      "New and lost backlink activity",
    ],
  },
  {
    title: "Discover Ads Your Competitors Are Running",
    image: competitiveSeoInsightsImg5,
    para: "Uncover their full ad strategy:",
    bullets: [
      "Search text ad copies",
      "Image ad creatives",
      "Learn what’s working and optimize your own campaigns",
    ],
  },
];

const CompetitiveSEOInsights = () => {
  return (
    <>
      <h3 className="cr-keyword-section-title">
        <span>Master Your Market:</span> Deep Dive into <br /> Competitors’ SEO,
        Traffic, Backlinks & Ads
      </h3>
      {trafficMetricSections.map((item, index) => (
        <section className="traffic-metrics__section" key={index}>
          <div
            className={`traffic-metrics__container ${
              index % 2 !== 1 ? "reverse" : ""
            }`}
          >
            {/* Text Content */}
            <div className="traffic-metrics__text">
              <h3>{item.title}</h3>
              <p className="traffic-metrics__para">{item.para}</p>
              <ul className="cr-keyword-section-features">
                {item.bullets.map((bullet, idx) => (
                  <li className="" key={idx}>
                    <img className="icon" src={competitiveSeoInsightsIcon} alt=""/>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              {/* <p className="traffic-metrics__subpara">{item.subPara}</p> */}
            </div>

            {/* Image */}
            <div className="traffic-metrics__image">
              {index === 0 && <div className="traffic-metrics__blur-bg" />}
              <img src={item.image} alt={item.title} />
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default CompetitiveSEOInsights;
