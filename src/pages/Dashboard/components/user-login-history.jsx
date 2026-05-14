import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import moment from 'moment';
import { UserHistory } from '../../../services/subscription';
import CustomTable from '../../../components/table';
import { CheckSubscription, CommonSearchBar, errorToast, getPagination, isArrayValid } from '../../../helper';
import { useSelector } from 'react-redux';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useParams } from 'react-router-dom';
import HistoryDateRangePicker from '../datepicker';
import TablePagination from '../../../components/table/table-pagination';

const UserLoginHistory = () => {
  const { user_id, fullName } = useParams();
  const [loginList, setLoginList] = useState();
  const [loading, setLoading] = useState(false);
  const { expired, varified } = CheckSubscription();
  const { userInfo } = useSelector((state) => state);
  const [dateList, setDateList] = useState([new Date(), new Date()]);

  const getLoginHistory = async () => {
    try {
      setLoading(true);
      const start_date = moment(dateList[0]).format('YYYY-MM-DD') ?? "";
      const end_date = moment(dateList?.slice(-1)[0]).format('YYYY-MM-DD') ?? "";
      const { data, status } = await UserHistory(user_id, start_date, end_date);
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          email: item?.user?.email,
          full_name: `${item?.user?.first_name} ${item?.user?.last_name}`,
          ...item
        })) || [];
        setLoginList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (expired && varified && userInfo?.userInfo?.is_active == 1) {
      getLoginHistory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expired, varified, dateList]);

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'full_name',
      text: 'Name',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.full_name ? item?.full_name : '-'}</span>
        );
      },
    },
    {
      dataField: 'email',
      text: 'Email ID',
      formatter: (_, item) => {
        return (
          <>
            <Link to={`mailto:${item?.email}`}>{item?.email ? item?.email : '-'}</Link>
          </>
        );
      },
    },
    {
      dataField: 'profile_url',
      text: 'Logo',
      formatter: (_, item) => {
        return (
          <>
            {item?.user?.profile_url ? <img src={item?.user?.profile_url} alt="logo" className="gtl" /> : '-'}
          </>
        );
      },
    },
    {
      dataField: 'created_at',
      text: 'Time',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>
            {item?.created_at ? <>{moment(item?.created_at).format("DD MMM YYYY hh:mm A")}</> : '-'}
          </span>
        );
      },
    }
  ];
  const tableId = 'loginhistory';
  const { pagination } = TablePagination(loginList, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={loginList || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block mb-0 card-title-list'>
                <h5 className='text-capitalize mb-0'>Login Details</h5>
                <CommonSearchBar searchProps={props.searchProps} />
                <HistoryDateRangePicker
                  callback={(start, end, custom) => {
                    setDateList([start, end])
                  }}
                />
              </div>
              <div className="gtable card-table-block">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(loginList, pagination)}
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

export default UserLoginHistory;
