import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../components/table';
import { DownloadIcon } from '../../../../components/icons/icons';
import TablePagination from '../../../../components/table/table-pagination';
import TransactionsDateRangePicker from '../datepicker';
import moment from 'moment';
import getSymbolFromCurrency from 'currency-symbol-map';
import { formatMoney } from '../../../../helper';

const staticTransactionsData = [
  {
    id: 1,
    purchase_date: new Date(),
    subscription: { name: 'First Class' },
    wp_ai_name: 'First Class Service',
    amount: 139,
    currency: 'USD',
  },
  {
    id: 2,
    purchase_date: '2024-10-16',
    subscription: { name: '	First Class' },
    wp_ai_name: 'First Class Service',
    amount: 149,
    currency: 'USD',
  },
  {
    id: 3,
    purchase_date: '2024-10-16',
    subscription: { name: '	First Class' },
    wp_ai_name: 'First Class Service',
    amount: 139,
    currency: 'USD',
  },
  {
    id: 4,
    purchase_date: '2024-10-16',
    subscription: { name: '	First Class' },
    wp_ai_name: 'First Class Service',
    amount: 149,
    currency: 'USD',
  },
  {
    id: 5,
    purchase_date: '2024-10-16',
    subscription: { name: '	First Class' },
    wp_ai_name: 'First Class Service',
    amount: 139,
    currency: 'USD',
  },
  {
    id: 6,
    purchase_date: '2024-10-16',
    subscription: { name: 'Business Class' },
    wp_ai_name: 'Business Class Service',
    amount: 99,
    currency: 'USD',
  },
  {
    id: 7,
    purchase_date: '2024-10-16',
    subscription: { name: 'Dharmu' },
    wp_ai_name: 'Dharmu Service',
    amount: 25,
    currency: 'USD',
  },
  {
    id: 8,
    purchase_date: '2024-10-16',
    subscription: { name: 'Dharmu' },
    wp_ai_name: 'Dharmu Service',
    amount: 25,
    currency: 'USD',
  },
  {
    id: 9,
    purchase_date: '2024-10-16',
    subscription: { name: 'Dharmu' },
    wp_ai_name: 'Dharmu Service',
    amount: 25,
    currency: 'USD',
  },
  {
    id: 10,
    purchase_date: '2024-10-16',
    subscription: { name: 'Dharmu' },
    wp_ai_name: 'Dharmu Service',
    amount: 25,
    currency: 'USD',
  },
  {
    id: 11,
    purchase_date: '2024-10-16',
    subscription: { name: 'Dharmu' },
    wp_ai_name: 'Dharmu Service',
    amount: 25,
    currency: 'USD',
  },
];

const TransactionsTable = () => {
  const [dateList, setDateList] = useState([new Date(), new Date()]);
  const [transactionsHistory, setTransactionsHistory] = useState(staticTransactionsData);
  const [filterHistory, setFilterHistory] = useState([]);

  useEffect(() => {
    if (staticTransactionsData?.length > 0) {
      setFilterHistory(staticTransactionsData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList])
  const filterSubscriptionsByDate = (data, dateRange) => {
    const [start, end] = dateRange?.map(date => moment(date).format('YYYY-MM-DD'));
    return data?.filter(item => {
      const purchaseDate = moment(item?.purchase_date).format('YYYY-MM-DD');
      return purchaseDate >= start && purchaseDate <= end;
    });
  };

  useEffect(() => {
    if (filterHistory?.length > 0) {
      const filteredData = filterSubscriptionsByDate(filterHistory, dateList);
      setTransactionsHistory(filteredData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList])

  const columns = [
    {
      dataField: 'purchase_date',
      text: 'Date',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => (
        <span className='text-nowrap'>
          {moment(item.purchase_date).format('DD MMM YYYY')}
        </span>
      ),
    },
    {
      dataField: 'name',
      text: 'Service Name',
      formatter: (_, item) => (
        item.subscription?.name ? item.subscription.name : item.wp_ai_name
      ),
    },
    {
      dataField: 'amount',
      text: 'Amount',
      formatter: (_, item) => (
        <>
          {parseInt(item.amount) ? (
            <>{getSymbolFromCurrency(item.currency)} {formatMoney(item.amount)}</>
          ) : 'Free'}
        </>
      ),
    },
    {
      dataField: 'document',
      text: 'Document',
      formatter: (_, item) => (
        <button className='download-transaction-icon' >
          Invoice <DownloadIcon fillColor="#2D023D" />
        </button>
      ),
    },
  ];

  const tableId = 'transaction';
  const { pagination } = TablePagination(transactionsHistory, tableId, 10);

  return (
    <div className="transaction-table gtable">
      <div className='card-header'>TRANSACTIONS
        <TransactionsDateRangePicker
          callback={(start, end, custom) => setDateList([start, end])}
        />
      </div>

      <CustomTable
        bootstrap4
        keyField="id"
        data={transactionsHistory}
        columns={columns}
        pagination={transactionsHistory.length > 10 ? pagination : ''}
        noDataIndication='No results found'
      />
    </div>
  );
};

export default TransactionsTable;
