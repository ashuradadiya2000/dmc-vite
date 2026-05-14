import React, { useState } from 'react';
import CustomTable from '../../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import TablePagination from '../../../../../../components/table/table-pagination';
import ToolTipCustom from '../../../../../../components/tooltip';
import { Link } from 'react-router-dom';
import { getPagination } from '../../../../../../helper';

const PerformingTableData = ({ data, loading }) => {
  const [selectValue, setSelectValue] = useState({ label: "Branded", value: "Branded" },);

  const dataList = [
    { pages: 'www.abc.com/services', clicks: '10', click_growth: '12' },
    { pages: 'www.abc.com/services', clicks: '200', click_growth: '15' },
    { pages: 'www.abc.com/services', clicks: '30', click_growth: '4' },
    { pages: 'www.abc.com/services', clicks: '50', click_growth: '10' },
  ]

  const columns = [
    {
      dataField: 'pages',
      text: 'pages',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <Link to={item?.pages} className='blue' target='_blank'>{item?.pages ? item?.pages : '-'}</Link>
        )
      },
    },
    {
      dataField: 'clicks',
      text: 'clicks',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.clicks ? item?.clicks : '0'}</>
        )
      },
    },
    {
      dataField: 'click_growth',
      text: 'click growth',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.click_growth ? <>{item?.click_growth}%</> : '0%'}</>
        )
      },
    },
  ];

  const tableId = 'slowgrowth_table';
  const { pagination } = TablePagination(dataList, tableId, 10);
  return (
    <div className='section-block'>
      <div className='table-title-wrapper'>
        <h5>Best Performing pages <ToolTipCustom values="Best Performing pages" icons={<><i className="ri-information-line"></i></>} /></h5>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={dataList || []}
          columns={columns}
          pagination={getPagination(dataList, pagination)}
          loading={loading}
        />
      </div>
    </div>
  )
}

export default PerformingTableData
