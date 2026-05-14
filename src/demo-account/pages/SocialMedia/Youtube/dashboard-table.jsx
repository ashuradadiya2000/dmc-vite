import React, { useState } from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import YouTubeDatePicker from './datepicker';
import { formatCash, getFaviconUrl, modifyExportDashboardData } from '../../../../helper';
import CommonExportData from '../../../../components/export-alldashboard';

const DashboardTable = ({ loading, projectAllData, setSelectCustomDate, handleShowAdd, lifeTimeDate }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('Instagram_insights');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    if (item?.youtube_token) {
      localStorage.setItem('project_name', btoa(item?.url));
      localStorage.setItem('table_name', btoa(item?.id));
      localStorage.setItem('project_title', btoa(item?.title));
      localStorage.setItem('youtube_token', item?.youtube_token);
      navigate(`/demo/project/${btoa(item?.id)}/youtube`);
    } else if (item?.youtube_token === null) {
      localStorage.removeItem('youtube_token');
    }
  };

  const UpdownCount = ({ difference }) => {
    if (difference === 0) return null;
    const isPositive = difference > 0;
    return (
      <sup className='ps-1'>
        <span className={`rate ${isPositive ? 'text-green' : 'text-red'}`}>
          <i className={`ri-arrow-${isPositive ? 'up' : 'down'}-line`}></i>
          {formatCash(Math.abs(difference))}
        </span>
      </sup>
    );
  };

  const [exitLimitPopup, setExitLimitPopup] = useState(null);
  const handleCloseLimitCard = () => {
    setExitLimitPopup(null);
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
      hidden: true,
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
      dataField: 'curr_views',
      text: 'Views',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_views === true ? true : false,
      formatter: (_, item) => {
        const difference = item?.curr_views - item?.pre_views;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_views == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_views}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_shares',
      text: 'Shares',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_shares === true ? true : false,
      formatter: (_, item) => {
        const difference = item?.curr_shares - item?.pre_shares;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_shares == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_shares}
                <UpdownCount difference={difference} />
              </>}

            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_comments',
      text: 'comments',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_comments === true ? true : false,
      formatter: (_, item) => {
        const difference = item?.curr_comments - item?.pre_comments;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_comments == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_comments}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_subscriber',
      text: 'Subscriber',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_subscriber === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_subscriber == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_subscriber}</>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_likes',
      text: 'Likes',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_likes === true ? true : false,
      formatter: (_, item) => {
        const difference = item?.curr_likes - item?.pre_likes;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_likes == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.curr_likes}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_watch_time',
      text: 'watch time (hours)',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_watch_time === true ? true : false,
      formatter: (_, item) => {
        const difference = item?.curr_watch_time - item?.pre_watch_time;
        return (
          <>
            {item?.youtube_token == null ? '-' : <>
              {item?.curr_watch_time == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{(item?.curr_watch_time / 60)?.toFixed(1)}
                <UpdownCount difference={difference} />
              </>}
            </>}
          </>
        )
      }
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'youtube_insights';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  const removeStroge = () => {
    localStorage.removeItem('youtube_token');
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
                <h5 className='mb-0'>Social Media {`>`} Youtube</h5>
                <ul className='social-list ms-auto'>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/linkedin-dashboard`}><i className="ri-linkedin-fill"></i></Link>
                  </li>
                  <li className='active' style={{ "--color": `#FD0100` }}>
                    <Link to={`/demo/youtube-dashboard`}><i className="ri-youtube-line"></i></Link>
                  </li>
                </ul>
              </div>
              <div className='title-list-block flex-wrap'>
                <div className='searchbar-block ms-auto'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='daterange-picker'>
                  <YouTubeDatePicker
                    callback={(start, end) => {
                      setSelectCustomDate({ start, end });
                    }}
                    lifetime_date={lifeTimeDate}
                  />
                </div>
                <div className='download-column-block'>
                  <CommonExportData
                    csvdata={projectAllData || []}
                    modifier={modifyExportDashboardData}
                    modifier_name='youtube'
                    pageName="youtube"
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
                        initialHiddenColumns={['url']}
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