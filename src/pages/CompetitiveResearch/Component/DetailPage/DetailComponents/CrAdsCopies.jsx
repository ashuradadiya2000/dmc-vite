import { formatToShortDate } from "../../utils/common";

const CrAdsCopies = ({ searchData, otherDataLoading }) => {
  return (
    <div>
      <div className="paid-keywords-filter-container">
        <div className="table-search-and-filter-container  no-scrollbar">
        
        </div>
      </div>
      <div className="mt-16px PaidCompetitorAdContainer">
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
            {searchData?.competitiveData?.ads_copies_data?.map((ad, index) => (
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
            style={{ height: "50vh" }}
            className="w-full text-center  flex justify-center items-center   my-4 text-lg"
          >
            No data found
          </div>
        )}
      </div>
    </div>
  );
};

export default CrAdsCopies;
