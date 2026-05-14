import { useEffect, useState } from 'react';
import moment from 'moment';
import { PaymentTransactionsHistory } from '../../../services/subscription';
import CustomTable from '../../../components/table';
import { CheckSubscription, CommonSearchBar, errorToast, formatMoney, getPagination, isArrayValid } from '../../../helper';
import { useSelector } from 'react-redux';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { url as globalurl } from '../../../global';
import { Link, useParams } from 'react-router-dom';
import UserLoginHistory from './user-login-history';
import TablePagination from '../../../components/table/table-pagination';
import getSymbolFromCurrency from 'currency-symbol-map';
import UserProjects from './user-projects';

const UserTransaction = () => {
  const { user_id, fullName } = useParams();
  const [transactionList, setTransactionList] = useState();
  const [loading, setLoading] = useState(false);
  const { expired, varified } = CheckSubscription();
  const { userInfo } = useSelector((state) => state);

  const getTransactionHistory = async () => {
    try {
      setLoading(true);
      const { data, status } = await PaymentTransactionsHistory(user_id);
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          plan_name: item?.subscription?.name ? item?.subscription?.name : item?.wp_ai_name,
          ...item
        })) || [];
        setTransactionList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    if (expired && varified && userInfo?.userInfo?.is_active == 1) {
      getTransactionHistory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified]);

  const invoicePdfDownload = async (item) => {
    try {
      if (item?.wp_ai_name) {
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

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'plan_name',
      text: 'Plan Name (Keyword)',
      formatter: (_, item) => {
        return (
          <span className="text-capitalize">
            {item?.plan_name ? <>{item?.plan_name} <span className='keyword-count'>{item?.subscription_json?.keyword_range?.keyword_range ? <>({item?.subscription_json?.keyword_range?.keyword_range})</> : ''}</span></> : '-'}
          </span>
        );
      },
    },
    {
      dataField: 'purchase_date',
      text: 'Invoice Date',
      formatter: (_, item) => {
        return (
          <>
            {item?.purchase_date ? <span className='text-nowrap'>{moment(item?.purchase_date).format('DD MMMM YYYY')}</span> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'sub_expired_at',
      text: 'Due Date',
      formatter: (_, item) => {
        return (
          <>
            {item?.sub_expired_at ? <span className='text-nowrap'>{moment(item?.sub_expired_at).format('DD MMMM YYYY')}</span> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'invoice_no',
      text: 'Invoice Number',
    },
    {
      dataField: 'order_no',
      text: 'Order Number',
      formatter: (_, item) => {
        return (
          <span className="text-capitalize">
            {item?.order_no ? <>{item?.order_no}</> : '-'}
          </span>
        );
      },
    },
    {
      text: 'Invoice',
      formatter: (_, item) => {
        return (
          <span className='pdf-download' onClick={() => invoicePdfDownload(item)}><i className="ri-download-line"></i>Invoice</span>
        );
      },
    },
    {
      text: 'Status',
      formatter: (_, item) => {
        return (
          <span className='text-capitalize'>
            {item?.status ? (
              <>{item?.status}</>
            ) : (
              '-'
            )}
          </span>
        );
      },
    },
    {
      text: 'Card Name',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{item?.payment_card_json?.card?.brand ? <span className='text-capitalize'>{item?.payment_card_json?.card?.brand}</span> : '-'}</>;
      },
    },
    {
      text: 'Card Exp.',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{item?.payment_card_json ? <> {String(item?.payment_card_json?.card?.exp_month).padStart(2, '0')}/{String(item?.payment_card_json?.card?.exp_year).slice(-2)} </> : '-'}</>;
      },
    },
    {
      text: 'Card 4-Digit',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{item?.payment_card_json?.card?.last4 ? item?.payment_card_json?.card?.last4 : '-'}</>;
      },
    },
    {
      dataField: 'amount',
      text: 'Amount',
      formatter: (_, item) => {
        return <>{item?.amount ? <>{getSymbolFromCurrency(item?.currency)} {formatMoney(item?.amount)}</> : '-'} </>
      },
    },
  ];
  const tableId = 'transaction';
  const { pagination } = TablePagination(transactionList, tableId, 10);
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/project">Dashboard</Link></li>
        <li>Transaction History</li>
      </div>
      <div className='user-plan-payment-block mb-4'>
        <div className='row g-4'>
          <div className='col-md-6'>
            <div className='user-card-block'>
              <h6>Current Plan</h6>
              <div className='card-body'>
                <div className='card-title-name'>
                  <h4>Digital</h4>
                  <div className='plan-name'>Paid</div>
                </div>
                <ul className='card-content-block'>
                  <li>Total Projects: <span>22</span></li>
                  <li>Start Date: <span>3 January, 2025</span></li>
                  <li>Next Renewal Date: <span>3 February, 2025</span></li>
                </ul>
              </div>
            </div>
          </div>
          <div className='col-md-6'>
            <div className='user-card-block'>
              <h6>Payment Method</h6>
              <div className='card-body'>
                <div className='card-title-name'>
                  <h4>.... .... .... 3098</h4>
                  <div className='update-card'>Change</div>
                </div>
                <ul className='card-content-block'>
                  <li>Expires on: <span>3 January, 2025</span></li>
                  <li><span><img src={require("../../../assets/images/visa.png")} alt="" /></span></li>
                  <li>Next billing: <span>3 February, 2025</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <UserProjects />
      <UserLoginHistory />
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={transactionList || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block mb-0 card-title-list'>
                <h5 className='text-capitalize mb-0'>Invoice : {atob(fullName)}</h5>
                <CommonSearchBar searchProps={props.searchProps} />
              </div>
              <div className="gtable mb-4 card-table-block">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(transactionList, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  );
};

export default UserTransaction;
