import React, { useEffect, useState } from 'react'
import { Modal, Nav, Tab } from 'react-bootstrap'
import SubscriptionsPage from './components/subscriptions'
import TransactionsTable from './components/transactions-table'
import ServicesPage from './components/services'
import { url as globalurl } from '../../global';
import { toast } from 'react-toastify'
import { CalendarIcon, PaymentCrawlIcon, PaymentSuccessfulIcon, PlansPricingIcons } from '../../components/icons/icons'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import usePermission from '../../helper/usePermission';
import moment from 'moment'
import { errorToast } from '../../helper'

const PaymentPage = () => {
  const navigate = useNavigate();
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const free_plan = localStorage.getItem('free_plan');
  const [activeTab, setActiveTab] = useState('');
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key');
  const [showModal, setShowModal] = useState(false);
  const [paymentData, setPaymentData] = useState("");
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const p_info = search.get('p_info');

  useEffect(() => {
    if (p_info !== '' || p_info !== undefined || p_info !== null) {
      if (p_info) {
        const decript = JSON.parse(atob(p_info));
        setShowModal(true);
        setPaymentData(decript);
        if (decript?.payment === 'ai' && decript?.error) {
          toast.error(decript?.error?.error);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p_info])

  const handleCloseModal = () => {
    setShowModal(false);
    navigate(window.location.pathname);
  };

  const invoicePdfDownload = async (item) => {
    try {
      if (item?.sub_tran_id) {
        var url = globalurl + `/sub-transaction-invoice/` + item?.sub_tran_id;
        window.open(url, '_blank');
      } else if (item?.service_name || item?.wp_ai_name) {
        var url = globalurl + `/wp-ai-invoice/` + item?.id;
        window.open(url, '_blank');
      } else if (item?.payment === "ai") {
        var url = globalurl + `/wp-ai-invoice/` + item?.subTranId;
        window.open(url, '_blank');
      } else if (item?.payment === "subscription") {
        var url = globalurl + `/sub-transaction-invoice/` + item?.subTranId;
        window.open(url, '_blank');
      } else {
        var url = globalurl + `/sub-transaction-invoice/` + item?.id;
        window.open(url, '_blank');
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (key) {
      setActiveTab(key);
    } else {
      setActiveTab(free_plan ? 'services' : userPermissions?.includes('billing_and_invoices') ? 'subscriptions' : 'services')
    }
  }, [key])

  const handleActiveTab = (item) => {
    setActiveTab(item);
    // localStorage.setItem('plan_activetab',item)
    localStorage.removeItem('free_plan');
    navigate(window.location.pathname);
  }

  return (
    <>
      <div className='payment-wrapper'>
        <Tab.Container id="left-tabs-example" activeKey={activeTab} onSelect={(key) => handleActiveTab(key)}>
          <div className='inner-block'>
            <div className='payment-sidebar-block'>
              {/* <div className='card-header' onClick={() => handleActiveTab(userPermissions?.includes('billing_and_invoices') ? 'subscriptions' : 'services')}><PlansPricingIcons />Subscriptions Info</div> */}
              <Nav variant="pills">
                {userPermissions?.includes('billing_and_invoices') && <Nav.Item>
                  <Nav.Link className='defult-tab' eventKey="subscriptions">Billing</Nav.Link>
                </Nav.Item>}
                {(hasPermissions(['plan'])) && <Nav.Item>
                  {/* , 'wp_billing' add karvani 6e pachi */}
                  <Nav.Link eventKey="services">Plans</Nav.Link>
                </Nav.Item>}
                {userPermissions?.includes('billing_and_invoices') && <Nav.Item>
                  <Nav.Link eventKey="transactions">Invoices</Nav.Link>
                </Nav.Item>}
              </Nav>
            </div>
            <div className='payment-content-block'>
              <Tab.Content>
                {userPermissions?.includes('billing_and_invoices') && <Tab.Pane eventKey="subscriptions">{activeTab === 'subscriptions' && <SubscriptionsPage activeTab={activeTab} invoiceDownload={invoicePdfDownload} setActiveTab={setActiveTab} />}</Tab.Pane>}
                {(hasPermissions(['plan', 'wp_billing'])) && <Tab.Pane eventKey="services">{activeTab === 'services' && <ServicesPage />}</Tab.Pane>}
                {userPermissions?.includes('billing_and_invoices') && <Tab.Pane eventKey="transactions">{activeTab === 'transactions' && <TransactionsTable invoiceDownload={invoicePdfDownload} />}</Tab.Pane>}
              </Tab.Content>
            </div>
          </div>
        </Tab.Container>
      </div>

      <Modal backdropClassName="backdrop-overly-modal" keyboard={false} show={showModal} onHide={handleCloseModal} centered size={'md'} className='payment-successful-modal'>
        <div className='modal-body'>
          <button type="button" className="btn-close" onClick={handleCloseModal}></button>
          <div className='text-center top-block'>
            <PaymentSuccessfulIcon />
            <h4>Payment Successful!</h4>
            <div className='sort-dec'>Thank you for your payment. Your subscription is now active.</div>
            <h6>Amount Paid</h6>
            <h2><sup className='text-uppercase'>{paymentData?.currency}</sup> {paymentData?.amount}</h2>
          </div>
          <div className='center-background'></div>
          <div className='plan-form-block'>
            <div className='form-group mb-3'>
              <label className="form-label">Plan Name:</label>
              <div className="form-control">
                <PaymentCrawlIcon /><strong>{paymentData?.name}</strong> {paymentData?.subType ? <span className='text-capitalize'>({paymentData?.subType})</span> : ''}
              </div>
            </div>
            {paymentData?.nextDueDate ? <div className='form-group mb-3'>
              <label className="form-label">Next Due Date:</label>
              <div className="form-control">
                <CalendarIcon /><strong> {moment(paymentData?.nextDueDate)?.format('DD MMMM YYYY')}</strong>
              </div>
            </div> : ''}
            <button className='btn btn-primary rounded-lg w-100' onClick={() => invoicePdfDownload(paymentData)}>Get PDF Receipt</button>
          </div>
          <div className='striped-background'></div>
        </div>
      </Modal>
    </>
  )
}

export default PaymentPage
