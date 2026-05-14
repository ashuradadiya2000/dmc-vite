import React, { useEffect, useState } from 'react'
import CustomTable from '../../../components/table';
import { DownloadIcon } from '../../../components/icons/icons';
import TablePagination from '../../../components/table/table-pagination';
import TransactionsDateRangePicker from '../datepicker';
import { PaymentTransactionsHistory } from '../../../services/subscription';
import moment from 'moment';
import getSymbolFromCurrency from 'currency-symbol-map';
import { errorToast, formatMoney } from '../../../helper';
import { useSelector } from 'react-redux';

const TransactionsTable = ({ invoiceDownload }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  let start = moment().subtract(3, "months").toLocaleString();
  const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
  const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
  const [dateList, setDateList] = useState([new Date(addPastDate), new Date()]);
  const [transactionsHistory, setTransactionsHistory] = useState([]);
  const [filterHistory, setFilterHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userId = userInfo?.parent_id || userInfo?.id;
    if (userId) {
      GetTransactionsHistory(userId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const filterSubscriptionsByDate = (data, dateRange) => {
    const [start, end] = dateRange?.map(date => moment(date).format('YYYY-MM-DD'));
    return data?.filter(item => {
      const purchaseDate = moment(item?.purchase_date).format('YYYY-MM-DD');
      return purchaseDate >= start && purchaseDate <= end;
    });
  };

  const GetTransactionsHistory = async (user_id) => {
    try {
      setLoading(true);
      var { data, status } = await PaymentTransactionsHistory(user_id);
      if (status == 200) {
        // setTransactionsHistory(data?.data);
        setFilterHistory(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };

  useEffect(() => {
    if (filterHistory?.length > 0) {
      const filteredData = filterSubscriptionsByDate(filterHistory, dateList);
      setTransactionsHistory(filteredData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, filterHistory])

  const columns = [
    {
      dataField: 'purchase_date',
      text: 'Date',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <>{item?.purchase_date ? <span className='text-nowrap'>{moment(item?.purchase_date).format('DD MMM YYYY')}</span> : '-'}</>
        )
      },
    },
    {
      dataField: 'name',
      text: 'Service Name',
      formatter: (_, item) => {
        return (
          <>
            {item?.subscription?.name ? item?.subscription?.name : item?.wp_ai_name}
          </>
        )
      },
    },
    {
      dataField: 'amount',
      text: 'amount',
      formatter: (_, item) => {
        return (
          <>{parseInt(item?.amount) ? <>{getSymbolFromCurrency(item?.currency)} {formatMoney(item?.amount)}</> : 'Free'} </>
        )
      },
    },
    {
      dataField: 'document',
      text: 'Document',
      formatter: (_, item) => {
        return (
          <button className='download-transaction-icon' onClick={() => invoiceDownload(item)}>
            Invoice <DownloadIcon fillColor="#2D023D" />
          </button>
        )
      },
    },
  ];

  const tableId = 'transaction';
  const { pagination } = TablePagination(transactionsHistory, tableId, 10);
  return (
    <>
      <div className="transaction-table gtable">
        <div className='card-header'>
          <text>TRANSACTIONS</text>
          <TransactionsDateRangePicker
            callback={(start, end, custom) => {
              setDateList([start, end])
            }}
          />
        </div>

        <CustomTable
          bootstrap4
          keyField="id"
          data={transactionsHistory || []}
          columns={columns}
          // selectRow={selectRow}
          pagination={transactionsHistory?.length > 10 ? pagination : ''}
          loading={loading}
        />
      </div>
    </>
  )
}

export default TransactionsTable
