import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { useSelector } from 'react-redux';
import LinkedInDateRangePicker from './insights/datepicker';
import RowComponent from './connect-row';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { toast } from 'react-toastify';
import DisconnectApi from '../../../components/common-api';
import { LinkedinInsightDisconnect } from '../../../services/google-api';
import TableCustom from '../../../components/custom-table/table';
import TableParpageSelect from '../../../components/custom-table/parpage-row';
import CustomTablePagination from '../../../components/custom-table/table-pagination';
import { ErrorPlanIcon } from '../../../components/icons/icons';
import { AddProjectBtn, errorToast, modifyExportDashboardData, navigateApiCall, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../../helper';
import { LinkedinConnect } from '../../../services/linkedin';
import ReConnectModal from '../../../components/common-modal/reconnect-modal';
import usePermission from '../../../helper/usePermission';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import CommonExportData from '../../../components/export-alldashboard';

const DashboardTable = ({ loading, handleShow, projectAllData, setSelectCustomDate, handleShowAdd, LinkedinProjectDetails, currentPage, total, setCurrentPage, setPageSize, pageSize, setMainDataList, mainData, dataLoading }) => {
  const navigate = useNavigate();
  const { userPermissions, redirectPId } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const storedArrayList = localStorage.getItem('Instagram_insights');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showDisconnect, setShowDisconnect] = useState(false);
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const [projectId, setProjectId] = useState('');
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [showReConnect, setShowReConnect] = useState(false);

  const handleShowDisconnect = (item) => {
    setProjectId(item);
    if (item?.err_msg) {
      setShowReConnect(true);
    } else {
      setShowDisconnect(true);
    }
  };
  const handleLinkedinDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await LinkedinInsightDisconnect(projectId?.id);
      if (status === 200) {
        setShowDisconnect(false);
        if (!projectId?.err_msg) {
          toast.success(data?.message);
        }
        ['fbpage_url', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
        localStorage.setItem('linkedin_access', 'false');
        await LinkedinProjectDetails();
        navigateApiCall(navigate);
        await DisconnectApi(btoa(projectId?.id), 'linkedin');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const handleReConnect = async () => {
    try {
      setLoadingDestroy(true);
      await handleLinkedinDestroy();
      var { data, status } = await LinkedinConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'linkedin');
      if (status === 200) {
        localStorage.setItem('fbpage_url', btoa('linkedin-insights'));
        window.location.href = data?.url;
        setLoadingDestroy(true);
      }
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/linkedin-insights`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.linkedin_access_token && item?.linkedin_page_id) {
      localStorage.setItem('linkedin_page_id', item?.linkedin_page_id);
      localStorage.setItem('linkedin_access_token', item?.linkedin_access_token);
    } else if (item?.linkedin_access_token === null && item?.linkedin_page_id === null) {
      ['linkedin_access_token', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
    }
  };

  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const handleManualSort = (field, order) => {
    const sortedData = [...projectAllData].sort((a, b) => {
      if (a[field] === null || a[field] === undefined) return 1;
      if (b[field] === null || b[field] === undefined) return -1;

      return order === 'asc'
        ? a[field].localeCompare(b[field])
        : b[field].localeCompare(a[field]);
    });
    setMainDataList(sortedData?.slice(0, pageSize));
  };

  useEffect(() => {
    if (sortField) {
      handleManualSort(sortField, sortOrder);
    }
  }, [projectAllData, sortField, sortOrder]);

  const changeSorting = (field, order) => {
    setSortField(field);
    setSortOrder(order);
  };

  const initialColumns = [
    {
      dataField: 'title',
      text: 'Project Title',
      headerClass: "ps-3",
      className: "ps-3",
      sortable: dataLoading ? false : true,
      onHeadClick: changeSorting,
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleComplete(item)} />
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
      formatter: (_, item, index) => {
        if (item.err_msg) {
          return <div className="table-error-block">
            <span className='error-text'>{item.err_msg}</span>
          </div>;
        }
        return (
          <>
            <RowComponent
              item={item}
              handleShow={handleShow}
            />
          </>
        )
      }
    },
    {
      dataField: 'visitors',
      text: 'Visitors',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.visitors === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.visitors == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.visitors}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_followers',
      text: 'Followers',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.curr_followers === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        const currentFollowers = item?.curr_followers;
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {currentFollowers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentFollowers}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'engagement',
      text: 'Engagement Rate',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.engagement === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.engagement == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.engagement?.toFixed(2)}%</>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'unique_visitors',
      text: 'Unique Visitors',
      headerStyle: { minWidth: 160 },
      hidden: parsedArrayList?.unique_visitors === true ? true : false,
      formatter: (_, item) => {
        if (item.err_msg) {
          return <div className='plane-image'><ErrorPlanIcon /></div>;
        }
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.unique_visitors == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.unique_visitors}</>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'id',
      text: 'Action',
      headerStyle: { minWidth: 150 },
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.linkedin_page_id ? <button className='connect-link' disabled={!userPermissions.includes('linkedin')} onClick={() => handleShowDisconnect(item)}>{item?.err_msg ? 'Reconnect' : 'Disconnect'}  </button> : '-'}
          </>
        )
      }
    },
  ];

  const tableId = 'linkedin';

  const removeStroge = () => {
    ['linkedin_access_token', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
  }
  const [searchValue, setSearchValue] = useState('');
  const handleSearch = (e) => {
    const searchKeyword = e.target.value;
    setSearchValue(e.target.value);
    if (searchKeyword?.length > 1) {
      const filtered = projectAllData?.filter((item) =>
        [item?.title, item?.account_name].some((val) =>
          String(val).toLowerCase().includes(searchKeyword.toLowerCase())
        )
      );
      const sorted = sortDataAlphabetically(filtered, 'title', 'asc');
      setMainDataList(sorted);
    } else {
      setMainDataList(projectAllData?.slice(0, pageSize));
    }
  };

  const [columns, setColumns] = useState(initialColumns);
  const handleColumnToggle = (dataField, hidden) => {
    setColumns(prevColumns =>
      prevColumns?.map(col =>
        col?.dataField === dataField ? { ...col, hidden } : col
      )
    );
  };
  const handleClearSearch = () => {
    setSearchValue('');
    setMainDataList(projectAllData?.slice(0, pageSize));
  };
  return (
    <>
      <div className='title-list-block social-dashboard'>
        <h5 className='mb-0'>Social Media {`>`} Linkedin</h5>
        <ul className='social-list ms-auto'>
          {hasPermissions(['facebook']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
            </li>
          }
          {hasPermissions(['instagram']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
            </li>
          }
          {hasPermissions(['linkedin']) &&
            <li className='active' style={{ "--color": `#007BB6` }}>
              <Link><i className="ri-linkedin-fill"></i></Link>
            </li>
          }
          {hasPermissions(['youtube']) &&
            <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
              <Link to={`/youtube-dashboard`}><i className="ri-youtube-line"></i></Link>
            </li>
          }
        </ul>
      </div>
      {!redirectPId && <div className='agency-dashboard-wrapper'>
        <ProjectChartPage activePage="linkedin" />
      </div>}
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'>Linkedin</h5>
        <div className='searchbar-block ms-auto search-with-icon'>
          <input type="text" className="form-control" placeholder="Search..." disabled={dataLoading} value={searchValue ?? ''} onChange={handleSearch} />
          <button onClick={handleClearSearch} style={{ opacity: searchValue?.length > 0 ? 1 : 0 }} className='search-clear-btn'><i className="ri-close-line"></i></button>
        </div>
        <div className='daterange-picker'>
          <LinkedInDateRangePicker
            callback={(start, end,) => {
              setSelectCustomDate({ start, end });
            }}
          />
        </div>
        <div className='download-column-block'>
          <CommonExportData
            csvdata={projectAllData || []}
            modifier={modifyExportDashboardData}
            modifier_name='linkedin'
            pageName="linkedin"
          />
          <AddProjectBtn onClick={handleShowAdd} />
          <Dropdown className="status-dropdown text-end" autoClose="outside">
            <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
            <Dropdown.Menu className='analytics-dropdown-menu'>
              <CustomToggleList
                columns={columns}
                onColumnToggle={handleColumnToggle}
                tableId={tableId}
                initialHiddenColumns={['url']}
                main_dashboard={true}
              />
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
      <div className="gtable audit-table-list keyword-table-block">
        <div className={`react-bootstrap-table ${dataLoading ? 'disabled-sorting' : ''}`}>
          <TableCustom
            columns={columns?.filter(col => !col?.hidden)}
            data={mainData || []}
            loading={loading}
          />
        </div>
        <div className='row g-3 mt-1'>
          <div className='col-md-6'>
            <TableParpageSelect
              className='custom-table-pagination-select'
              value={pageSize.toString()}
              onChange={(e) => setPageSize(e.target.value)}
              option={[10, 25, 50, 100]}
              disabled={dataLoading || total < 10}
            />
          </div>
          <div className='col-md-6'>
            <CustomTablePagination
              onPageChange={page => setCurrentPage(page)}
              totalCount={total}
              currentPage={currentPage}
              pageSize={pageSize}
              disabled={dataLoading}
            />
          </div>
        </div>
      </div>
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleLinkedinDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <ReConnectModal
        show={showReConnect}
        onHide={setShowReConnect}
        contentText={projectId?.err_msg}
        connectAction={handleReConnect}
        loadingToken={loadingDestroy}
      />
    </>
  )
}

export default DashboardTable