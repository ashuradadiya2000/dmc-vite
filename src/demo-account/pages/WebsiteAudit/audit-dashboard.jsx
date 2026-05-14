import React, { useEffect, useState } from 'react'
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useNavigate } from 'react-router-dom';
import CustomTable from '../../../components/table';
import TablePagination from '../../../components/table/table-pagination';
import { Dropdown, Modal } from 'react-bootstrap';
import AuditCrawlingPopup from './audit-crawling-popup';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import { formatCash, formatTimeAgo, getFaviconUrl, modifyExportAuditDashboard } from '../../../helper';
import DashboardAddProject from '../../components/dashbord-add-project';
import CommonExportData from '../../../components/export-alldashboard';

const AuditDashboardPage = () => {
  const navigate = useNavigate();
  const { SearchBar } = Search;
  const [loading, setLoading] = useState(false);
  const [projectList, setProjectList] = useState([]);
  const [projectItem, setProjectItem] = useState("");
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const storedArrayList = localStorage.getItem('audit_list');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showAdd, setShowAdd] = useState(false);

  const handleCloseAdd = () => {
    ["project_name", "table_name"]?.forEach(key => localStorage.removeItem(key));
    setShowAdd(false)
  };

  const handleShowAdd = () => {
    setShowAdd(true);
    setProjectItem("");
  };
  const handleShow = (item) => {
    setProjectItem(item);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url))
      localStorage.setItem('table_name', btoa(item?.id));
      localStorage.setItem('pages_crawled', item?.project_seo_audit?.pages_crawled_count);
    } else if (item?.url === null) {
      ['table_name', 'project_name', 'pages_crawled']?.forEach(key => localStorage.removeItem(key));
    }
    setShow(true);
  };
  const data = [{
    "id": "b2e86950-deba-4e55",
    "title": "demo",
    "url": "https://www.demo.com",
    "seo_status": 2,
    "seo_limit": 100,
    "total_errors": 375,
    "total_warnings": 5353,
    "project_seo_audit": {
      "id": 167,
      "project_id": "4e6d669d-c7e3-45d9-9a85-52286120fb09",
      "pages_crawled_count": 62,
      "onpage_score_avg": 72.1298,
      "created_at": "2024-10-22T09:05:28.000000Z",
      "updated_at": "2024-10-22T09:05:28.000000Z"
    }
  },]


  useEffect(() => {
    if (data) {
      setProjectList(data)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCrawling = (item) => {
    localStorage.setItem("seo_audit_available", item?.seo_status);
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', btoa(item?.title));
    navigate(`/demo/project/${btoa(item?.id)}/seo-audit`);
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url));
    } else {
      localStorage.removeItem('project_name');
    }
    if (item?.seo_status == 2) {
      localStorage.setItem("menu_item", 'seo-audit');
      localStorage.setItem('pages_crawled', item?.project_seo_audit?.pages_crawled_count);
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
      dataField: 'seo_status',
      text: 'Pages Crawled',
      hidden: parsedArrayList?.seo_status === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <span className='crawling-status'>
              {(item?.seo_status == 0 || item?.seo_status == 4) ? <span className='connect-link' onClick={() => handleShow(item)}>Connect <img src={require('../../../assets/images/connect-plane.png')} alt="" /></span> : item?.seo_status == 1 || item?.seo_status == 3 ? <span className='crawling-process'>{item?.seo_status == 1 ? 'Crawling...' : item?.seo_status == 3 ? 'ReCrawling...' : ''} <img src={require('../../../assets/images/plane-takeoff.webp')} alt="" /></span> : item?.seo_status == 2 ? <span>{item?.project_seo_audit ? item?.project_seo_audit?.pages_crawled_count : '0'} / {item?.seo_limit ? item?.seo_limit : '0'}</span> : ''}
            </span>
            {item?.seo_status == 4 ? <span className='failed-status'>something went wrong, please try again</span> : ''}
          </>
        )
      }
    },
    {
      dataField: 'onpage_score_avg',
      text: 'Site Health',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.onpage_score_avg === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.project_seo_audit?.onpage_score_avg ? <>{item?.project_seo_audit?.onpage_score_avg?.toFixed(2)} %</> : '-'} </>
        )
      }
    },
    {
      dataField: 'total_errors',
      text: 'Errors',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_errors === true ? true : false,
      formatter: (_, item) => {
        return (
          <> {item?.total_errors ? formatCash(item?.total_errors) : '-'} </>
        )
      }
    },
    {
      dataField: 'total_warnings',
      text: 'Warnings',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_warnings === true ? true : false,
      formatter: (_, item) => {
        return (
          <> {item?.total_warnings ? formatCash(item?.total_warnings) : '-'} </>
        )
      }
    },
    {
      dataField: 'project_seo_audit',
      text: 'Last Update',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.project_seo_audit === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            {item?.project_seo_audit ? <>
              {formatTimeAgo(item?.project_seo_audit?.updated_at)}
            </> : '-'}
          </>
        )
      }
    },
    {
      dataField: 'crawlability',
      text: 'Crawlability',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.crawlability === false ? false : true,
      formatter: (_, item) => {
        return (
          <> - </>
        )
      }
    },
    {
      dataField: 'link',
      text: 'HTTPS',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.link === false ? false : true,
      formatter: (_, item) => {
        return (
          <> - </>
        )
      }
    },

  ];

  const selectRow = {
    mode: "checkbox",
  };

  const tableId = 'audit_list';
  const { pagination } = TablePagination(projectList, tableId, 10);

  const sortedItems = [...projectList]?.sort((a, b) => {
    if (a.project_seo_audit && !b.project_seo_audit) return -1;
    if (!a.project_seo_audit && b.project_seo_audit) return 1;
    return 0;
  });
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={sortedItems || []}
        columns={columns}
        search
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <h5 className='mb-0'>Website Audit</h5>
                <div className='searchbar-block ms-auto'>
                  <SearchBar {...props.searchProps} />
                </div>
                <div className='download-column-block'>
                  <CommonExportData
                    csvdata={projectList || []}
                    modifier={modifyExportAuditDashboard}
                    pageName="audit"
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
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered>
        <div className="modal-header ghead">
          <h5 className="modal-title">Connect Site Audit</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <AuditCrawlingPopup
            projectItem={projectItem}
            setShow={setShow}
            audit_page={true}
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

export default AuditDashboardPage