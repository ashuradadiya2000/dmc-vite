import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Dropdown, Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Link, useParams } from 'react-router-dom';
import CustomTable from '../../../components/table';
import { GetInquiryStatusList, InquiryDelete, InquiryList } from '../../../services/crm';
import InquiryDatePicker from './datepicker';
import TablePagination from '../../../components/table/table-pagination';
import CustomToggleList from '../../../components/table/custom-toggle-list';
import DeleteModal from '../../../components/common-modal/delete-modal';
import StatusCard from './component/statusCard';
import StatusTypeSelector from './component/statusSelect';
import { useDispatch, useSelector } from 'react-redux';
import { INQUIRY_STATUS_LIST } from '../../../redux/constants/actionTypes';
import ReadMore from '../../../components/read-more';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import AddInquiryModal from './component/Add-Inquiry';
import UpdateInquiryModal from './component/UpdateInquiry';
import ExportTableData from '../../../components/common-table';
import usePermission from '../../../helper/usePermission';
import PageTopheader from '../../../components/connection-card/top-header';
import { InquiryIcons } from '../../../components/icons/icons';
import { BreadcrumbList, CreateProjectBtn, errorToast, ProjectSettingBtn, safeAtob } from '../../../helper';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../components/project-user-modal';

const InquiryTable = () => {
  const { id } = useParams();
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false);
  const [inquiry, setInquiry] = useState([]);
  const [allInquiries, setAllInquiries] = useState([]);
  let start = moment().subtract(90, "days").toLocaleString();
  // let end = moment().subtract(1, "day").toLocaleString();
  const [selectedDate, setSelectedDate] = useState({ start: moment(new Date(start)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteItem, setDeleteItem] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [statusCounts, setStatusCounts] = useState({});
  const storedArrayList = localStorage.getItem('inquiry-page-section');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const [updateInquiry, setUpdateInquiry] = useState(false);
  const [inquiryItem, setInquiryItem] = useState('');
  const [showExport, setShowExport] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  const handleUpdateInquiryClose = () => {
    setUpdateInquiry(false);
    setInquiryItem('');
  }
  const handleUpdateInquiryShow = (item) => {
    if (hasPermissions(['inquiry'])) {
      setInquiryItem(item);
      setUpdateInquiry(true);
    }
  }
  const fetchInquiryList = async () => {
    setLoading(true);
    try {
      const startDate = moment(selectedDate.start).format('YYYY-MM-DD');
      const endDate = moment(selectedDate.end).format('YYYY-MM-DD');
      const { data, status } = await InquiryList(atob(id), startDate, endDate);
      if (status === 200) {
        const inquiries = data?.data || [];
        setInquiry(inquiries);
        setAllInquiries(inquiries);
        const countsStatus = inquiries.reduce((counts, inquiry) => {
          const status = inquiry.status;
          counts[status] = (counts[status] || 0) + 1;
          return counts;
        }, {});
        setStatusCounts(countsStatus)
      }
    } catch (error) {
      errorToast(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiryStatusList();
  }, [selectedDate, id]);

  const fetchInquiryStatusList = async () => {
    try {
      const { data, status } = await GetInquiryStatusList();
      if (status === 200) {
        dispatch({ type: INQUIRY_STATUS_LIST, payload: data?.data });
        fetchInquiryList()
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleShowDeleteModal = (item) => {
    if (hasPermissions(['inquiry'])) {
      setDeleteItem(item);
      setShowDelete(true);
    }
  };

  const handleCloseDeletePlan = () => {
    setDeleteItem('');
    setShowDelete(false);
  }

  const handleDeleteInquiry = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await InquiryDelete(deleteItem?.id);
      if (status === 200) {
        await fetchInquiryList(data?.data);
        setShowDelete(false);
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

      errorToast(error);
    }
  }

  const handleSelecteStatusCard = (label) => {
    const statusLabel = label.toLowerCase().replace(' ', '_')
    setSelectedStatuses((prevStatuses) => {
      const newStatuses = prevStatuses.includes(statusLabel)
        ? prevStatuses.filter((status) => status !== statusLabel.toLowerCase().replace(' ', '_'))
        : [...prevStatuses, statusLabel];

      const filteredInquiries = newStatuses.length
        ? allInquiries.filter((inquiry) => newStatuses.includes(inquiry.status))
        : allInquiries;

      setInquiry(filteredInquiries);

      return newStatuses;
    });
  }

  const handleClearStatuses = () => {
    setSelectedStatuses([]);
    setInquiry(allInquiries);
  };

  const columns = [
    {
      dataField: 'id',
      text: 'NO.',
      hidden: parsedArrayList?.id === true ? true : false,
      formatter: (e, item, index) => index + 1,
    },
    {
      dataField: 'created_at',
      hidden: parsedArrayList?.created_at === true ? true : false,
      text: 'Date',
      formatter: (_, item) => {
        return (
          item?.created_at ? <div style={{ cursor: 'pointer' }} className='text-nowrap inquiry-date' onClick={() => handleUpdateInquiryShow(item)}>{moment(item?.created_at).format('Do MMMM, YYYY')}<br />{moment(item?.created_at).format('hh:mm:ss A')} </div> : '-'
        )
      },
    },
    {
      dataField: 'name',
      hidden: parsedArrayList?.name === true ? true : false,
      text: 'Name',
      classes: 'white-space',
      formatter: (_, item) => {
        return (
          item?.name ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.name} </div> : '-'
        )
      },
    },
    {
      dataField: 'email',
      hidden: parsedArrayList?.email === true ? true : false,
      text: 'Email ID',
      formatter: (_, item) => {
        return (
          item?.email ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.email} </div> : '-'
        )
      },
    },
    {
      dataField: 'mobile',
      hidden: parsedArrayList?.mobile === true ? true : false,
      text: 'Phone No.',
      formatter: (_, item) => {
        return (
          item?.mobile ? <span style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.mobile} </span> : '-'
        )
      },
    },
    {
      dataField: 'url',
      hidden: parsedArrayList?.url === true ? true : false,
      text: 'Website URL',
      formatter: (_, item) => {
        return (
          <>
            <span className='url'>
              <span className='blue text-lowercase' onClick={() => handleUpdateInquiryShow(item)}>{item?.url?.length > 30 ? `${item?.url.slice(0, 30)}...` : item?.url}</span>
              {item?.url ? <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }} className='ms-1'>
                <i className="ri-link"></i>
              </Link> : '-'}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'company_name',
      hidden: parsedArrayList?.company_name === true ? true : false,
      text: 'Company Name',
      classes: 'white-space',
      formatter: (_, item) => {
        return (
          item?.company_name ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.company_name} </div> : '-'
        )
      },
    },
    {
      dataField: 'how_did_you_hear',
      hidden: parsedArrayList?.how_did_you_hear === true ? true : false,
      text: 'How Did You Hear',
      classes: 'white-space',
      formatter: (_, item) => {
        return (
          item?.how_did_you_hear ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.how_did_you_hear} </div> : '-'
        )
      },
    },
    {
      dataField: 'service',
      hidden: parsedArrayList?.service === true ? true : false,
      text: 'Service / Product',
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.service ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.service} </div> : '-'
        )
      },
    },
    {
      dataField: 'budget',
      hidden: parsedArrayList?.budget === true ? true : false,
      text: 'Budget',
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.budget ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.budget} </div> : '-'
        )
      },
    },
    {
      dataField: 'address',
      hidden: parsedArrayList?.address === true ? true : false,
      text: 'Address',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      formatter: (_, item) => {
        return (
          item?.address ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}><ReadMore text={item?.address} maxLength={30} /> </div> : '-'
        )
      },
    },
    {
      dataField: 'location',
      hidden: parsedArrayList?.location === true ? true : false,
      text: 'Location',
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.location ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.location} </div> : '-'
        )
      },
    },
    {
      dataField: 'postcode',
      hidden: parsedArrayList?.postcode === true ? true : false,
      text: 'Postcode',
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.postcode ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.postcode} </div> : '-'
        )
      },
    },
    {
      dataField: 'message',
      hidden: parsedArrayList?.message === true ? true : false,
      text: 'Message',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      formatter: (_, item) => {
        return (
          item?.message ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}><ReadMore text={item?.message} maxLength={30} /> </div> : '-'
        )
      },
    },
    {
      dataField: 'page_url',
      hidden: parsedArrayList?.page_url === true ? true : false,
      text: 'Page URL',
      formatter: (_, item) => {
        return (
          <>
            <span className='url' onClick={() => handleUpdateInquiryShow(item)}>
              <span className='blue'>{item?.page_url?.length > 30 ? `${item?.page_url.slice(0, 30)}...` : item?.page_url}</span>
              {item?.page_url ? <Link to={item?.page_url} target='_blank' style={{ cursor: "pointer" }}>
                <i className="ri-link"></i>
              </Link> : ''}
            </span>
          </>
        )
      },
    },
    {
      dataField: 'deal_amount',
      hidden: parsedArrayList?.deal_amount === true ? true : false,
      text: 'deal Amount',
      headerStyle: () => {
        return { minWidth: '100px', width: '100px' };
      },
      formatter: (_, item) => {
        return (
          item?.deal_amount ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}>{item?.deal_amount} </div> : '-'
        )
      },
    },
    {
      dataField: 'comment',
      hidden: parsedArrayList?.comment === true ? true : false,
      text: 'comment',
      headerStyle: () => {
        return { minWidth: '200px', width: '200px' };
      },
      formatter: (_, item) => {
        return (
          item?.comment ? <div style={{ cursor: 'pointer' }} onClick={() => handleUpdateInquiryShow(item)}><ReadMore text={item?.comment} maxLength={30} /> </div> : '-'
        )
      },
    },
    {
      dataField: 'status',
      hidden: parsedArrayList?.status === true ? true : false,
      text: 'Status',
      formatter: (_, row) => {
        return <StatusTypeSelector selected={row?.status} rowId={row?.id} fetchInquiryList={fetchInquiryList} />
      },
    },
    {
      dataField: '',
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex project-btn">
            <button className="me-2 p-1 text-primary" disabled={!hasPermissions(['inquiry'])} style={{ border: 0 }} onClick={() => handleUpdateInquiryShow(item)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className={"text-danger p-1"} disabled={!hasPermissions(['inquiry'])} onClick={() => handleShowDeleteModal(item)} style={{ border: 0 }} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
      headerStyle: { width: 170, minWidth: 170 },
    },
  ];

  const tableId = 'inquiry-page-section';
  const { pagination } = TablePagination(inquiry, tableId, 10);
  const project_name = atob(localStorage.getItem('project_name'));
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  return (
    <div className='inquiry-main-wrap'>
      <div className='title-list-block mb-2'>
        <BreadcrumbList
          className='mb-0'
          pageName="Inquiry"
          color="#06C2D3"
        />
        <CreateProjectBtn handleShow={setShowAdd} className="ms-auto"/>
        <ProjectSettingBtn handleShow={setCreateProject} />
      </div>
      <PageTopheader
        urlName={project_title}
        projectName={project_name}
        bgColor="#06C2D3"
        pageName={<h5><strong>Inquiry</strong></h5>}
        iconName={<InquiryIcons />}
      />
      <div className='title-list-block d-flex'>
        <ExportTableData
          csvdata={inquiry}
          showExport={showExport}
          setShowExport={setShowExport}
          page_name="inquiry"
        />
        {selectedStatuses?.length > 0 &&
          <button onClick={handleClearStatuses} className="btn btn-sm btn-danger white-space"> Clear Filters </button>
        }
      </div>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={inquiry || []}
        columns={columns}
        columnToggle
      >
        {
          props => (
            <>
              <div className='title-list-block flex-wrap'>
                <div className="filters-wrap">
                  <div className="status-container">
                    <StatusCard label="All Inquiry" count={statusCounts?.all_inquiry || 0} color="#2d023b" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="all-inquiry.png" />
                    <StatusCard label="Qualified" count={statusCounts?.qualified || 0} color="#0080ff" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="qualified.png" />
                    <StatusCard label="Prospect" count={statusCounts?.prospect || 0} color="#d6b105" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="prospect.png" />
                    <StatusCard label="Deal" count={statusCounts?.deal || 0} color="#34b15b" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="deal.png" />
                    <StatusCard label="Unqualified" count={statusCounts?.unqualified || 0} color="#7d7d7d" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="unqualified.png" />
                    <StatusCard label="Lost Deal" count={statusCounts?.lost_deal || 0} color="#e95656" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="lost-deal.png" />
                    <StatusCard label="Junk" count={statusCounts?.junk || 0} color="#d96d33" selectedStatus={selectedStatuses} handleClick={handleSelecteStatusCard} image="junk.png" />
                  </div>
                </div>
                <InquiryDatePicker
                  defaultDates={selectedDate}
                  callback={(start, end, _, periodvalue) => {
                    setSelectedDate({ start, end });
                  }}
                />
                <div className='title-list-block d-flex mb-0'>
                  <AddInquiryModal refetch={fetchInquiryList} />
                  <Dropdown className="status-dropdown text-end" autoClose="outside">
                    <Dropdown.Toggle id="analytics-dropdown" className='btn-sm' disabled={inquiry?.length === 0}><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                    <Dropdown.Menu className='analytics-dropdown-menu'>
                      <CustomToggleList
                        {...props.columnToggleProps}
                        tableId={tableId}
                        initialHiddenColumns={[]}
                      />
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={inquiry?.length > 10 ? pagination : ''}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
      <DeleteModal
        show={showDelete}
        onHide={handleCloseDeletePlan}
        btnComponent={<button type="button" onClick={handleDeleteInquiry} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <Modal show={updateInquiry} size="xl" onHide={handleUpdateInquiryClose} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title"> Update Inquiry Form </h5>
          <button type="button" className="btn-close" onClick={handleUpdateInquiryClose}></button>
        </div>
        <UpdateInquiryModal fetchInquiryList={fetchInquiryList} itemId={inquiryItem?.id} handleClose={handleUpdateInquiryClose} />
      </Modal>
      <ProjectSettingModal
        updateItem={{ id: atob(id) }}
        handleClose={() => setCreateProject(false)}
        show={createProject}
      />
      <ProjectUserModal
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        userModalShow={userModalOpen}
        setUserModalShow={setUserModalOpen}
      />
    </div>
  );
};

export default InquiryTable;
