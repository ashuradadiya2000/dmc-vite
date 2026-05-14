import React from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import FbInsightsDateRangePicker from './insights/datepicker';
import { getFaviconUrl, getPercentage, modifyExportDashboardData, renderRateChange } from '../../../../helper';
import CommonExportData from '../../../../components/export-alldashboard';

const DashboardTable = ({ loading, setSelectChartStatus, projectAllData, setSelectCustomDate, handleShowAdd }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('instagram_insights');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/ins-insights`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.insta_access_token && item?.insta_acc_id) {
      localStorage.setItem('insta_acc_id', item?.insta_acc_id);
      localStorage.setItem('insta_access_token', item?.insta_access_token);
      localStorage.setItem("menu_item", 'ins-insights');
    } else if (item?.insta_access_token === null && item?.insta_acc_id === null) {
      ["insta_acc_id", "insta_access_token"]?.forEach(key => localStorage.removeItem(key));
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
      dataField: 'curr_likes',
      text: 'Page Likes',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_likes === true ? true : false,
      formatter: (_, item) => {
        const currentLikes = item?.curr_likes;
        const previousLikes = item?.pre_likes;
        const totalLikes = getPercentage(currentLikes, previousLikes);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentLikes == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentLikes}
              {renderRateChange(currentLikes, previousLikes, totalLikes)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'total_followers',
      text: 'Total Followers',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_followers === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.total_followers === 0 ? 0 : item?.total_followers ? item?.total_followers : item?.insta_acc_id == null ? '-' : <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },
    {
      dataField: 'total_posts',
      text: 'Total Posts',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_posts === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.total_posts === 0 ? 0 : item?.total_posts ? item?.total_posts : item?.insta_acc_id == null ? '-' : <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },
    {
      dataField: 'curr_impressions',
      text: 'Total Impressions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_impressions === true ? true : false,
      formatter: (_, item) => {
        const currentImpressions = item?.curr_impressions;
        const previousImpressions = item?.pre_impressions;
        const totalImpressions = getPercentage(currentImpressions, previousImpressions);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentImpressions == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentImpressions}
              {renderRateChange(currentImpressions, previousImpressions, totalImpressions)}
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
          <>{item?.schedule_posts ? item?.schedule_posts : item?.insta_acc_id == null || item?.schedule_posts == 0 ? '-' : <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div>}</>
        )
      }
    },

    {
      dataField: 'curr_comments',
      text: 'Total Comments',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_comments === false ? false : true,
      formatter: (_, item) => {
        const currentComments = item?.curr_comments;
        const previousComments = item?.pre_comments;
        const totalComments = getPercentage(currentComments, previousComments);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentComments == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentComments}
              {renderRateChange(currentComments, previousComments, totalComments)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_reach',
      text: 'Reach',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_reach === true ? true : false,
      formatter: (_, item) => {
        const currentReach = item?.curr_reach;
        const previousReach = item?.pre_reach;
        const totalReach = getPercentage(currentReach, previousReach);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentReach == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentReach}
              {renderRateChange(currentReach, previousReach, totalReach)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_shares',
      text: 'Shares',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_shares === false ? false : true,
      formatter: (_, item) => {
        const currentShares = item?.curr_shares;
        const previousShares = item?.pre_shares;
        const totalShares = getPercentage(currentShares, previousShares);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentShares == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentShares}
              {renderRateChange(currentShares, previousShares, totalShares)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_profile_views',
      text: 'Profile Views',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.curr_profile_views === false ? false : true,
      formatter: (_, item) => {
        const currentViews = item?.curr_profile_views;
        const previousViews = item?.pre_profile_views;
        const totalViews = getPercentage(currentViews, previousViews);
        return (
          <>
            {item?.insta_acc_id == null ? '-' : <>
              {currentViews == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentViews}
              {renderRateChange(currentViews, previousViews, totalViews)}
            </>}
          </>
        )
      }
    },
  ];
  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'instagram_insights';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  const removeStroge = () => {
    ["insta_acc_id", "insta_access_token"]?.forEach(key => localStorage.removeItem(key));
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
                <h5 className='mb-0'>Social Media {`>`} Instagram</h5>
                <ul className='social-list ms-auto instagram'>
                  <li className='active' style={{ "--bg-gradient": '90deg, #A308AE 0%, #E63CCA 50%, #F9A98A 100%' }}>
                    <Link to={`/demo/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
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
                    modifier_name='instagram'
                    pageName="instagram"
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
                        initialHiddenColumns={['curr_shares', 'curr_profile_views', 'url']}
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