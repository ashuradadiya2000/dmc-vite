import React, { useEffect, useState } from 'react'
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useNavigate } from 'react-router-dom';
import CustomTable from '../../components/table';
import TablePagination from '../../components/table/table-pagination';
import { Dropdown, Modal, } from 'react-bootstrap';
import CustomToggleList from '../../components/table/custom-toggle-list';
import { AddProjectBtn, CommonSearchBar, errorToast, getPagination, isArrayValid, modifyExportbacklinkDashboard, safeBtoa, sortDataAlphabetically, UrlTooltip } from '../../helper';
import { useSelector } from 'react-redux';
import DashboardAddProject from '../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../components/dashbord-add-project/user-assign-project';
import { getAllProjectList } from '../../services/projects';
import { GetDashboardList } from '../../services/backlink';
import moment from 'moment';
import BacklinkCrawlingPopup from './crawling-popup';
import SeoExpiredCard from '../../components/expired-card/seo-card';
import CommonExportData from '../../components/export-alldashboard';

const BacklinkDashboardPage = () => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const [loading, setLoading] = useState(false);
  const [projectItem, setProjectItem] = useState("");
  const [show, setShow] = useState(false);
  const storedArrayList = localStorage.getItem('backlink_list');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const backlink_expiry = localStorage.getItem('backlink_expiry');
  const [recrawlStatus, setRecrawlStatus] = useState(false);
  const handleClose = () => {
    ["project_name", "table_name"]?.forEach(key => localStorage.removeItem(key));
    setShow(false)
  }
  const handleCloseAdd = () => {
    ["project_name", "table_name"]?.forEach(key => localStorage.removeItem(key));
    setShowAdd(false)
  };
  const [userModalShow, setUserModalShow] = useState(false);

  const handleShowAdd = () => {
    setShowAdd(true);
    setProjectItem("");
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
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
    } else if (item?.url === null) {
      ["project_name", "table_name", "pages_crawled"]?.forEach(key => localStorage.removeItem(key));
    }
    setShow(true);
  };

  useEffect(() => {
    if (backlink_expiry === 'true') {
      getAllProject();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'seo');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdated, backlink_expiry]);

  const getAllProject = async () => {
    try {
      setLoading(true);
      const { data, status } = await getAllProjectList();
      if (status === 200) {
        fetchBacklinkData(data?.data)
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const mergeData = (newData, oldData) => {
    const updatedOldData = oldData?.map(oldItem => {
      const newItem = newData?.find(newItem => newItem?.project_id === oldItem?.id);
      return newItem ? { ...oldItem, ...newItem } : oldItem;
    });
    return updatedOldData;
  };

  const fetchBacklinkData = async (list) => {
    if (list) {
      setDataLoading(true);
      try {
        const projectIds = list?.map(item => item?.id);
        const payload = {
          project_ids: projectIds,
        }
        const { data, status } = await GetDashboardList(payload);
        if (status === 200) {
          const arrList = isArrayValid(data?.data)?.map(item => ({
            backlink_status: parseInt(item?.status),
            ...item
          }));
          const updatedList = mergeData(arrList, list);
          const sorted = sortDataAlphabetically(updatedList, 'title', 'asc');
          const sortedData = sorted?.sort((a, b) => {
            if (a?.status == 1 && !b?.status == 1) {
              return -1;
            }
            if (!a?.status == 1 && b?.status == 1) {
              return 1;
            }
            return 0;
          });
          setProjectAllData(sortedData);
        }
        setDataLoading(false);
      } catch (error) {
        setProjectAllData(list);
        setDataLoading(false);

        errorToast(error);
      }
    }
  };

  const handleComplete = (item) => {
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    localStorage.removeItem("backlink_status");
    navigate(`/project/${btoa(item?.id)}/backlink`);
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
      dataField: 'total_collected_item_count',
      text: 'Ref Page',
      headerStyle: () => {
        return { minWidth: 150 };
      },
      hidden: parsedArrayList?.total_collected_item_count === true ? true : false,
      formatter: (_, item) => {
        return (
          <span className='crawling-status custom-tooltip'>
            {item?.backlink_status == 1 ? item?.total_collected_item_count : item?.backlink_status == 2 ? <span className='crawling-process'>Fetching... <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : <button className='connect-link' disabled={!userPermissions.includes('backlinks')} onClick={() => handleShow(item)}>Connect <img src={require('../../assets/images/connect-plane.png')} alt="" /></button>}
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
              {moment(item?.updated_at)?.format("YYYY-MM-DD")}
            </> : '-'}
          </>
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
          <>{item?.backlink_status == 1 ? <span className='crawling-process' style={{ cursor: "pointer" }} disabled={!userPermissions.includes('backlinks')} onClick={() => handleShow(item, "recrawl")}>Re-Crawl <img src={require('../../assets/images/plane-takeoff.webp')} alt="" /></span> : '-'}</>
        )
      }
    },
  ];

  const tableId = 'backlink_list';
  const { pagination } = TablePagination(projectAllData, tableId, 10);

  return (
    <>
      {backlink_expiry === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Backlink</h5>
        </div>
        <SeoExpiredCard />
      </> : <>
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
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto"/>
                  <div className='download-column-block'>
                    <CommonExportData
                      csvdata={projectAllData || []}
                      modifier={modifyExportbacklinkDashboard}
                      pageName="backlink"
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
                    pagination={getPagination(projectAllData, pagination)}
                    loading={loading || dataLoading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </>}
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">{recrawlStatus ? 'Recrawl' : ''} Backlink Analysis</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <BacklinkCrawlingPopup
            setShow={setShow}
            projectItem={projectItem}
            setIsUpdated={setIsUpdated}
            setShowAdd={setShowAdd}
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
    </>
  )
}

export default BacklinkDashboardPage