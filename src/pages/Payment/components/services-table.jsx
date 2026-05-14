import React, { useState } from 'react'
import CustomTable from '../../../components/table';
import { RankingIcons, SeoIcons, SocialMediaIcons } from '../../../components/icons';
import { Modal, Spinner } from 'react-bootstrap';
import { cancelSubscription } from '../../../services/subscription';
import { toast } from 'react-toastify';
import moment from 'moment';
import { useSelector } from 'react-redux';
import usePermission from '../../../helper/usePermission';
import { errorToast } from '../../../helper';

const ServicesTableList = ({ data, loading, invoiceDownload, GetTransactionsList, activeTab, setActiveTab }) => {
  const [loadingSubscription, setLoadingSubscription] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [planItem, setPlanItem] = useState("");
  const { userPermissions, role } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);

  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (item) => {
    setPlanItem(item)
    setShowDelete(true);
  }

  const iconComponents = {
    ranking: <RankingIcons />,
    seo: <SeoIcons />,
    smm: <SocialMediaIcons />,
  };

  const handleCancelSubscription = async () => {
    try {
      setLoadingSubscription(true);
      const formData = new FormData();
      formData.append("sub_tran_id", planItem?.sub_tran_id);
      const { data, status } = await cancelSubscription(formData);
      if (status === 200) {
        toast.success(data?.message);
        await GetTransactionsList();
        setShowDelete(false);
      }
      setLoadingSubscription(true);
    } catch (error) {
      setLoadingSubscription(false);
      
      errorToast(error);
    }
  };
  const handleShowPlan = () => {
    if (hasPermissions(['plan', 'wp_billing'])) {
      setActiveTab('services')
    }
  }

  const columns = [
    {
      dataField: 'name',
      text: activeTab === 'subscriptions' ? 'SERVICE NAME' : 'plan name',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span style={{ cursor: 'pointer' }} onClick={handleShowPlan}>{item?.sub_category?.name ? item?.sub_category?.name : item?.service_name}</span>
        )
      },
    },
    {
      dataField: 'is_active',
      text: 'STATUS',
      hidden: activeTab === 'subscriptions' ? false : true,
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span style={{ cursor: 'pointer' }} onClick={handleShowPlan}>{item?.service_name && item?.is_active === 1 ? 'Active' : item?.subscription?.is_free === 1 && item?.is_active === 0 ? 'DeActive' : item?.sub_transaction?.is_sub_cancel === 0 ? 'Active' : <>
            Expired on  {moment(item?.sub_expiry_date).format('DD MMM YYYY')}
          </>}</span>
        )
      },
    },
    {
      dataField: 'services_name',
      text: 'PAYMENT PLAN',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      hidden: activeTab === 'subscriptions' ? false : true,
      formatter: (_, item) => {
        return (
          <div className='plan-name' onClick={handleShowPlan} style={{ cursor: 'pointer' }}>
            {iconComponents[item?.defult_name]}
            {item?.subscription ? item?.subscription?.name : item?.name}
          </div>
        )
      },
    },
    {
      dataField: 'sub_expiry_date',
      text: 'PAYMENT DUE DATE',
      classes: 'pe-4',
      headerClasses: 'pe-4',
      headerStyle: () => {
        return { minWidth: '200px' };
      },
      formatter: (_, item) => {
        return (
          <div className='setting-icons-block'>
            {item?.sub_expiry_date ? <span className='text-nowrap' style={{ cursor: 'pointer' }} onClick={() => setActiveTab('transactions')}>{moment(item?.sub_expiry_date).format('DD MMM YYYY')}</span> : '-'}
            {(item?.subscription?.is_sub_special == 1 || item?.subscription?.is_free == 1) ?
              <button className="p-1 text-primary custom-tooltip disabled" style={{ border: 0 }}>
                <i className="ri-settings-2-fill font-size-14"></i>
                <span className='hover-tooltip'>{item?.subscription?.is_sub_special === 1 ? 'Special Plan' : item?.subscription?.is_free == 1 ? 'Free Plan' : ''}</span>
              </button>
              : <>
                {!item?.service_name && <div className="dropdown targeted-keyword-dropdown">
                  <button className="p-1 text-primary custom-tooltip" style={{ border: 0 }} type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                    <i className="ri-settings-2-fill font-size-14"></i>
                    {item?.sub_transaction?.is_sub_cancel === 1 && <span className='hover-tooltip'>No Active Subscription</span>}
                  </button>
                  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                    <button className="dropdown-item" disabled={item?.sub_transaction?.is_sub_cancel === 1 || item
                      ?.subscription?.is_free === 1 || item?.service_name || role === 'sub_admin'} onClick={() => handleShowDelete(item)}>Cancel Subscription
                    </button>
                  </ul>
                </div>}
              </>}
          </div>
        )
      },
    },
  ];

  return (
    <>
      <div className="card-table-block gtable subscriptions-table-block">
        <CustomTable
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          loading={loading}
        />
      </div>
      <Modal backdrop="static" keyboard={false} show={showDelete} onHide={handleCloseDelete} centered size={'md'} className='detele-modal'>
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content">!</div>
          </div>
          <div className="content-block">
            <h5>Subscription!</h5>
            <div className="font-size-16">Are you sure, you want to cancel this subscription?</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDelete} disabled={loadingSubscription} className="btn btn-secondary btn-sm">I’ve Changed My Mind</button>
            <button type="button" disabled={loadingSubscription} onClick={handleCancelSubscription} className="btn btn-danger btn-sm">
              Yes, Cancel {loadingSubscription && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ServicesTableList
