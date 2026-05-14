import React from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Spinner } from 'react-bootstrap';
import TablePagination from '../../../../components/table/table-pagination';
import CustomTable from '../../../../components/table';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import LinkedInDateRangePicker from './insights/datepicker';
import { getFaviconUrl, modifyExportDashboardData } from '../../../../helper';
import CommonExportData from '../../../../components/export-alldashboard';

const DashboardTable = ({ loading, projectAllData, setSelectCustomDate, handleShowAdd }) => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const storedArrayList = localStorage.getItem('Instagram_insights');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  const handleComplete = (item) => {
    if (item?.linkedin_access_token && item?.linkedin_page_id) {
      localStorage.setItem('project_name', btoa(item?.url));
      localStorage.setItem('table_name', btoa(item?.id));
      localStorage.setItem('project_title', btoa(item?.title));
      localStorage.setItem('linkedin_page_id', item?.linkedin_page_id);
      localStorage.setItem('linkedin_access_token', item?.linkedin_access_token);
      navigate(`/demo/project/${btoa(item?.id)}/linkedin-insights`);
    } else if (item?.linkedin_access_token === null && item?.linkedin_page_id === null) {
      localStorage.removeItem('linkedin_page_id');
      localStorage.removeItem('linkedin_access_token');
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
      hidden: true,
    },
    {
      dataField: 'account_name',
      text: 'Account Name',
      hidden: parsedArrayList?.account_name === true ? true : false,
      formatter: (_, item, index) => {
        return (
          <>
            <span className='white-space'>{item?.account_name}</span>
          </>
        )
      }
    },
    {
      dataField: 'visitors',
      text: 'Visitors',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.visitors === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.visitors == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : item?.visitors}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'curr_followers',
      text: 'Followers',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.curr_followers === true ? true : false,
      formatter: (_, item) => {
        const currentFollowers = item?.curr_followers;
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {currentFollowers == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentFollowers}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'engagement',
      text: 'Engagement Rate',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.engagement === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.engagement == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.engagement?.toFixed(2)}%</>}
            </>}
          </>
        )
      }
    },
    {
      dataField: 'unique_visitors',
      text: 'Unique Visitors',
      headerStyle: () => {
        return { minWidth: 160 };
      },
      hidden: parsedArrayList?.unique_visitors === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.linkedin_page_id == null ? '-' : <>
              {item?.unique_visitors == null ? <div className='plane-image'><img src={require('../../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : <>{item?.unique_visitors}</>}
            </>}
          </>
        )
      }
    },
  ];
  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'Instagram_insights';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  const removeStroge = () => {
    ['linkedin_access_token', 'linkedin_page_id']?.forEach(key => localStorage.removeItem(key));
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
                <h5 className='mb-0'>Social Media {`>`} Linkedin</h5>
                <ul className='social-list ms-auto'>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/instagram-dashboard`}><i className="ri-instagram-line"></i></Link>
                  </li>
                  <li style={{ "--color": `#2d023d` }} onClick={removeStroge}>
                    <Link to={`/demo/facebook-dashboard`}><i className="ri-facebook-fill"></i></Link>
                  </li>
                  <li className='active' style={{ "--color": `#007BB6` }}>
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