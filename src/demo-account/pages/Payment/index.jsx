import React, { useEffect, useState } from 'react'
import { Nav, Tab } from 'react-bootstrap'
import SubscriptionsPage from './components/subscriptions'
import TransactionsTable from './components/transactions-table'
import ServicesPage from './components/services'
import { url as globalurl } from '../../../global';
import { toast } from 'react-toastify'
import { PlansPricingIcons } from '../../../components/icons/icons'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { errorToast } from '../../../helper'
const PaymentPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('subscriptions');
  const [searchParams] = useSearchParams();
  const key = searchParams.get('key');
  const invoicePdfDownload = async (item) => {
    try {
      if (item?.sub_tran_id) {
        var url = globalurl + `/sub-transaction-invoice/` + item?.sub_tran_id;
        window.open(url, '_blank');
      } else if (item?.service_name || item?.wp_ai_name) {
        var url = globalurl + `/wp-ai-invoice/` + item?.id;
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
      setActiveTab('subscriptions')
    }
  }, [key])
  const handleActiveTab = (item) => {
    setActiveTab(item);
  }
  return (
    <div className='payment-wrapper'>
      <Tab.Container id="left-tabs-example" activeKey={activeTab} onSelect={(key) => handleActiveTab(key)}>
        <div className='inner-block'>
          <div className='row g-3 g-xl-4'>
            <div className='col-lg-3 col-xxl-3 custom-column-1'>
              <div className='payment-sidebar-block'>
                <div className='card-header' onClick={() => { handleActiveTab('subscriptions'); navigate(window.location.pathname); }}><PlansPricingIcons />Subscriptions Info</div>
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link className='defult-tab' eventKey="subscriptions">Billing</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="services">Plans</Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="transactions">Invoices</Nav.Link>
                  </Nav.Item>
                </Nav>
              </div>
            </div>
            <div className='col-lg-9 col-xxl-9 custom-column-2'>
              <div className='payment-content-block'>
                <Tab.Content>
                  <Tab.Pane eventKey="subscriptions">{activeTab === 'subscriptions' && <SubscriptionsPage activeTab={activeTab} invoiceDownload={invoicePdfDownload} setActiveTab={setActiveTab} />}</Tab.Pane>
                  <Tab.Pane eventKey="services">{activeTab === 'services' && <ServicesPage />}</Tab.Pane>
                  <Tab.Pane eventKey="transactions">{activeTab === 'transactions' && <TransactionsTable />}</Tab.Pane>
                </Tab.Content>
              </div>
            </div>
          </div>
        </div>
      </Tab.Container>
    </div>
  )
}

export default PaymentPage
