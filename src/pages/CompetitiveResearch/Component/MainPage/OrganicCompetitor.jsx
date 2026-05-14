import { useState } from "react";
import organicImage from "../../../../../src/assets/images/competitive-research/images/MainBody/organic-keyword.webp";

const organicCompetitorResearchData = [
  {
    id: 1,
    title: `Top Organic Keywords`,
    details: {
      imageSrc: organicImage,
      description: `See which keywords bring the most traffic to your competitors. This helps you spot what’s working for them and gives you ideas to target similar high-value terms.`,
    },
  },
  {
    id: 2,
    title: `Keyword Gaps`,
    details: {
      imageSrc: organicImage,
      description: `Find the keywords your competitors rank for but you don’t. It’s a great way to discover new opportunities to grow your organic reach and close the gap fast.`,
    },
  },
  {
    id: 3,
    title: `Content Analysis`,
    details: {
      imageSrc: organicImage,
      description: `Examine how competitors have optimized Breadcrumbs, FAQs & Snippet content, & sitelink checkbox, etc.`,
    },
  },
  {
    id: 4,
    title: `Traffic Sources`,
    details: {
      imageSrc: organicImage,
      description: `Understand where their organic traffic is coming from, whether from search engines, social platforms, or referral sites. Use these insights to finalise your strategy.`,
    },
  },
];

const OrganicCompetitor = () => {
  const [activeTab, setactiveTab] = useState(1);

  return (
    <div className="details-container">
      <p className="details-heading">Get An Overview Of Organic Competitor Research in One Click</p>
      <p className="details-description">
        <span>Our feature provides an immediate snapshot of their key organic keywords, top content, and traffic sources,<br/> facilitating rapid initial analysis.</span>
      </p>

      <div className="organic-research-tab-and-details-parent-container">
        {/* //organic competitor research  */}
        <div className="organic-research-tabs-container">
          {organicCompetitorResearchData?.map((data, index) => {
            return (
              <div
                key={index}
                className="organic-research-tabs-div"
                onClick={() => setactiveTab(data?.id)}
              >
                <button
                  className={`organic-research-tab-option ${
                    activeTab === index + 1
                      ? "organic-research-tab-option-active"
                      : "organic-research-tab-option-inactive"
                  } `}
                >
                  {data?.title}
                  <div className="triangle-shape-on-tab-option"></div>
                </button>
              </div>
            );
          })}
        </div>

        {/* //details  */}
        <div className="organic-research-tab-option-details-container">
          {organicCompetitorResearchData?.map((data, index) => {
            return (
              index + 1 === activeTab && (
                <div className="organic-research-tab-option-details-div">
                  <img src={data?.details?.imageSrc} alt=""/>
                  <p>{data?.details?.description}</p>
                </div>
              )
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrganicCompetitor;
