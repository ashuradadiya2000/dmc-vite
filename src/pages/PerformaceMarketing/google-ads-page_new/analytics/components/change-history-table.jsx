import React, { useEffect, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import CustomTable from '../../../../../components/table';
import moment from 'moment';
import { CommonSearchBar, getPagination, isArrayValid } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import CustomToggleList from '../../../../../components/table/custom-toggle-list';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { GetChangeHistory } from '../../../../../services/google-ads';
import { toast } from 'react-toastify';

const ChangeHistoryTable = ({ selectChartStatus, selectCustomDate, customerId, managerId, googleToken }) => {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const g_ads_customer_id = localStorage.getItem('g_ads_customer_id');
  const storedArrayList = localStorage.getItem('history_data');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};

  useEffect(() => {
    if (managerId && customerId) {
      HistoryList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, g_ads_customer_id])

  const HistoryList = async () => {
    setTableData([]);
    try {
      setLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetChangeHistory(payload);
      if (status === 200) {
        if (data?.length > 0) {
          const arrList = isArrayValid(data)?.map((item, index) => ({
            id: index + 1,
            ...item
          }));
          setTableData(arrList);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message || 'GAds something went wrong');
    }
  };

  const columns = [
    {
      dataField: 'user_email',
      text: 'User / Date & Time',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      hidden: parsedArrayList?.user_email === true ? true : false,
      headerStyle: () => {
        return { minWidth: 250 };
      },
      formatter: (_, item) => {
        return (
          <>
            <span className='d-block'>{item?.user_email}</span>
            <span className='d-block'>{moment(item?.change_date_time)?.format("MMM DD, YYYY, HH:mm:ss")}</span>
          </>
        );
      },
    },
    {
      dataField: 'client_type',
      text: 'Tool',
      sort: true,
      hidden: parsedArrayList?.client_type === true ? true : false,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      formatter: (_, item) => {
        return (
          item?.client_type ? <>{item?.client_type?.replaceAll('_', ' ')}</> : '-'
        );
      },
    },
    // {
    //   dataField: 'changed_field',
    //   text: 'Changed',
    //   sort: true,
    //   hidden: parsedArrayList?.changed_field === true ? true : false,
    //   headerStyle: () => {
    //     return { minWidth: 130 };
    //   },
    //   formatter: (_, item) => {
    //     return (
    //       item?.changed_field?.length ? <>{item?.changed_field?.length}</> : '-'
    //     );
    //   },
    // },
    {
      dataField: 'campaign',
      text: 'Campaign',
      sort: true,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      hidden: parsedArrayList?.campaign === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.campaign ? item.campaign : '-'}
          </span>
        );
      },
    },
    {
      dataField: 'ad_group',
      text: 'Ad Group',
      sort: true,
      headerStyle: () => {
        return { minWidth: 130 };
      },
      hidden: parsedArrayList?.ad_group === true ? true : false,
      formatter: (_, item) => {
        return (
          <span>{item?.ad_group ? item.ad_group : '-'}
          </span>
        );
      },
    },
  ];

  // const selectRow = {
  //   mode: "checkbox",
  //   clickToExpand: true,
  // };

  // const expandRow = {
  //   onlyOneExpanding: true,
  //   renderer: (row) => {
  //     return (
  //       <table className="table custom-table">
  //         <tbody>
  //           {isArrayValid(row?.changed_field)?.map((el, i) => {
  //             return (
  //               <tr key={i}>
  //                 <td className="expand-cell" width="30"></td>
  //                 <td width="30"></td>
  //                 <td width="250"></td>
  //                 <td width="130"></td>
  //                 <td>{el?.data?.keyword_text?.new_value ?? ''}</td>
  //                 <td></td>
  //                 <td></td>
  //               </tr>
  //             );
  //           })}
  //         </tbody>
  //       </table>
  //     );
  //   },
  //   showExpandColumn: true,
  //   expandHeaderColumnRenderer: () => "",
  //   expandColumnRenderer: ({ expanded }) => {
  //     if (expanded) {
  //       return <i className="ri-arrow-down-s-line"></i>;
  //     }
  //     return <i className="ri-arrow-right-s-line"></i>;
  //   },
  // };

  const tableId = 'history_data';
  const { pagination } = TablePagination(tableData, tableId, 10);

  return (
    <ToolkitProvider
      bootstrap4
      keyField="id"
      data={tableData || []}
      columns={columns}
      columnToggle
      search
    >
      {
        props => (
          <>
            <div className='title-list-block'>
              <h5 className="m-0">Change History</h5>
              <CommonSearchBar searchProps={props.searchProps} />
              <Dropdown className="status-dropdown text-end mb-0 ms-auto" autoClose="outside">
                <Dropdown.Toggle id="analytics-dropdown" className='btn-sm'><i className="ri-layout-grid-line font-size-14 me-1"></i> Columns</Dropdown.Toggle>
                <Dropdown.Menu className='analytics-dropdown-menu'>
                  <CustomToggleList
                    {...props.columnToggleProps}
                    tableId={tableId}
                    initialHiddenColumns={[]}
                  />
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className='gtable keyword-table-block table-column-sticky'>
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(tableData, pagination)}
                loading={loading}
              // selectRow={selectRow}
              // expandRow={expandRow}
              // classes="table-expandrow"
              />
            </div>
          </>
        )
      }
    </ToolkitProvider>
  )
}

export default ChangeHistoryTable
