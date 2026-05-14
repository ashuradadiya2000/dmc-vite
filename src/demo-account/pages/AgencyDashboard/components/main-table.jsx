import React, { useState } from 'react'
import CustomTable from '../../../../components/table';
import CustomToggleList from '../../../../components/table/custom-toggle-list';
import { Dropdown, Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import ToolkitProvider, { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import TablePagination from '../../../../components/table/table-pagination';
import { Link } from 'react-router-dom';
import { DownloadIcon } from '../../../../components/icons/icons';
import { getFaviconUrl, getPagination, isArrayValid } from '../../../../helper';
import ProjectSettingModal from './project-setting';
import { projectDataList } from '../../All-Projects/data';

const MainTable = () => {
  const { SearchBar } = Search;
  const [loading, setLoading] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const storedArrayList = localStorage.getItem('agency_table');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [show, setShow] = useState(false);
  const [projectRow, setProjectRow] = useState('');
  const handleClose = () => setShow(false);
  const handleShow = (item) => {
    setShow(true);
    setProjectRow(item);
  }

  const columns = [
    {
      dataField: 'id',
      text: 'Sr no.',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      headerStyle: { width: 40, minWidth: 40 },
      formatter: (_, item, index) => {
        return (
          <>{index + 1}</>
        )
      }
    },
    {
      dataField: 'title',
      text: 'Company Name',
      hidden: parsedArrayList?.title === true ? true : false,
      formatter: (_, item) => {
        return (
          <><span className='agency-url'>
            <span>{item?.url && <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />} {item?.title}</span>
            {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip ms-1'>
              <i className="ri-link"></i>
              <span className="hover-tooltip">{item?.url}</span>
            </Link> : ''}
          </span>
          </>
        )
      }
    },
    {
      dataField: 'labels',
      text: 'Labels',
      hidden: parsedArrayList?.labels === true ? true : false,
      formatter: (_, item) => {
        return (
          <div className='labels-wrapper'>
            <div className='labels-block'>
              {isArrayValid(item?.labels)?.map((item, i) => {
                return (
                  <span style={{ '--bgcolor': item }}></span>
                )
              })}
            </div>
            <button className='add-btn'><i className="ri-add-line"></i></button>
          </div>
        )
      }
    },
    {
      dataField: 'se_progress',
      text: 'SEO Progress',
      hidden: parsedArrayList?.se_progress === true ? true : false,
      formatter: (_, item) => {
        return (
          <>
            <div className='text-nowrap'>
              <div className="progress table-progress me-2">
                <div className="progress-bar positive" role="progressbar" style={{ width: `${item?.se_progress}%`, backgroundColor: `#5BD982`, }} aria-valuenow={item?.se_progress} aria-valuemin="0" aria-valuemax="100" ></div>
              </div>
              {item?.se_progress ? item?.se_progress : 0}%
            </div></>
        )
      }
    },
    {
      dataField: 'services',
      text: 'services',
      hidden: parsedArrayList?.services === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.services ? item?.services : '-'}</>
        )
      }
    },
    {
      dataField: 'top_position_keyword',
      text: 'Top 5 Keywords',
      hidden: parsedArrayList?.top_position_keyword === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.top_position_keyword ? item?.top_position_keyword : '-'}</>
        )
      }
    },
    {
      dataField: 'organicTraffic',
      text: 'Organic Traffic',
      hidden: parsedArrayList?.organicTraffic === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.organicTraffic ? item?.organicTraffic : '-'}</>
        )
      }
    },
    {
      dataField: 'paidTraffic',
      text: 'Paid Traffic',
      hidden: parsedArrayList?.paidTraffic === true ? true : false,
      formatter: (_, item) => {
        return (
          <>{item?.paidTraffic ? item?.paidTraffic : '-'}</>
        )
      }
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className='me-2 p-1 text-primary' style={{ border: 0 }} onClick={() => handleShow(item)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className='text-danger p-1' style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        )
      }
    },
  ];

  const tableId = 'blog-list';
  const { pagination } = TablePagination(projectDataList, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={projectDataList || []}
        columns={columns}
        columnToggle
        search
      >
        {
          props => (
            <>
              <div className='title-list-block flex-wrap'>
                <h5 className='mb-0'>Project</h5>
                <div className='searchbar-block ms-auto'>
                  <SearchBar
                    {...props.searchProps}
                  />
                </div>
                <div className='download-column-block'>
                  <button className='btn btn-primary btn-sm dashboard-export-btn'>
                    <DownloadIcon fillColor="#ffffff" />
                  </button>
                  <button className='btn btn-yellow btn-sm project-btn' disabled={!userPermissions?.includes('add_project')}><i className="ri-add-line align-middle me-2"></i>Add Project</button>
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
              <div className="gtable agency-table">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(projectDataList, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>

      <Modal
        className='agency-setup-project'
        size='xl'
        show={show}
        onHide={handleClose}
        centered
        keyboard={false}
        backdrop="static"
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Client Profile</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <ProjectSettingModal
              updateItem={projectRow}
            />
          </div>
        </>
      </Modal>
    </>
  )
}

export default MainTable
