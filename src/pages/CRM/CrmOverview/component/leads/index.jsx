import React, { useEffect, useState } from 'react'
import TablePagination from '../../../../../components/table/table-pagination';
import { getPagination } from '../../../../../helper';
import CustomTable from '../../../../../components/table';
import { useNavigate, useParams } from 'react-router-dom';
import { EditLayoutIcon } from '../../../../../components/icons/icons';
import PreviewModal from './preview-modal';

const LeadsTab = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setShow(false);
  };

  const handleShow = () => {
    setShow(true);
  };

  const handleAddLead = () => {
    navigate(`/project/${id}/add-lead`)
  };
  const handleEditLayout = () => {
    navigate(`/project/${id}/edit-page-layout`)
  };

  const dataList = [
    { id: "1", created: '5/27/15', name: 'John joe', activity: 'July 6', label: 'HOT', url: 'https://alaris.com', email: "jessica.hanson@example.com", mobile: "+919619000633", source: "Social Media" },
    { id: "2", created: '5/27/15', name: 'John joe', activity: 'July 6', label: 'HOT', url: 'https://alaris.com', email: "jessica.hanson@example.com", mobile: "+919619000633", source: "Social Media" },
    { id: "3", created: '5/27/15', name: 'John joe', activity: 'July 6', label: 'HOT', url: 'https://alaris.com', email: "jessica.hanson@example.com", mobile: "+919619000633", source: "Social Media" },
    { id: "4", created: '5/27/15', name: 'John joe', activity: 'July 6', label: 'HOT', url: 'https://alaris.com', email: "jessica.hanson@example.com", mobile: "+919619000633", source: "Social Media" },
    { id: "5", created: '5/27/15', name: 'John joe', activity: 'July 6', label: 'HOT', url: 'https://alaris.com', email: "jessica.hanson@example.com", mobile: "+919619000633", source: "Social Media" }
  ]

  const columns = [
    {
      dataField: 'created',
      text: 'Lead Created',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.created ? item?.created : '-'}</span>
        )
      },
    },
    {
      dataField: 'name',
      text: 'Lead Name',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap' style={{ cursor: "pointer" }} onClick={handleShow}>{item?.name ? item?.name : '-'}</span>
        )
      },
    },
    {
      dataField: 'activity',
      text: 'Next Activity',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap' style={{ cursor: "pointer" }} onClick={handleShow}>{item?.activity ? item?.activity : '-'}</span>
        )
      },
    },
    {
      dataField: 'label',
      text: 'Lead Label',
      formatter: (_, item) => {
        return (
          <>{item?.label ? <span className='label-block'>{item?.label}</span> : '-'}</>
        )
      },
    },
    {
      dataField: 'url',
      text: 'Company Website',
      formatter: (_, item) => {
        return (
          <>{item?.url ? item?.url : '-'}</>
        )
      },
    },
    {
      dataField: 'email',
      text: 'Contact E-mail',
      formatter: (_, item) => {
        return (
          <>{item?.email ? item?.email : '-'}</>
        )
      },
    },
    {
      dataField: 'mobile',
      text: 'Mobile',
      formatter: (_, item) => {
        return (
          <>{item?.mobile ? item?.mobile : '-'}</>
        )
      },
    },
    {
      dataField: 'source',
      text: 'Lead Source',
      formatter: (_, item) => {
        return (
          <>{item?.source ? item?.source : '-'}</>
        )
      },
    },
    {
      dataField: 'id',
      text: '',
      formatter: (_, item) => {
        return (
          <div className="dropdown more-dropdown-menu">
            <button className="p-1 text-primary dropdown-toggle" style={{ border: 0 }} type="button" id={item?.id} data-bs-toggle="dropdown" aria-expanded="false">
              <div className='actions-btn'><i className="ri-more-2-fill"></i></div>
            </button>
            <ul className="dropdown-menu" aria-labelledby={item?.id}>
              <li className="dropdown-item">Delete</li>
              <li className="dropdown-item">Archive</li>
            </ul>
          </div>
        )
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",
    style: { backgroundColor: '#F9FAFC' },
  };

  const tableId = 'leads_table';
  const { pagination } = TablePagination(dataList, tableId, 10);

  useEffect(() => {
    if (show) {
      document.body.classList.add('crm-modal-open');
    } else {
      document.body.classList.remove('crm-modal-open');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);
  return (
    <>
      <div className='leads-tab-section'>
        <div className='card'>
          <div className='title-list-block'>
            <div>
              <h3 className='mb-1'>Leads</h3>
              <div className='sort-dec'>Lorem ipsum doc lor set amet.</div>
            </div>
            <button className='btn btn-primary btn-sm rounded-3 ms-auto' onClick={handleAddLead}><i className="ri-add-line align-middle me-2 font-size-18"></i>Add leads</button>
          </div>
          <div className="gtable">
            <CustomTable
              bootstrap4
              keyField="id"
              data={dataList || []}
              columns={columns}
              selectRow={selectRow}
              pagination={getPagination(dataList, pagination)}
              loading={loading}
            />
          </div>
        </div>
      </div>
      <div className={`edit-lead-modal sidebar-modal-block ${show ? 'is_open' : ''}`}>
        <div className="modal-header">
          <h5 className="modal-title"><i className="ri-arrow-left-line" onClick={handleClose}></i>Lead Preview</h5>
          <button className="btn btn-primary btn-sm ms-auto rounded-3 gap-2" onClick={handleEditLayout}><EditLayoutIcon />Edit Page Layout</button>
        </div>
        <PreviewModal />
      </div>
      {show ? <div className='bg-overly crm-overly'></div> : ''}
    </>
  )
}

export default LeadsTab