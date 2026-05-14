import React, { useEffect, useState } from 'react'
import TablePagination from '../../../../../components/table/table-pagination';
import { getPagination } from '../../../../../helper';
import CustomTable from '../../../../../components/table';
import { useNavigate, useParams } from 'react-router-dom';
import DealPreviewModal from './preview-modal';
import { EditLayoutIcon } from '../../../../../components/icons/icons';

const DealsTab = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
  };
  const handleShow = () => {
    setShow(true);
  };

  const handleAddLead = () => {
    // navigate(`/project/${id}/add-lead`)
  };

  const handleEditLayout = () => {
    navigate(`/project/${id}/edit-page-layout`)
  };

  const dataList = [
    { id: "1", created: '5/27/15', name: 'John joe', activity: 'Prakash', label: 'HOT', url: '7000', email: "Website Design + Development", mobile: "Salomi Chavan", source: "Social Media" },
    { id: "2", created: '5/27/15', name: 'John joe', activity: 'Prakash', label: 'HOT', url: '7000', email: "Website Design + Development", mobile: "Salomi Chavan", source: "Social Media" },
    { id: "3", created: '5/27/15', name: 'John joe', activity: 'Prakash', label: 'HOT', url: '7000', email: "Website Design + Development", mobile: "Salomi Chavan", source: "Social Media" },
    { id: "4", created: '5/27/15', name: 'John joe', activity: 'Prakash', label: 'HOT', url: '7000', email: "Website Design + Development", mobile: "Salomi Chavan", source: "Social Media" },
    { id: "5", created: '5/27/15', name: 'John joe', activity: 'Prakash', label: 'HOT', url: '7000', email: "Website Design + Development", mobile: "Salomi Chavan", source: "Social Media" }
  ]

  const columns = [
    {
      dataField: 'created',
      text: 'Closing Date',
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
      text: 'Deal Name',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap' onClick={handleShow} style={{ cursor: "pointer" }}>{item?.name ? item?.name : '-'}</span>
        )
      },
    },
    {
      dataField: 'activity',
      text: 'Contact Person',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap' onClick={handleShow} style={{ cursor: "pointer" }}>{item?.activity ? item?.activity : '-'}</span>
        )
      },
    },
    {
      dataField: 'url',
      text: 'Value',
      formatter: (_, item) => {
        return (
          <>{item?.url ? item?.url : '-'}</>
        )
      },
    },
    {
      dataField: 'label',
      text: 'Stage',
      formatter: (_, item) => {
        return (
          <>{item?.label ? <span className='label-block'>{item?.label}</span> : '-'}</>
        )
      },
    },
    {
      dataField: 'email',
      text: 'Service Offered',
      formatter: (_, item) => {
        return (
          <>{item?.email ? item?.email : '-'}</>
        )
      },
    },
    {
      dataField: 'mobile',
      text: 'Deal Owner',
      formatter: (_, item) => {
        return (
          <>{item?.mobile ? item?.mobile : '-'}</>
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
    // clickToSelect: true,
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
              <h3 className='mb-1'>Deals</h3>
              <div className='sort-dec'>Lorem ipsum doc lor set amet.</div>
            </div>
            <button className='btn btn-primary btn-sm rounded-2 ms-auto' onClick={handleAddLead}><i className="ri-add-line align-middle me-2 font-size-18"></i>Create Deal</button>
          </div>
          <div className="gtable">
            <CustomTable
              bootstrap4
              keyField="id"
              data={dataList || []}
              columns={columns}
              // rowClasses={rowClasses}
              selectRow={selectRow}
              pagination={getPagination(dataList, pagination)}
              loading={loading}
            />
          </div>
        </div>
      </div>

      <div className={`edit-lead-modal sidebar-modal-block ${show ? 'is_open' : ''}`}>
        <div className="modal-header">
          {/* <button type="button" className="btn-close modal-btn-close" onClick={handleClose}></button> */}
          <h5 className="modal-title"><i className="ri-arrow-left-line" onClick={handleClose}></i>Samarth Power Solutions - <text style={{ color: "#00000080" }}>₹ 46,400</text> </h5>
          <button className="btn btn-primary btn-sm ms-auto rounded-3 gap-2" onClick={handleEditLayout}><EditLayoutIcon />Edit Page Layout</button>
        </div>
        <DealPreviewModal />
      </div>
      {show ? <div className='bg-overly crm-overly'></div> : ''}
    </>
  )
}

export default DealsTab