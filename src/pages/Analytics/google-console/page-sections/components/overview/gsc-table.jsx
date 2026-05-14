import React, { useState } from 'react';
import CustomTable from '../../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import TablePagination from '../../../../../../components/table/table-pagination';
import { BrandedList } from '../../../common-data';
import ToolTipCustom from '../../../../../../components/tooltip';
import ValidationStatus from './validation-status';
import { getPagination } from '../../../../../../helper';

const GscTableData = ({ data, loading }) => {
  const [selectValue, setSelectValue] = useState('branded');

  const dataList = [
    { issues: 'Page with redirect', source: 'Website', pages_affected: '87', validation_status: 'started', pages_affected: '87' },
    { issues: 'Excluded by no-index tag', source: 'Website', pages_affected: '90', validation_status: 'not_started', pages_affected: '90' },
    { issues: 'Not found /404', source: 'Website', pages_affected: '50', validation_status: 'passed', pages_affected: '50' },
    { issues: 'Soft 404', source: 'Website', pages_affected: '52', validation_status: 'started', pages_affected: '52' },
    { issues: 'Crawled currently not indexed', source: 'Website', pages_affected: '73', validation_status: 'not_started', pages_affected: '73' },
    { issues: 'Discovered currently but not indexed', source: 'Website', pages_affected: '20', validation_status: 'passed', pages_affected: '20' },
  ]

  const columns = [
    {
      dataField: 'issues',
      text: 'Issues',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.issues ? item?.issues : '-'}</span>
        )
      },
    },
    {
      dataField: 'source',
      text: 'Source',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.source ? item?.source : '0'}</>
        )
      },
    },
    {
      dataField: 'pages_affected',
      text: 'Pages Affected',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.pages_affected ? item?.pages_affected : '0'}</>
        )
      },
    },
    {
      dataField: 'validation_status',
      text: 'Validation Status',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <><ValidationStatus selected={item?.validation_status} rowId={item?.id} /></>
        )
      },
    },
    {
      text: 'Actions',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <><ValidationStatus selected={item?.validation_status} rowId={item?.id} /></>
        )
      },
    },
  ];

  const tableId = 'gscissues_table';
  const { pagination } = TablePagination(dataList, tableId, 10);
  return (
    <div className='section-block'>
      <div className='table-title-wrapper'>
        <h5>GSC Issues <ToolTipCustom values="GSC Issues" icons={<><i className="ri-information-line"></i></>} /></h5>
        <BrandedList
          value={selectValue ?? ''}
          onChange={(obj) => {
            setSelectValue(obj);
          }}
        />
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

export default GscTableData
