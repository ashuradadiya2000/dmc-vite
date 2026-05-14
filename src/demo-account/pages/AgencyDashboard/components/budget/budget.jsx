import React, { useState, useEffect } from 'react'
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import AddBudgetModal from './add-budget';
import moment from 'moment';
import DeleteModal from '../../../../../components/common-modal/delete-modal';
import TablePagination from '../../../../../components/table/table-pagination';
import { ServiceIcons } from '../../../../../components/icons/icons';
import getSymbolFromCurrency from 'currency-symbol-map';
import { ProjectBudgetList } from './data';

const ProjectBudget = ({ updateItem }) => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [budgetUpdate, setBudgetUpdate] = useState(false);
  const [addModalshow, setAddModalShow] = useState(false);
  const [updateModalshow, setUpdateModalShow] = useState(false);
  const [budgetItems, setBudgetItems] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const handleShowDelete = (item) => {
    setBudgetItems(item);
    setShowDelete(true);
    setBudgetUpdate(false);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
    setBudgetItems('');
  }

  const handleAddClose = () => {
    setAddModalShow(false);
  }
  const handleAddShow = () => {
    setAddModalShow(true);
    setBudgetUpdate(false);
  }

  const handleUpdateClose = () => {
    setUpdateModalShow(false);
    setBudgetItems('');
  }
  const handleUpdateShow = (item) => {
    setUpdateModalShow(true);
    setBudgetUpdate(false);
    setBudgetItems(item);
  }

  useEffect(() => {
    setBudgets(ProjectBudgetList);
  }, []);


  const columns = [
    {
      dataField: 'service',
      text: 'Services',
      formatter: (_, value) => {
        return <span className='text-capitalize'>{value?.service?.replaceAll('_', ' ')}</span>
      },
    },
    {
      dataField: 'budget',
      text: 'Payment',
      formatter: (_, value) => {
        return <>{getSymbolFromCurrency(value?.currency)} {value?.budget}</>
      },
    },
    {
      dataField: 'payment_mode',
      text: 'Payment Mode',
      formatter: (_, value) => {
        return <span className='text-capitalize'>{value?.payment_mode ? value?.payment_mode : '-'}</span>
      },
    },
    {
      dataField: 'start_date',
      text: 'Start Date',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        return <>{moment(value.start_date)?.format('DD/MM/YY')}</>
      },
    },
    {
      dataField: 'due_date',
      text: 'End Date',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        return <>{moment(value.due_date)?.format('DD/MM/YY')}</>
      },
    },
    {
      dataField: 'contract_link',
      text: 'Contract link',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        return <span className='contract-link-block'>{value?.contract_link ? value?.contract_link : <img src={value?.attachment_url} alt="" />}</span>
      },
    },
    {
      dataField: 'is_auto_renewal',
      text: 'Auto Renewal',
      headerClasses: 'white-space',
      formatter: (_, value) => {
        const bgClassName = value?.is_auto_renewal === 1 ? 'bg-light-success' : 'bg-light-danger';
        return <span className={`services-badge ${bgClassName}`} style={{ minWidth: '85px' }}>{value?.is_auto_renewal === 1 ? 'Active' : 'DeActive'}</span>
      },
    },
    {
      text: 'Action',
      formatter: (_, value) => {
        return <>
          <div className="d-flex project-btn">
            {/* <button className='me-2 p-1 text-primary' style={{ border: 0 }} onClick={() => handleUpdateShow(value)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button> */}
            <button className='text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(value)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        </>
      },
    },
  ];
  const tableId = 'budget-list';
  const { pagination } = TablePagination(budgets, tableId, 10);
  return (
    <>
      <div className="project-user-wrap">
        <div className="card-body mb-3">
          <CustomTable
            bootstrap4
            keyField="id"
            data={budgets || []}
            columns={columns}
            pagination={pagination}
            loading={loading}
          />
        </div>
        <div className='project-btn-wrap'>
          <button className="btn-service" onClick={handleAddShow}>
            <ServiceIcons />
            <span>Add Service</span>
          </button>
        </div>
      </div>
      <AddBudgetModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        setBudgetUpdate={setBudgetUpdate}
      />
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Service'
        btnComponent={<button type="button" disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default ProjectBudget
