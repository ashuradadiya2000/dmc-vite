import ToolTipCustom from '../../../../components/tooltip'
import { isArrayValid, LoadingMessage } from '../../../../helper'

const PerFormanceSERP = ({ detailsEventsList, loading }) => {
  const data = detailsEventsList?.keywordPerformanceInSerp || {};
  const { positiveKeyword = 0, negativeKeyword = 0, noChangeKeyword = 0, } = data;

  const progressItems = [
    { key: "positive", value: positiveKeyword, className: "positive", label: "Positive", boxClass: "greenboxsm" },
    { key: "negative", value: negativeKeyword, className: "negative", label: "Negative", boxClass: "redboxsm" },
    { key: "nochange", value: noChangeKeyword, className: "nochange", label: "No Changes", boxClass: "greyboxsm" },
  ];

  return (
    <div className="card card-h-100">
      <div className="card-body">
        <h6 className="card-title mb-3"> Keyword In SERP <ToolTipCustom values="Track your web pages' top search rankings with DM Cockpit. The bar chart visualizes changes in keyword rankings, highlighting jumps, drops, and stability." /> </h6>
        {loading ? (<LoadingMessage className="page-loading" />) : data && (positiveKeyword || negativeKeyword || noChangeKeyword) ? (
          <>
            <div className="keyword-performance-bar">
              <div className="progress">
                {isArrayValid(progressItems)?.map(({ key, value, className }) => (
                  <div key={key} className={`progress-bar ${className}`} role="progressbar" style={{ width: `${value}` }} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100" />
                ))}
              </div>
            </div>
            <div className="row pt-4 g-2">
              {isArrayValid(progressItems)?.map(({ key, value, label, boxClass }) => (
                <div key={key} className="col-xl-3 col-lg-4 col-sm-6">
                  <div className="performance-count">
                    <span className={boxClass}></span>
                    <span>{value} {label}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="page-loading">No Data Found</div>
        )}
      </div>
    </div>
  );
};

export default PerFormanceSERP;
