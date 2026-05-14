import React from 'react';
import AnalyticsDateRangePicker from './datepicker';
import CustomTable from '../../../../components/table';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import { formatCash, formatTime, getFaviconUrl, getPercentage, modifyExportAnalyticsDashboard, renderRateChange } from '../../../../helper';
import TablePagination from '../../../../components/table/table-pagination';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useSelector } from 'react-redux';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import CommonExportData from '../../../../components/export-alldashboard';

// staticData.js
 const projectAllData = [
  {
    id: '1',
    title: 'demo',
    url: 'https://www.demo.com',
    property_name: 'www.demo.com',
    project_con_token_count: 1,
    property_id: 'property_1',
    account_id: 'account_1',
    metrics_data: {
      totalUsers: 72,
      sessions: 196,
      bounceRate: 0.51,
      engagedSessions: 96,
      averageSessionDuration: 120,
      conversions: 50,
      eventCount: 200,
      totalRevenue: 5000,
    },
    prev_metrics_data: {
      totalUsers: 900,
      sessions: 700,
      bounceRate: 55,
      engagedSessions: 550,
      averageSessionDuration: 100,
      conversions: 40,
      eventCount: 180,
      totalRevenue: 4500,
    },
  },
];


const DashboardTable = ({ loading, loadingToken, setLoading, GetGoogleConnect, handleShow, setDateList,handleShowAdd }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('analytics_dashboard');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/google-analytics`);
    if(item?.url){
      localStorage.setItem('project_name', btoa(item?.url));
    }else{
      localStorage.removeItem('project_name');
    }
    if (item?.project_con_token_count === 1 && item?.property_id && item?.account_id) {
      localStorage.setItem('google_property_id', item?.property_id);
      localStorage.setItem('google_account_id', item?.account_id);
      localStorage.setItem("menu_item", 'google-analytics');
    } else if (item?.property_id === null && item?.account_id === null) {
      localStorage.removeItem('google_property_id');
      localStorage.removeItem('google_account_id');
    }
  };

  const columns = [
    {
      dataField: 'title',
      text: 'Project Title',
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <div className='audit-title-url'>
              <span className='url'>
                <span onClick={() => handleComplete(item)}>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
                {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
                  <i className="ri-link"></i>
                  <span className="hover-tooltip">{item?.url}</span>
                </Link> : ''}
              </span>
            </div>
          </>
        )
      },
    },
    {
      dataField: 'property_name',
      text: 'Property Name',
      hidden: parsedArrayList?.property_name === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.project_con_token_count == 0 ? <button className='connect-link' disabled={loadingToken} onClick={() => GetGoogleConnect(item)}>Connect {loadingToken ? <Spinner className="ms-2" size='sm' /> : <img src={require('../../../../assets/images/connect-plane.png')} alt="" />}</button> : item?.property_name && item?.property_id ? item?.property_name : item?.property_name == null && item?.property_id ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.project_con_token_count == 1 && item?.property_id == null && <button className='connect-link' onClick={() => handleShow(item)}>Select Account</button>}
          </>
        )
      },
    },
    {
      dataField: 'cur_totalUsers',
      text: 'All User',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_totalUsers === true ? true : false,
      formatter: (_, item) => {
        const currentUsers = item?.metrics_data?.totalUsers;
        const previousUsers = item?.prev_metrics_data?.totalUsers;
        const totalUser = getPercentage(currentUsers, previousUsers);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentUsers == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentUsers ? formatCash(currentUsers) : 0}
              {renderRateChange(currentUsers, previousUsers, totalUser)}
            </>}
          </>
        )
      },
    },
    {
      dataField: 'cur_sessions',
      text: 'Sessions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_sessions === true ? true : false,
      formatter: (_, item) => {
        const currentSessions = item?.metrics_data?.sessions;
        const previousSessions = item?.prev_metrics_data?.sessions;
        const totalSessions = getPercentage(currentSessions, previousSessions);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentSessions == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentSessions ? formatCash(currentSessions) : 0}
              {renderRateChange(currentSessions, previousSessions, totalSessions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_bounceRate',
      text: 'Boun. rate',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_bounceRate === true ? true : false,
      formatter: (_, item) => {
        const currentRate = item?.metrics_data?.bounceRate;
        const previousRate = item?.prev_metrics_data?.bounceRate;
        const totalRate = getPercentage(currentRate, previousRate);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentRate == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentRate ? Number(currentRate)?.toFixed(2) : 0}
              {renderRateChange(currentRate, previousRate, totalRate)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_engagedSessions',
      text: 'Eng. sessions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_engagedSessions === true ? true : false,
      formatter: (_, item) => {
        const currentEngaged = item?.metrics_data?.engagedSessions;
        const previousEngaged = item?.prev_metrics_data?.engagedSessions;
        const totalEngaged = getPercentage(currentEngaged, previousEngaged);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentEngaged == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEngaged ? formatCash(currentEngaged) : 0}
              {renderRateChange(currentEngaged, previousEngaged, totalEngaged)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_averageSessionDuration',
      text: 'Avg. Sessions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_averageSessionDuration === true ? true : false,
      formatter: (_, item) => {
        const currentDuration = item?.metrics_data?.averageSessionDuration;
        const previousDuration = item?.prev_metrics_data?.averageSessionDuration;
        const totalDuration = getPercentage(currentDuration, previousDuration);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentDuration == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentDuration ? formatTime(currentDuration) : 0}
              {renderRateChange(currentDuration, previousDuration, totalDuration)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_conversions',
      text: 'Conversions',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_conversions === true ? true : false,
      formatter: (_, item) => {
        const currentConversions = item?.metrics_data?.conversions;
        const previousConversions = item?.prev_metrics_data?.conversions;
        const totalConversions = getPercentage(currentConversions, previousConversions);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentConversions == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentConversions ? formatCash(currentConversions) : 0}
              {renderRateChange(currentConversions, previousConversions, totalConversions)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_eventCount',
      text: 'Event count',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_eventCount === false ? false : true,
      formatter: (_, item) => {
        const currentEvent = item?.metrics_data?.eventCount;
        const previousEvent = item?.prev_metrics_data?.eventCount;
        const totalCount = getPercentage(currentEvent, previousEvent);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentEvent == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentEvent ? formatCash(currentEvent) : 0}
              {renderRateChange(currentEvent, previousEvent, totalCount)}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'cur_totalRevenue',
      text: 'Total revenue',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.cur_totalRevenue === false ? false : true,
      formatter: (_, item) => {
        const currentRevenue = item?.metrics_data?.totalRevenue;
        const previousRevenue = item?.prev_metrics_data?.totalRevenue;
        const totalRevenue = getPercentage(currentRevenue, previousRevenue);
        return (
          <>
            {item?.project_con_token_count == 0 || item?.property_id == null ? '-' : <>
              {currentRevenue == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentRevenue ? formatCash(currentRevenue) : 0}
              {renderRateChange(currentRevenue, previousRevenue, totalRevenue)}
            </>}
          </>
        )
      }
    },
  ];


  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'analytics_dashboard';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  return (
    <ToolkitProvider
    bootstrap4
    keyField="id"
    data={projectAllData || []}
    columns={columns}
    search
    columnToggle
  >
    {props => (
      <>
        <div className='title-list-block flex-wrap'>
          <h5 className='mb-0'>Google Analytics</h5>
          <div className='searchbar-block ms-auto'>
            <SearchBar {...props.searchProps} />
          </div>
          <div className='daterange-picker'>
            <AnalyticsDateRangePicker
              callback={(start, end, _, periodvalue) => {
                setDateList({ start, end })
                setLoading(true);
              }}
            />
          </div>
          <div className='download-column-block'>
            <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportAnalyticsDashboard}
            pageName="analytics"
          />
            <button type="button" className="btn btn-yellow btn-sm project-btn" onClick={handleShowAdd}>
              <i className="ri-add-line align-middle me-2" ></i> Add Project
            </button>
            <Dropdown className="status-dropdown text-end" autoClose="outside">
              <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
              <Dropdown.Menu className='analytics-dropdown-menu'>
                <CustomToggleList
                  {...props.columnToggleProps}
                  tableId={tableId}
                  initialHiddenColumns={['cur_eventCount', 'cur_totalRevenue']}
                />
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>

        <div className="gtable audit-table-list dropdown-table">
          <CustomTable
            {...props.baseProps}
            selectRow={selectRow}
            pagination={pagination}
            loading={loading}
          />
        </div>
      </>
    )}
  </ToolkitProvider>
  );
};

export default DashboardTable;
