import React, { useEffect, useState } from 'react'
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useNavigate } from 'react-router-dom';
import CustomTable from '../../components/table';
import TablePagination from '../../components/table/table-pagination';
import { AuditProjectList } from '../../services/website-audit';
import { Dropdown, Modal } from 'react-bootstrap';
import AuditCrawlingPopup from './audit-crawling-popup';
import CustomToggleList from '../../components/table/custom-toggle-list';
import { AddProjectBtn, CommonSearchBar, errorToast, formatCash, formatTimeAgo, getPagination, modifyExportAuditDashboard, safeBtoa, UrlTooltip } from '../../helper';
import { useSelector } from 'react-redux';
import DashboardAddProject from '../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import SeoExpiredCard from '../../components/expired-card/seo-card';
import CommonExportData from '../../components/export-alldashboard';

const AuditDashboardPage = () => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const [loading, setLoading] = useState(false);
  const [projectList, setProjectList] = useState([]);
  const [projectItem, setProjectItem] = useState("");
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const storedArrayList = localStorage.getItem('audit_list');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const website_audit = localStorage.getItem('website_audit');
  const [recrawlStatus, setRecrawlStatus] = useState(false);

  const handleCloseAdd = () => {
    localStorage.removeItem('project_name');
    localStorage.removeItem('table_name');
    setShowAdd(false)
  };
  const [userModalShow, setUserModalShow] = useState(false);

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
    setProjectItem("");
  };

  const handleShow = (item, key) => {
    setProjectItem(item);
    if (key) {
      setRecrawlStatus(true);
    }
    if (item?.url) {
      localStorage.setItem('project_name', btoa(item?.url))
      localStorage.setItem('table_name', btoa(item?.id));
      localStorage.setItem('project_title', safeBtoa(item?.title));
      localStorage.setItem('pages_crawled', item?.project_seo_audit?.pages_crawled_count);
    } else if (item?.url === null) {
      ['table_name', 'project_name', 'pages_crawled']?.forEach(key => localStorage.removeItem(key));
    }
    setShow(true);
  };

  useEffect(() => {
    if (website_audit === 'true') {
      AuditProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'seo');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdated, website_audit]);

  const AuditProjectDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditProjectList();
      if (status === 200) {
        const sortData = data?.data?.sort((a, b) => {
          if (b?.seo_status === 2 && a?.seo_status !== 2) return 1;
          if (a?.seo_status === 2 && b?.seo_status !== 2) return -1;
          return 0;
        });
        setProjectList(sortData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  const handleComplete = (item) => {
    localStorage.setItem("seo_audit_available", item?.seo_status);
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    navigate(`/project/${btoa(item?.id)}/seo-audit`);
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
      classes: "ps-3",
      headerClasses: "ps-3",
      hidden: parsedArrayList?.title === true ? true : false,
      sort: true,
      formatter: (_, item) => {
        return (
          <>
            <UrlTooltip value={item?.url} title={item?.title} onClick={() => handleComplete(item)} />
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
              {(item?.seo_status == 0 || item?.seo_status == 4) ? <button className='connect-link' disabled={!userPermissions.includes('website_audit')} onClick={() => handleShow(item)}>Connect <img src={require('../../assets/images/connect-plane.png')} alt="" /></button> : item?.seo_status == 1 || item?.seo_status == 3 ? <span className='crawling-process'>{item?.seo_status == 1 ? 'Crawling...' : item?.seo_status == 3 ? 'ReCrawling...' : ''} <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : item?.seo_status == 2 ? <span>{item?.project_seo_audit ? item?.project_seo_audit?.pages_crawled_count : '0'} / {item?.seo_limit ? item?.seo_limit : '0'}</span> : ''}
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
          <>-</>
        )
      }
    },
    {
      dataField: 'id',
      text: 'Action',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.seo_status == 2 ? <span className='crawling-process' style={{ cursor: "pointer" }} disabled={!userPermissions.includes('website_audit')} onClick={() => handleShow(item, "recrawl")}>Re-Crawl <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : '-'} </>
        )
      }
    },
  ];

  const tableId = 'audit_list';
  const { pagination } = TablePagination(projectList, tableId, 10);

  return (
    <>
      {website_audit === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Website Audit</h5>
        </div>
        <SeoExpiredCard />
      </> : <>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={projectList || []}
          columns={columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block'>
                  <h5 className='mb-0'>Website Audit</h5>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <div className='download-column-block'>
                    <CommonExportData
                      csvdata={projectList || []}
                      modifier={modifyExportAuditDashboard}
                      pageName="audit"
                    />
                    <AddProjectBtn onClick={handleShowAdd} />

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
                <div className="gtable audit-table-list keyword-table-block">
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(projectList, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
        <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered>
          <div className="modal-header ghead">
            <h5 className="modal-title">{recrawlStatus ? 'Recrawl' : 'Connect'}Site Audit</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <AuditCrawlingPopup
              projectItem={projectItem}
              setShow={setShow}
              AuditProjectDetails={AuditProjectDetails}
              audit_page={true}
              recrawlStatus={recrawlStatus}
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
              <DashboardAddProject setIsUpdated={setIsUpdated} setShowAdd={setShowAdd} setProjectItem={setProjectItem} setUserModalShow={setUserModalShow} audit_page={true} setShow={setShow} />
            </div>
          </>
        </Modal>
        {showAdd && <UserDashboardAssignProject
          setUserModalShow={setUserModalShow}
          userModalShow={userModalShow}
          audit_page={true}
          handleShow={handleShow}
          setShowAdd={setShowAdd}
          setShow={setShow}
        />}
      </>}
    </>
  )
}

export default AuditDashboardPage