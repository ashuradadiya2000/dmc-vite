import React from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import { getFaviconUrl, getPercentage, modifyExportDashboardData, renderRateChange } from '../../../../helper';
import FbInsightsDateRangePicker from '../../../../pages/SocialMedia/facebook/insights/datepicker';
import CommonExportData from '../../../../components/export-alldashboard';

const DashboardTable = ({ loading, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('facebook_insights');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/facebook-insights`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.fb_insight_token && item?.fb_insight_id) {
      localStorage.setItem('fb_insight_id', item?.fb_insight_id);
      localStorage.setItem('fb_insight_token', item?.fb_insight_token);
      localStorage.setItem("menu_item", 'facebook-insights');
    } else if (item?.fb_insight_id == null && item?.fb_insight_token == null) {
      ["fb_insight_id", "fb_insight_token"]?.forEach(key => localStorage.removeItem(key));
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className='audit-title-url'>
            <span className='url'>
              <span onClick={() => handleComplete(item)}>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
              {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
                <i className="ri-link"></i>
                <span className="hover-tooltip">{item?.url}</span>
              </Link> : ''}
            </span>
          </div>
        )
      }
    },
    {
      dataField: 'url',
      text: 'url',
      hidden: parsedArrayList?.url === false ? false : true,
    },
    {
      dataField: 'account_name',
      text: 'Account Name',
      hidden: parsedArrayList?.account_name === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className='white-space'>{item?.account_name}</span>
          </>
        )
      }
    },
    {
      dataField: 'curr_like',
      text: 'Page Likes',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_like === true ? true : false,
      formatter: (_, item) => {
        const currentLike = item?.curr_like;
        const previousLike = item?.pre_like;
        const totalLike = getPercentage(currentLike, previousLike);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentLike == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLike}
              {renderRateChange(currentLike, previousLike, totalLike)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_follower',
      text: 'Total Followers',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_follower === true ? true : false,
      formatter: (_, item) => {
        const currentFollower = item?.curr_follower;
        const previousFollower = item?.pre_follower;
        const totalFollower = getPercentage(currentFollower, previousFollower);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentFollower == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentFollower}
              {renderRateChange(currentFollower, previousFollower, totalFollower)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_posts',
      text: 'Total Posts',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_posts === true ? true : false,
      formatter: (_, item) => {
        const currentPosts = item?.curr_posts;
        const previousPosts = item?.pre_posts;
        const totalPosts = getPercentage(currentPosts, previousPosts);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentPosts == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentPosts}
              {renderRateChange(currentPosts, previousPosts, totalPosts)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_impression',
      text: 'Total Impressions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_impression === true ? true : false,
      formatter: (_, item) => {
        const currentImpression = item?.curr_impression;
        const previousImpression = item?.pre_impression;
        const totalImpression = getPercentage(currentImpression, previousImpression);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentImpression == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentImpression}
              {renderRateChange(currentImpression, previousImpression, totalImpression)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'schedule_posts',
      text: 'Post Going To Publish',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.schedule_posts === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.fb_insight_id == null ? '-' : item?.schedule_posts == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.schedule_posts}
          </>
        )
      }
    },
    {
      dataField: 'curr_link_clicks',
      text: 'link clicks',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_link_clicks === true ? true : false,
      formatter: (_, item) => {
        const currentLinkClicks = item?.curr_link_clicks;
        const previousLinkClicks = item?.pre_link_clicks;
        const totalLinkClicks = getPercentage(currentLinkClicks, previousLinkClicks);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentLinkClicks == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLinkClicks}
              {renderRateChange(currentLinkClicks, previousLinkClicks, totalLinkClicks)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_engagement',
      text: 'Total Engagement',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_engagement === false ? false : true,
      formatter: (_, item) => {
        const currentEngagement = item?.curr_engagement;
        const previousEngagement = item?.pre_engagement;
        const totalEngagement = getPercentage(currentEngagement, previousEngagement);
        return (
          <>
            {item?.fb_insight_id == null ? '-' : <>
              {currentEngagement == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEngagement}
              {renderRateChange(currentEngagement, previousEngagement, totalEngagement)}
            </>}
          </>
        )
      }
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'facebook_insights';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  const removeStroge = () => {
    ["fb_insight_id", "fb_insight_token"]?.forEach(key => localStorage.removeItem(key));
  }
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={projectAllData || []}
        columns={columns}
        search
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-list-block social-dashboard'>
                <h5 className='mb-0'>Social Media {`>`} Facebook</h5>
                <ul className='social-list ms-md-auto'>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
                  </li>
                  <li className='active' style={{ "--color": `#125cde` }}>
                    <Link to={`/demo/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/linkedin-dashboard`}><i className="ri-linkedin-fill"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/youtube-dashboard`}><i className="ri-youtube-line"></i></Link>
                  </li>
                </ul>
              </div>
              <div className='title-list-block flex-wrap'>
                <div className='searchbar-block ms-auto'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='daterange-picker'>
                  <FbInsightsDateRangePicker
                    callback={(start, end, _, periodvalue, selectCustomDate, periodName) => {
                      setSelectChartStatus({ periodvalue, selectCustomDate, periodName });
                      setSelectCustomDate({ start, end });
                    }}
                  />
                </div>
                <div className='download-column-block'>
                  <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportDashboardData}
            modifier_name='facebook'
            pageName="facebook"
          />
                  <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
                    <i className="ri-add-line align-middle me-2"></i> Add Project
                  </button>
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={tableId}
                        initialHiddenColumns={['curr_engagement', 'url']}
                        main_dashboard={true}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="gtable audit-table-list">
                <CustomTable
                  {...props.baseProps}
                  selectRow={selectRow}
                  pagination={pagination}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  )
}

export default DashboardTable