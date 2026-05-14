import React from 'react';
import { Dropdown } from 'react-bootstrap';
import ToolTipCustom from '../../../../components/tooltip';
import AnalyticsDateRangePicker from '../../Analytics/google-analytics/datepicker';
import { formatCash, getFaviconUrl, getPercentage, LoadingMessage, renderRateChange } from '../../../../helper';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import { Link } from 'react-router-dom';
import { ErrorPlanIcon } from '../../../../components/icons/icons';
import CustomTable from '../../../../components/table';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';

const ListTable = ({ handleShowAdd, loading, setDateList, projectData, handleKeywordRankingNavigation }) => {
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('all_table');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const columns = [
    {
      dataField: 'title',
      text: 'Website URL',
      headerClass: "ps-3",
      className: "ps-3",
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <div className='audit-title-url'>
              <span className='url' onClick={() => handleKeywordRankingNavigation(item)}>
                <span>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
                {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
                  <i className="ri-link"></i>
                  <span className="hover-tooltip">{item?.url}</span>
                </Link> : ''}
              </span>
            </div>
          </>
        );
      },
      headerStyle: { width: 300, minWidth: 300 },
    },
    {
      dataField: 'keyword_total',
      text: <>Keywords <ToolTipCustom values="The total number of keywords" /></>,
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.keyword_total === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.keyword_total}</>
        );
      },
    },
    {
      dataField: 'top_position_keyword',
      text: <>Top 5 / 10 /30 <ToolTipCustom values="The total number of keywords ranking in the top 5/10/30 position search results" /></>,
      formatter: (_, item) => {
        return (
          <>{item?.top_position_keyword}</>
        );
      },
      hidden: parsedArrayList?.top_position_keyword === true ? true : false,
      headerStyle: { width: 170, minWidth: 170 },
    },
    {
      dataField: 'cur_totalUsers',
      text: 'GA4 Users',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.cur_totalUsers === true ? true : false,
      formatter: (_, item) => {
        if (item.ga4_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.ga4_err_msg}</span>
          </div>;
        }
        const currentUsers = item?.cur_totalUsers;
        const previousUsers = item?.prev_totalUsers;
        const totalUser = getPercentage(currentUsers, previousUsers);
        return (
          <>
            {currentUsers ? formatCash(currentUsers) : 0}
            {renderRateChange(currentUsers, previousUsers, totalUser)}
          </>
        )
      },
    },
    {
      dataField: 'gs_site_url',
      text: 'GSC site url',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.gs_site_url === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.gs_site_url}
          </>
        )
      },
    },
    {
      dataField: 'cur_click',
      text: 'GSC Clicks',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.cur_click === true ? true : false,
      formatter: (_, item) => {
        const currentClick = item?.cur_click;
        const previousClick = item?.prev_click;
        const totalUser = getPercentage(currentClick, previousClick);
        return (
          <>
            {currentClick ? <span>{formatCash(currentClick)}</span> : 0}
            {renderRateChange(currentClick, previousClick, totalUser)}
          </>
        )
      },
    },
    {
      dataField: 'curr_score',
      text: 'G-ADS Score',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_score === true ? true : false,
      formatter: (_, item) => {
        if (item.gad_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.gad_err_msg}</span>
          </div>;
        }
        const currentScore = item?.curr_score;
        const previousScore = item?.pre_score;
        const totalScore = getPercentage(currentScore, previousScore);
        return (
          <>
            {currentScore ? formatCash(currentScore) : 0}
            {renderRateChange(currentScore, previousScore, totalScore)}
          </>
        )
      },
    },
    {
      dataField: 'gcurr_clicks',
      text: 'G-Ads Clicks',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.gcurr_clicks === true ? true : false,
      formatter: (_, item) => {
        if (item.gad_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentClicks = item?.gcurr_clicks;
        const previousClicks = item?.gpre_clicks;
        const totalClicks = getPercentage(currentClicks, previousClicks);
        return (
          <>
            {currentClicks ? formatCash(currentClicks) : 0}
            {renderRateChange(currentClicks, previousClicks, totalClicks)}
          </>
        )
      },
    },
    {
      dataField: 'gcurr_cpc',
      text: 'G-Ads Avg CPC',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.gcurr_cpc === true ? true : false,
      formatter: (_, item) => {
        if (item.gad_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentCpc = item?.gcurr_cpc;
        const previousCpc = item?.gpre_cpc;
        const totalCpc = getPercentage(currentCpc, previousCpc);
        return (
          <>
            {currentCpc ? formatCash(currentCpc) : 0}
            {renderRateChange(currentCpc, previousCpc, totalCpc)}
          </>
        )
      },
    },
    {
      dataField: 'gcurr_conv',
      text: 'G-ADS Conversions',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.gcurr_conv === true ? true : false,
      formatter: (_, item) => {
        if (item.gad_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentConv = item?.gcurr_conv;
        const previousConv = item?.gpre_conv;
        const totalConv = getPercentage(currentConv, previousConv);
        return (
          <>
            {currentConv ? formatCash(currentConv) : 0}
            {renderRateChange(currentConv, previousConv, totalConv)}
          </>
        )
      },
    },
    {
      dataField: 'gcurr_interactions',
      text: 'G-ADS Spend',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.gcurr_interactions === true ? true : false,
      formatter: (_, item) => {
        if (item.gad_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentInteractions = item?.gcurr_interactions;
        const previousInteractions = item?.gpre_interactions;
        const totalInteractions = getPercentage(currentInteractions, previousInteractions);
        return (
          <>
            {currentInteractions ? formatCash(currentInteractions) : 0}
            {renderRateChange(currentInteractions, previousInteractions, totalInteractions)}
          </>
        )
      },
    },
    {
      dataField: 'curr_impressions',
      text: 'Meta Ads Impressions',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_impressions === true ? true : false,
      formatter: (_, item) => {
        if (item.fbads_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.fbads_err_msg}</span>
          </div>;
        }
        const currentImpressions = item?.curr_impressions;
        const previousImpressions = item?.pre_impressions;
        const totalImpressions = getPercentage(currentImpressions, previousImpressions);
        return (
          <>
            {currentImpressions ? formatCash(currentImpressions) : 0}
            {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
          </>
        )
      },
    },
    {
      dataField: 'curr_clicks',
      text: 'Meta Ads Clicks',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_clicks === true ? true : false,
      formatter: (_, item) => {
        if (item.fbads_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentClicks = item?.curr_clicks;
        const previousClicks = item?.pre_clicks;
        const totalClicks = getPercentage(currentClicks, previousClicks);
        return (
          <>
            {currentClicks ? formatCash(currentClicks) : 0}
            {renderRateChange(currentClicks, previousClicks, totalClicks)}
          </>
        )
      },
    },
    {
      dataField: 'curr_spend',
      text: 'Meta Ads Spend',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_spend === true ? true : false,
      formatter: (_, item) => {
        if (item.fbads_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentSpend = item?.curr_spend;
        const previousSpend = item?.pre_spend;
        const totalSpend = getPercentage(currentSpend, previousSpend);
        return (
          <>
            {currentSpend ? formatCash(currentSpend) : 0}
            {renderRateChange(currentSpend, previousSpend, totalSpend)}
          </>
        )
      },
    },
    {
      dataField: 'fb_followers',
      text: 'FBMeta Followers',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.fb_followers === true ? true : false,
      formatter: (_, item) => {
        if (item.fb_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.fb_err_msg}</span>
          </div>;
        }
        return (
          <>
            <span>{formatCash(item?.fb_followers)}</span>
          </>
        )
      },
    },
    {
      dataField: 'curr_posts',
      text: 'FB Page Posts',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_posts === true ? true : false,
      formatter: (_, item) => {
        if (item.fb_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentPost = item?.curr_posts;
        const previousPost = item?.pre_posts;
        const totalPost = getPercentage(currentPost, previousPost);
        return (
          <>
            {currentPost ? formatCash(currentPost) : 0}
            {renderRateChange(currentPost, previousPost, totalPost)}
          </>
        )
      },
    },
    {
      dataField: 'insta_followers',
      text: 'Insta. Followers',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.insta_followers === true ? true : false,
      formatter: (_, item) => {
        if (item.insta_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.insta_err_msg}</span>
          </div>;
        }
        return (
          <>
            {formatCash(item?.insta_followers)}
          </>
        )
      },
    },
    {
      dataField: 'insta_posts',
      text: 'Insta. Posts',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.insta_posts === true ? true : false,
      formatter: (_, item) => {
        if (item.insta_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>
            {formatCash(item?.insta_posts)}
          </>
        )
      },
    },
    {
      dataField: 'curr_followers',
      text: 'Linkedin Followers',
      headerStyle: { width: 170, minWidth: 170 },
      hidden: parsedArrayList?.curr_followers === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {formatCash(item?.curr_followers)}
          </>
        )
      },
    },
    {
      dataField: 'is_active',
      text: 'Active',
      formatter: (_, item, index) => {
        return (
          <>
            <div className='form-check form-switch custom-switch'>
              <input className="form-check-input"
                type="checkbox"
                role="switch"
                checked={item?.is_active == 1 ? true : false}
              />
            </div>
          </>
        );
      },
      headerStyle: { width: 170, minWidth: 170 },
    },
    {
      id: 9,
      dataField: '',
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className='text-danger p-1' style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
      headerStyle: { width: 170, minWidth: 170 },
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={projectData || []}
        columns={columns}
        columnToggle
        search
      >
        {props => (
          <>
            <div className='title-list-block flex-wrap'>
              <h4 className="g-title">All Projects</h4>
              <div className='searchbar-block ms-auto'>
                <SearchBar {...props.searchProps} />
              </div>
              <div className='daterange-picker'>
                <AnalyticsDateRangePicker
                  callback={(start, end, _, periodvalue) => {
                    setDateList({ start, end })
                  }}
                />
              </div>
              <div className='action-btn ms-0'>
                <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
                  <i className="ri-add-line align-middle me-2"></i> Add Project
                </button>
              </div>
              <Dropdown className="status-dropdown text-end" autoClose="outside">
                <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                <Dropdown.Menu className='analytics-dropdown-menu'>
                  <CustomToggleList
                    {...props.columnToggleProps}
                    tableId='all_table'
                    initialHiddenColumns={[]}
                  />
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="gtable audit-table-list">
              <CustomTable
                {...props.baseProps}
                selectRow={selectRow}
                noDataIndication={loading ? <LoadingMessage /> : <>No Data Found <span className="blue" style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={handleShowAdd}>
                  Adding a project
                </span></>}
              />
            </div>
          </>
        )}
      </ToolkitProvider>
    </>
  );
};

export default ListTable;
