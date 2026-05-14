import React, { useEffect, useState } from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import CustomTable from '../../../components/table';
import TablePagination from '../../../components/table/table-pagination';
import { Dropdown, Modal } from 'react-bootstrap';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import DashboardAddProject from '../../components/dashbord-add-project';
import moment from 'moment';
import BacklinkCrawlingPopup from './crawling-popup';
import { getFaviconUrl, modifyExportbacklinkDashboard } from '../../../helper';
import CommonExportData from '../../../components/export-alldashboard';

const BacklinkDashboardPage = () => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const [loading, setLoading] = useState(false);
  const [projectItem, setProjectItem] = useState("");
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const storedArrayList = localStorage.getItem('backlink_list');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);

  const handleCloseAdd = () => {
    localStorage.removeItem('project_name');
    localStorage.removeItem('table_name');
    setShowAdd(false)
  };
  const [userModalShow, setUserModalShow] = useState(false);

  const handleShowAdd = () => {
    setShowAdd(true);
    setProjectItem("");
  };
  const handleShow = (item) => {
    setProjectItem(item);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url))
      localStorage.setItem('table_name', btoa(item?.id));
    } else if (item?.url === null) {
      localStorage.removeItem('table_name');
      localStorage.removeItem('project_name');
      localStorage.removeItem('pages_crawled');
    }
    setShow(true);
  };

  const dataList = [{
    "id": "b2e86950-deba-4e55",
    "url": "https://www.demo.com",
    "title": "demo",
    "google_customer_id": "3024181132",
    "google_manager_id": "9825267565",
    "google_currency": "INR",
    "is_seo_available": 2,
    "seo_crawl_limit": 200,
    "seo_limit": 100,
    "seo_status": 2,
    "backlink_status": 1,
    "avg_backlink_spam_score": 65.31,
    "backlink_type": "*.domain.com/*",
    "project_id": "b2e86950-deba-4e55",
    "referring_domain_count": 238,
    "status": 1,
    "total_collected_item_count": 1371,
    "updated_at": "Fri, 11 Oct 2024 09:13:09 GMT"
  }]
  useEffect(() => {
    if (dataList) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
      setProjectAllData(dataList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCrawling = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    localStorage.removeItem("backlink_status");
    navigate(`/demo/project/${btoa(item?.id)}/backlink`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
      localStorage.removeItem('project_url');
    } else {
      localStorage.removeItem('project_name');
      localStorage.setItem('project_url', false);
    }
    if (item?.backlink_status == 1 || item?.backlink_status == 2) {
      localStorage.setItem("menu_item", 'backlink');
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
                <span onClick={() => handleCrawling(item)}>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
                {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
                  <i className="ri-link"></i>
                  <span className="hover-tooltip">{item?.url}</span>
                </Link> : ''}
              </span>
            </div>
          </>
        )
      }
    },
    {
      dataField: 'url',
      text: 'url',
      hidden: parsedArrayList?.url === false ? false : true,
    },
    {
      dataField: 'total_collected_item_count',
      text: 'Ref Page',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_collected_item_count === true ? true : false,
      formatter: (_, item) => {
        return (
          <span className='crawling-status custom-tooltip'>
            {item?.backlink_status == 1 ? item?.total_collected_item_count : item?.backlink_status == 2 ? <span className='crawling-process'>Fetching... <img src={require('../../../assets/images/plane-takeoff.webp')} alt="" /></span> : <button className='connect-link' disabled={item?.url === null} onClick={() => handleShow(item)}>Connect <img src={require('../../../assets/images/connect-plane.png')} alt="" />{item?.url === null && <span className='hover-tooltip'>Setup Project</span>}</button>}
          </span>
        )
      }
    },
    {
      dataField: 'referring_domain_count',
      text: 'Ref Domain',
      hidden: parsedArrayList?.referring_domain_count === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.status === 1 ? item?.referring_domain_count : '-'}
          </>
        )
      }
    },
    {
      dataField: 'backlink_type',
      text: 'Crawl Type',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.backlink_type === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.status === 1 ? item?.backlink_type : '-'}</>
        )
      }
    },
    {
      dataField: 'avg_backlink_spam_score',
      text: 'Toxic Score',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.warnings === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.status === 1 ? (item?.avg_backlink_spam_score)?.toFixed(2) : '-'}
          </>
        )
      }
    },
    {
      dataField: 'updated_at',
      text: ' Last Update',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.updated_at === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.status === 1 ? <>
              {moment(item?.updated_at?.updated_at)?.format("YYYY-MM-DD")}
            </> : '-'}
          </>
        )
      }
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'backlink_list';
  const { pagination } = TablePagination(projectAllData, tableId, 10);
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
              <div className='title-list-block'>
                <h5 className='mb-0'>Backlink</h5>
                <div className='searchbar-block ms-auto'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='download-column-block'>
                  <CommonExportData
                    csvdata={projectAllData || []}
                    modifier={modifyExportbacklinkDashboard}
                    pageName="backlink"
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
                        initialHiddenColumns={['crawlability', 'link', 'url']}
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
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">Backlink Analysis</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <BacklinkCrawlingPopup
            setShow={setShow}
            projectItem={projectItem}
            setIsUpdated={setIsUpdated}
          />
        </div>
      </Modal>
      <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Add Project Details</h5>
            <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
          </div>
          <div className="modal-body">
            <DashboardAddProject audit_page={true} />
          </div>
        </>
      </Modal>
    </>
  )
}

export default BacklinkDashboardPage