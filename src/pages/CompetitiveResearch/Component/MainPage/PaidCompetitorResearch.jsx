import  { useState } from "react";
import paidResearchImage from "../../../../../src/assets/images/competitive-research/images/MainBody/paid-research.webp";

const PaidCompetitorResearchData = [
  {
    id: 1,
    title: "Top PPC Keyword",
    logo: paidResearchImage,
    desc: "See which paid keywords are bringing your competitors the most clicks. This helps you uncover high-performing terms you want to target, too.",
  },
  {
    id: 2,
    title: "Ad Copy & Trends",
    logo: paidResearchImage,
    desc: "Find the kind of ad copy your competitors are using and how it’s evolving. Spot patterns, hooks, and trends to sharpen your messaging.",
  },
  {
    id: 3,
    title: "Traffic Cost And Budget",
    logo: paidResearchImage,
    desc: "Get an idea of how much your competitors are spending on paid traffic. Use it to gauge industry benchmarks and set realistic ad budgets.",
  },
  {
    id: 4,
    title: "Ad History",
    logo: paidResearchImage,
    desc: "Look at your competitors’ past ads to see what they have tested and what has stuck. It’s a shortcut to learning what works without wasting your ad dollars.",
  },
];

const PaidCompetitorResearch = () => {
  const [activeFeatures, setactiveFeatures] = useState(null);

  return (
    <>
      <div className="details-container">
        <p className="details-heading">Spend Your Money Wisely Using Paid Competitor Research</p>
        <p className="details-description">
          <span>Want to find out what ads your competitors are spending on, which keywords they are targeting,<br/> and which campaigns are generating ROI for them?</span>
        </p>

        {/* //feature of paid competitor research */}
        <div className="paid-competitor-research-features-container">
          {PaidCompetitorResearchData?.map((data, index) => {
            return (
              <div
                onMouseOver={() => setactiveFeatures(data?.id)}
                onMouseLeave={() => setactiveFeatures(null)}
                className={`paid-competitor-research-features-div ${
                  activeFeatures == data?.id
                    ? "paid-competitor-research-features-div-active"
                    : "paid-competitor-research-features-div-inactive"
                }`}
              >
                <img src={data?.logo} alt="logo" />
                <div className="title-and-description">
                  <p className="title">{data?.title}</p>
                  <p className="description">{data?.desc}</p>
                  <div className="rounded-arrow-btn">
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="details-container">
        <p className="details-description">
          <span className="fs-md-2">Get a bigger picture of your competitors using <strong>DM Cockpit’s Competitor Research Tool</strong>. The dynamic metrics present in the tool help you refine your marketing strategy. When you want to grow your business, every aspect becomes undeniably essential. This tool gives you a good hold on paid and organic visibility. </span>
          {/* <span>Here’s how you can leverage it:</span> */}
        </p>
      </div>
    </>
  );
};

export default PaidCompetitorResearch;
