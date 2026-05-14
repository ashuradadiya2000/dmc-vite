import React, { useState } from 'react';
import CustomTable from '../../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';

// Static data
const staticData = [
  {
    id: 1,
    name: 'Social and ads Optimization',
    is_active: 1,
    services_name: 'First Class Plan',
    sub_category: { name: 'Social and ads' },
    subscription: { name: 'First Class' },
    sub_expiry_date: '2024-11-10',
    defult_name: 'Social and ads',
    sub_transaction: { is_sub_cancel: 0 },
  },
  {
    id: 2,
    name: 'SEO',
    is_active: 1,
    services_name: 'First Class Plan',
    sub_category: { name: 'SEO' },
    subscription: { name: 'First Class' },
    sub_expiry_date: '2024-12-15',
    defult_name: 'seo',
    sub_transaction: { is_sub_cancel: 0 },
  },
  {
    id: 3,
    name: 'Whatsapp Ai',
    is_active: 1,
    services_name: 'Customize your message limit Plan',
    sub_category: { name: 'Whatsapp Ai' },
    subscription: { name: 'Customize your message limit' },
    // sub_expiry_date: '2024-12-15',
    defult_name: 'Whatsapp Ai',
    sub_transaction: { is_sub_cancel: 0 },
  },
];

const ServicesTableList = ({ activeTab, setActiveTab }) => {
  const [loadingSubscription, setLoadingSubscription] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (item) => {
    setShowDelete(true);
  };

  const columns = [
    {
      dataField: 'name',
      text: activeTab === 'subscriptions' ? 'SERVICE NAME' : 'plan name',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => (
        <span style={{ cursor: 'pointer' }} onClick={() => setActiveTab('services')}>
          {item?.sub_category?.name || item?.service_name}
        </span>
      ),
    },
    {
      dataField: 'is_active',
      text: 'STATUS',
      hidden: activeTab === 'subscriptions' ? false : true,
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => (
        <span style={{ cursor: 'pointer' }} onClick={() => setActiveTab('services')}>
          {item?.is_active === 1 ? 'Active' : 'DeActive'}
        </span>
      ),
    },
    {
      dataField: 'services_name',
      text: 'PAYMENT PLAN',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      hidden: activeTab === 'subscriptions' ? false : true,
      formatter: (_, item) => (
        <div className='plan-name' onClick={() => setActiveTab('services')} style={{ cursor: 'pointer' }}>
          {item?.subscription ? item?.subscription?.name : item?.name}
        </div>
      ),
    },
    {
      dataField: 'sub_expiry_date',
      text: 'PAYMENT DUE DATE',
      classes: 'pe-4',
      headerClasses: 'pe-4',
      headerStyle: () => {
        return { minWidth: '200px' };
      },
      formatter: (_, item) => (
        <div className='setting-icons-block'>
          {item?.sub_expiry_date ? (
            <span
              className='text-nowrap'
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveTab('transactions')}
            >
              {moment(item?.sub_expiry_date).format('DD MMM YYYY')}
            </span>
          ) : (
            '-'
          )}
          {item?.sub_expiry_date && !item?.service_name && (
            <div className='dropdown targeted-keyword-dropdown'>
              <button
                className='p-1 text-primary custom-tooltip'
                style={{ border: 0 }}
                type='button'
                id='dropdownMenuButton'
                data-bs-toggle='dropdown'
                aria-expanded='false'
              >
                <i className='ri-settings-2-fill font-size-14'></i>
                {item?.sub_transaction?.is_sub_cancel === 1 && (
                  <span className='hover-tooltip'>No Active Subscription</span>
                )}
              </button>
              <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton'>
                <button
                  className='dropdown-item'
                  disabled={
                    item?.sub_transaction?.is_sub_cancel === 1 ||
                    item?.subscription?.is_free === 1 ||
                    item?.service_name
                  }
                  onClick={() => handleShowDelete(item)}
                >
                  Cancel Subscription
                </button>
              </ul>
            </div>
          )}
        </div>
      ),
    }
    
  ];

  return (
    <>
      <div className='card-table-block gtable subscriptions-table-block'>
        <CustomTable
          bootstrap4
          keyField='id'
          data={staticData || []}
          columns={columns}
          noDataIndication={'No results found'}
        />
      </div>
      <Modal show={showDelete} onHide={handleCloseDelete} centered size={'md'} className='detele-modal'>
        <div className='modal-body'>
          <div className='delete-icons'>
            <div className='icon-content'>!</div>
          </div>
          <div className='content-block'>
            <h5>Subscription!</h5>
            <div className='font-size-16'>Are you sure you want to cancel this subscription?</div>
          </div>
          <div className='action-btn text-center'>
            <button type='button' onClick={handleCloseDelete} className='btn btn-secondary btn-sm'>
              No, Cancel!
            </button>
            <button type='button' disabled={loadingSubscription} className='btn btn-danger btn-sm'>
              Yes, Cancel {loadingSubscription && <Spinner className='ms-2' size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ServicesTableList;
