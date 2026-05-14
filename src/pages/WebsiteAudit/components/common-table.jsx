import React from 'react';
import Collapse from 'react-bootstrap/Collapse';
import moment from 'moment';
const shouldRender = (statusCount, count) => {
  const validStatusCounts = ['error', 'warnings', 'notices', 'suggestion'];
  return validStatusCounts.includes(statusCount) && count > 0;
};
const StatusRow = ({
  numKey,
  openCollapse,
  coreWebCollapse,
  statusKey,
  statusData,
  label,
  bgColor,
  tooltip,
  countKey,
  onToggle,
  statusCount,
  toggleComponent,
}) => {
  const isActive = openCollapse === statusKey || coreWebCollapse === statusKey;
  const count = statusData?.[countKey] ?? 0;
  const renderRow = shouldRender(statusCount, count ?? 0) || !statusCount;
  const seo_filter = localStorage.getItem("seo_filter");
  return (
    <>
      {seo_filter === 'all_issues' &&
        renderRow && (
          <>
            <tr className={isActive ? 'is_active' : ''}>
              <td className='number-text' style={{ '--bg-color': bgColor }}>{numKey}</td>
              <td>
                <span className='titles-tooltip'>
                  {label}
                  {count > 0 && tooltip}
                </span>
              </td>
              <td className='table-arrow-bottom'>
                {count > 0 ? (
                  <span className={isActive ? 'active' : ''} onClick={() => onToggle(statusKey)}>
                    {count} <i className={isActive ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i>
                  </span>
                ) : (
                  <span>{count}</span>
                )}
              </td>
              <td className='white-space'>
                {statusData?.updated_at ? moment(statusData.updated_at).format('DD MMM YYYY (hh:mm)') : '-'}
              </td>
              <td></td>
            </tr>
            <tr>
              <td colSpan={7} className='collapse-td'>
                <Collapse in={isActive} timeout='auto'>
                  <div className='collapse-table' style={{ '--bg-color': `${bgColor}99` }}>
                    {toggleComponent}
                  </div>
                </Collapse>
              </td>
            </tr>
          </>
        )
      }
      {seo_filter === 'passed' ?
        !renderRow || count === 0 ? (
          <>
            <tr className={isActive ? 'is_active' : ''}>
              <td className='number-text' style={{ '--bg-color': bgColor }}>{numKey}</td>
              <td>
                <span className='titles-tooltip'>
                  {label}
                  {count > 0 && tooltip}
                </span>
              </td>
              <td className='table-arrow-bottom'>
                {count > 0 ? (
                  <span className={isActive ? 'active' : ''} onClick={() => onToggle(statusKey)}>
                    {count} <i className={isActive ? 'ri-arrow-up-s-fill' : 'ri-arrow-down-s-fill'}></i>
                  </span>
                ) : (
                  <span>Passed! Your page has no detected issues</span>
                )}
              </td>
              <td className='white-space'>
                {statusData?.updated_at ? moment(statusData.updated_at).format('DD MMM YYYY (hh:mm)') : '-'}
              </td>
              <td></td>
            </tr>
            <tr>
              <td colSpan={7} className='collapse-td'>
                <Collapse in={isActive} timeout='auto'>
                  <div className='collapse-table' style={{ '--bg-color': `${bgColor}99` }}>
                    {toggleComponent}
                  </div>
                </Collapse>
              </td>
            </tr>
          </>
        ) : ''
        : ''}
    </>
  );
};

export default StatusRow;

