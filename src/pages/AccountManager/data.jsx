import { ProgressBar, Spinner } from "react-bootstrap";
import { convertSecondsToMinutes, CrmSelectMenu, formatCash, formatPercentage, getDateRangeByValue, getPercentage, isArrayValid, renderRateChange } from "../../helper";

export const ProjectProgressCard = ({ className = '', title = 'Total Projects', totalCount = 0, progressData = [], legendTitle = '', handleShow = () => { } }) => {
  const safeTotal = Number(totalCount) || 0;

  return (
    <div className={`manager-project-card ${className}`}>
      <div className="title-subtitle-block">
        <div className="sub-title">{title}</div>
        <h5>{safeTotal}</h5>
      </div>
      <ProgressBar>
        {isArrayValid(progressData)?.map((item, index) => {
          const progressPercent = safeTotal > 0 ? (item?.value * 100) / safeTotal : 0;
          return (
            progressPercent ? <ProgressBar now={formatPercentage(progressPercent)} key={index} style={{ "--bg-color": item?.color }} label={`${formatPercentage(progressPercent)}%`} /> : ''
          )
        })}
      </ProgressBar>

      {legendTitle && <h6 className="progressbar-legend-title">{legendTitle}</h6>}

      <div className="progressbar-legend">
        {isArrayValid(progressData)?.map((item, index) => {
          return (
            <div key={index} className="progressbar-legend-series" style={{ '--bg-color': item?.color }} >
              <span className="progressbar-legend-marker" onClick={() => handleShow(item)}></span>
              <span className="progressbar-legend-text" onClick={() => handleShow(item)}>{item?.label}</span>
              <span className="progressbar-legend-value">{item?.value ?? 0}</span>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export const ProjectCards = ({ selectedKey, bgColor, icon, currentValue, previousValue, options, onChange, selectValue, loading, dataLength = 0, noPercentage }) => {
  const formattedValue = selectedKey === 'averageSessionDuration' ? convertSecondsToMinutes(currentValue) : selectedKey === 'bounceRate' ? ((currentValue ?? 0) * 100)?.toFixed(2) : !noPercentage && selectedKey === 'ctr' ? `${((previousValue / dataLength) || 0).toFixed(1)}%` : selectedKey === 'engagement_rate' ? currentValue?.toFixed(2) : selectedKey === 'watch_time' ? (currentValue / 60)?.toFixed(1) : formatCash(currentValue);

  const totalValue = getPercentage(currentValue, previousValue);
  return (
    <div className='card-item' style={{ "--bg-color": bgColor }}>
      <div className='icons-block'>{icon}</div>
      <div className='sub-title'>
        <CrmSelectMenu
          customCss={true}
          className="invoice-select-dropdown"
          options={options || []}
          value={selectValue ?? ''}
          onChange={onChange}
          isSearchable={false}
          maxMenuHeight={115}
          menuPlacement="auto"
          menuPortalTarget={document.body}
        />
      </div>
      {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> :
        <h4>{formattedValue ?? 0}{previousValue ? renderRateChange(currentValue, previousValue, totalValue) : ''}</h4>}
    </div>
  );
};

export const DateRangeData = [
  { value: "last_7_days", label: "Last 7 days" },
  { value: "last_14_days", label: "Last 14 days" },
  { value: "last_28_days", label: "Last 28 days" },
  { value: "last_30_days", label: "Last 30 days" },
  { value: "last_90_days", label: "Last 90 days" },
]

export const periodDateList = DateRangeData?.map(item => {
  const { startDate, endDate } = getDateRangeByValue(item?.value);
  return {
    ...item,
    startDate,
    endDate,
  };
});