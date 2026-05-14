import React, { useEffect, useState } from 'react';
import { Dropdown, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import ToolTipCustom from '../../../components/tooltip';
import AnalyticsDateRangePicker from '../../Analytics/google-analytics/datepicker';
import { AddProjectBtn, formatCash, getFaviconUrl, getPercentage, renderRateChange } from '../../../helper';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { Link } from 'react-router-dom';
import TableCustom from '../../../components/custom-table/table';
import { ErrorPlanIcon } from '../../../components/icons';
import { projectDataList } from '../../../demo-account/pages/All-Projects/data';
import ActiveStatusColumn from '../active-status-column';

const ListTable = ({ projectData, handleShowAdd, loading, searchValue, handleSearchChange, setDateList, handleKeywordRankingNavigation, handleShowDeleteModal, dataLoading, setSortValue, setColumnValue, setProjectData, currentPage, lastPage }) => {
  const { role, userPermissions } = useSelector((state) => state?.user);
  const reporting = localStorage.getItem('ga_or_gsc');
  const paidAds = localStorage.getItem('paid_ads');
  const social_media_profiles = localStorage.getItem('social_media_profiles');
  const storedArrayList = localStorage.getItem('all_table');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [tableData, setTableData] = useState([]);

  // useEffect(() => {
  //   if (userInfo?.is_demo_flag == 0 && currentPage == lastPage) {
  //     setTableData([...projectData, ...projectDataList]);
  //   } else if (projectData) {
  //     setTableData(projectData);
  //   }
  // }, [currentPage, lastPage]);

  const initialColumns = [
    {
      dataField: 'title',
      text: 'Website URL',
      headerClass: 'ps-3',
      className: 'ps-3',
      sortable: true,
      onHeadClick: (field, order) => {
        setColumnValue(field);
        setSortValue(order);
      },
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
            {/* <span span className="blue text-capitalize" style={{ cursor: 'pointer' }} > {item?.title} </span> */}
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
            {reporting == 'true' ? <>
              {item?.is_ga4 == 0 || item?.project_con_token?.ga_property_id == null ? '-' : <>
                {currentUsers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentUsers ? formatCash(currentUsers) : 0}
                {renderRateChange(currentUsers, previousUsers, totalUser)}
              </>}
            </> : '-'}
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
        if (item.gsc_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.gsc_err_msg}</span>
          </div>;
        }
        return (
          <>
            {reporting == 'true' ? <>
              {item?.is_gsc == 0 || item?.project_con_token?.gs_site_url == null ? '-' : <>
                {item?.gs_site_url == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.gs_site_url}
              </>}
            </> : '-'}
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
        if (item.gsc_err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentClick = item?.cur_click;
        const previousClick = item?.prev_click;
        const totalUser = getPercentage(currentClick, previousClick);
        return (
          <>
            {reporting == 'true' ? <>
              {item?.is_gsc == 0 || item?.project_con_token?.gs_site_url == null ? '-' : <>
                {currentClick == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentClick ? <span>{formatCash(currentClick)}</span> : 0}
                {renderRateChange(currentClick, previousClick, totalUser)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_g_ads == 0 || item?.project_con_token?.g_ads_manager_id == null ? '-' : <>
                {currentScore == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentScore ? formatCash(currentScore) : 0}
                {renderRateChange(currentScore, previousScore, totalScore)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_g_ads == 0 || item?.project_con_token?.g_ads_manager_id == null ? '-' : <>
                {currentClicks == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentClicks ? formatCash(currentClicks) : 0}
                {renderRateChange(currentClicks, previousClicks, totalClicks)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_g_ads == 0 || item?.project_con_token?.g_ads_manager_id == null ? '-' : <>
                {currentCpc == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentCpc ? formatCash(currentCpc) : 0}
                {renderRateChange(currentCpc, previousCpc, totalCpc)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_g_ads == 0 || item?.project_con_token?.g_ads_manager_id == null ? '-' : <>
                {currentConv == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentConv ? formatCash(currentConv) : 0}
                {renderRateChange(currentConv, previousConv, totalConv)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_g_ads == 0 || item?.project_con_token?.g_ads_manager_id == null ? '-' : <>
                {currentInteractions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentInteractions ? formatCash(currentInteractions) : 0}
                {renderRateChange(currentInteractions, previousInteractions, totalInteractions)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_fb_ads == 0 || item?.project_con_token?.fb_acc_id == null ? '-' : <>
                {currentImpressions == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentImpressions ? formatCash(currentImpressions) : 0}
                {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_fb_ads == 0 || item?.project_con_token?.fb_acc_id == null ? '-' : <>
                {currentClicks == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentClicks ? formatCash(currentClicks) : 0}
                {renderRateChange(currentClicks, previousClicks, totalClicks)}
              </>}
            </> : '-'}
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
            {paidAds == 'true' ? <>
              {item?.is_fb_ads == 0 || item?.project_con_token?.fb_acc_id == null ? '-' : <>
                {currentSpend == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentSpend ? formatCash(currentSpend) : 0}
                {renderRateChange(currentSpend, previousSpend, totalSpend)}
              </>}
            </> : '-'}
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
            {social_media_profiles == 'true' ? <>
              {item?.is_insight_fb == 0 || item?.project_con_token?.fb_insight_id == null ? '-' : <>
                {item?.fb_followers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <span>{formatCash(item?.fb_followers)}</span>}
              </>}
            </> : '-'}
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
            {social_media_profiles == 'true' ? <>
              {item?.is_insight_fb == 0 || item?.project_con_token?.fb_insight_id == null ? '-' : <>
                {currentPost == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentPost ? formatCash(currentPost) : 0}
                {renderRateChange(currentPost, previousPost, totalPost)}
              </>}
            </> : '-'}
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
            {social_media_profiles == 'true' ? <>
              {item?.is_insight_insta == 0 || item?.project_con_token?.insta_acc_id == null ? '-' : <>
                {item?.insta_followers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : formatCash(item?.insta_followers)}
              </>}
            </> : '-'}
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
            {social_media_profiles == 'true' ? <>
              {item?.is_insight_insta == 0 || item?.project_con_token?.insta_acc_id == null ? '-' : <>
                {item?.insta_posts == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : formatCash(item?.insta_posts)}
              </>}
            </> : '-'}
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
        if (item.linkedin_err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.linkedin_err_msg}</span>
          </div>;
        }
        return (
          <>
            {social_media_profiles == 'true' ? <>
              {item?.is_linkedin == 0 || item?.project_con_token?.linkedin_page_id == null ? '-' : <>
                {item?.curr_followers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : formatCash(item?.curr_followers)}
              </>}
            </> : '-'}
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
            <div className={`form-check form-switch custom-switch ${role === "super_admin" ? "disabled" : ""}`}>
              <ActiveStatusColumn
                item={item}
                role={role}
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
            <button className={role === "super_admin" ? "text-danger p-1 disabled" : "text-danger p-1"} disabled={!userPermissions?.includes('add_project') || role === "super_admin"} onClick={() => handleShowDeleteModal(item)} style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
      headerStyle: { width: 170, minWidth: 170 },
    },
  ];

  const [columns, setColumns] = useState(initialColumns);
  const handleColumnToggle = (dataField, hidden) => {
    setColumns(prevColumns =>
      prevColumns?.map(col =>
        col?.dataField === dataField ? { ...col, hidden } : col
      )
    );
  };

  return (
    <>
      <div className='title-list-block flex-wrap'>
        <h4 className="g-title">All Projects</h4>
        <div className='searchbar-block ms-auto'>
          <input
            type='search'
            className="form-control"
            placeholder="Search..."
            disabled={dataLoading}
            value={searchValue ?? ''}
            onChange={handleSearchChange}
          />
        </div>
        <div className='daterange-picker'>
          <AnalyticsDateRangePicker
            callback={(start, end, _, periodvalue) => {
              setDateList({ start, end })
            }}
          />
        </div>
        <div className='title-list-block mb-0 d-flex'>
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId='all_table'
                initialHiddenColumns={[]}
              />
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
      <div className="gtable audit-table-list keyword-table-block">
        <div className={`react-bootstrap-table ${dataLoading ? 'disabled-sorting' : ''}`}>
          <TableCustom
            columns={columns?.filter(col => !col?.hidden)}
            data={projectData || []}
            loading={loading}
          />
        </div>
      </div>
    </>
  );
};

export default ListTable;
