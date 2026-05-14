import TooltipCR from "../Common/TooltipCR";
import { checkIfPaid, formatToShortDate } from "../utils/common";

const CompetitorAds = ({
  icon,
  title,
  searchData,
  otherDataLoading,
  activeTab,
  viewDetailsFunc = () => {},
}) => {
  return (
    <div className="organic-keywords-container">
      <div className="organic-keywords-header">
        <div className="header-left">
          <img
            src={icon}
            alt="icon"
            className="chart-icon"
            style={{ width: "35px", height: "35px" }}
          />

          <span className="title">{title}</span>
          <TooltipCR
            values="Ad copies are the written content shown in paid search ads. They include a headline, description, and URL, crafted to attract clicks and conversions. Effective ad copy is clear, relevant, and includes strong calls to action.
"
            icons={<i className="ri-information-line text-2xl "></i>}
          />
        </div>
        <button
          className={` ${
            checkIfPaid(activeTab)
              ? "primary-small-btn-custom "
              : "primary-small-btn-outline"
          } rounded-lg `}
          type="button"
          onClick={viewDetailsFunc}
        >
          View Details
        </button>
      </div>
      <div className="PaidCompetitorTabAdCopiesContainer">
        {otherDataLoading ? (
          <div className="ads-container">
            {Array(4)
              .fill(0)
              .map((_, i) => (
                <div className="ad-card">
                  <div
                    key={i}
                    className="shimmer-wrapper"
                    style={{ height: "270px" }}
                  >
                    <div className="animate-pulse" />
                  </div>
                </div>
              ))}
          </div>
        ) : searchData?.competitiveData?.ads_copies_data?.length ? (
          <div className="ads-container">
            {searchData?.competitiveData?.ads_copies_data
              ?.slice(0, 4)
              ?.map((ad, index) => (
                <div key={index} className="ad-card">
                  <div className="flex items-center justify-center h-full">
                    <img src={ad?.image_url} className="ad-image" />
                  </div>
                  <div className="ad-details">
                    <div className="ad-row">
                      <span className="label">Rank:</span>
                      <span className="value rank">
                        <span className="star">★</span> {ad?.rank}
                      </span>
                    </div>
                    <div className="ad-row">
                      <span className="label">Format:</span>
                      <span className="value bold">{ad?.format}</span>
                    </div>
                    <div className="ad-row">
                      <span className="label">Ad first seen:</span>
                      <span className="value bold">
                        {formatToShortDate(ad?.first_shown)}
                      </span>
                    </div>
                    <div className="ad-row">
                      <span className="label">Ad last seen:</span>
                      <span className="value bold">
                        {formatToShortDate(ad?.last_shown)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div
            // style={{ height: "50vh" }}
            className="w-full text-center  flex justify-center items-center   my-4 text-lg"
          >
            No data found
          </div>
        )}
      </div>
    </div>
  );
};

export default CompetitorAds;
