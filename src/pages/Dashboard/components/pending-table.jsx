import CustomTable from '../../../components/table';
import { Link } from 'react-router-dom';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import moment from 'moment';
import ExportPendingClient from '../../../components/export-dashboard/pending-client';
import IpAddressRow from './ip-address-row';

const PendingTable = ({ data, country, handleDeleteShow, loading, handleSearchChange, searchValue, setActiveClient, activeClient, setSelectClient, selectClient, setSelected, selected, setCheckedAll, checkedAll, setSortValue, setColumnValue, handleSubscriptionsShow }) => {
  const columns = [
    {
      dataField: 'first_name',
      text: 'first Name',
      sort: true,
      classes: "ps-3",
      headerClasses: "ps-3",
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <span className="client-name">
            {item?.first_name}
          </span>
        );
      },
    },
    {
      dataField: 'last_name',
      text: 'Last name',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        let fullName = item?.last_name + ' ' + item?.last_name
        return (
          <span className="client-name">
            {item?.first_name}
          </span>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            <Link to={`mailto:${item?.email}`}>{item?.email}</Link>
          </>
        );
      },
    },
    {
      dataField: 'signup_ip',
      text: 'IP address',
      formatter: (_, item) => {
        return (
          <>
            <IpAddressRow item={item} />
          </>
        );
      },
    },
    {
      dataField: 'phone',
      text: 'Contact',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.phone ? (<span> <i className="ri-phone-fill gicon me-1"></i>{item?.phone_code ? item?.phone_code : ''} {item?.phone} </span>) : ('-')}
          </>
        );
      },
    },

    {
      dataField: 'profile_url',
      text: 'Logo',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.profile_url ? <img src={item?.profile_url} alt="logo" className="gtl" /> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'country_id',
      text: 'Country',
      headerStyle: () => {
        return { minWidth: '140px' };
      },
      formatter: (_, item) => {
        return <>{country?.find((el) => el?.id === item?.country_id)?.name ?? '-'}</>;
      },
    },
    {
      dataField: 'is_active',
      text: 'Status',
      formatter: (_, item) => {
        return (
          <>
            <span className={item?.is_active == 3 ? 'status-btn pending' : ''}> Pending </span>
          </>
        );
      },
    },
    {
      dataField: 'created_at',
      text: 'Sign up Date',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.created_at ? <>{moment(item?.created_at).format("DD MMM YYYY")}</> : '-'}
          </>
        );
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <>
            <button className="text-danger p-1 d-flex" onClick={() => handleDeleteShow(item?.id)} title="Delete" style={{ border: 0 }}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </>
        );
      },
    },
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (activeClient && activeClient?.length > 0) {
        setActiveClient([...activeClient, row]);
        setSelected([...selected, row?.id])
      } else {
        setSelected([row?.id])
        setActiveClient([row]);
      }
      if (!selectClient.includes(row?.id)) {
        setSelectClient([...selectClient, row?.id])
      }
    } else {
      setSelectClient(selectClient?.filter((j) => j != row?.id));
      setActiveClient(activeClient?.filter((x) => x.id !== row?.id));
      setSelected(selected.filter((x) => x !== row.id))
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    setCheckedAll(isSelect)
    if (isSelect && ids?.length > 0) {
      const all = ids?.map((el) => el?.id);
      setSelected(all);
      setActiveClient(ids);
      setSelectClient(ids?.map((el) => el?.id))
    } else {
      setSelected([]);
      setActiveClient([]);
      setSelectClient([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    // clickToSelect: true,
    selected: selected,
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data?.data || []}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <div className='searchbar-block'>
                  <input
                    type='search'
                    className="form-control"
                    placeholder="Search..."
                    value={searchValue ?? ''}
                    onChange={handleSearchChange}
                  />
                </div>
                <ExportPendingClient
                  csvdata={activeClient}
                  defaultData={activeClient}
                  checkedAll={checkedAll}
                  selectClient={selectClient}
                />
                <button type="button" onClick={handleSubscriptionsShow} className="btn btn-primary btn-sm">Assign Plan</button>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  columns={columns}
                  selectRow={selectRow}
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

export default PendingTable;
