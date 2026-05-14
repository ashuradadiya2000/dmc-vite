import React, { useState } from 'react';
import CustomTable from '../../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import TablePagination from '../../../../../../components/table/table-pagination';
import { BrandedList } from '../../../common-data';
import ToolTipCustom from '../../../../../../components/tooltip';
import { getPagination } from '../../../../../../helper';

const OpportunityTableData = ({ data, loading }) => {
  const [selectValue, setSelectValue] = useState('branded');

  const dataList = [
    { keywords: 'Breadcrumbs', impressions: '77', clicks: '10', ctr: '12' },
    { keywords: 'FAQ', impressions: '78', clicks: '200', ctr: '15' },
    { keywords: 'Review Snippet', impressions: '100', clicks: '30', ctr: '4' },
    { keywords: 'Sitelink Checkbox', impressions: '70', clicks: '50', ctr: '10' },
  ]

  const columns = [
    {
      dataField: 'keywords',
      text: 'keywords',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.keywords ? item?.keywords : '-'}</span>
        )
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? item?.impressions : '0'}</>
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
      dataField: 'ctr',
      text: 'CTR',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.ctr ? <>{item?.ctr}%</> : '0%'}</>
        )
      },
    },
  ];

  const tableId = 'opportunity_table';
  const { pagination } = TablePagination(dataList, tableId, 10);
  return (
    <div className='section-block'>
      <div className='table-title-wrapper'>
        <h5>Top Opportunity Keywords <ToolTipCustom values="Top Opportunity Keywords" icons={<><i className="ri-information-line"></i></>} /></h5>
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

export default OpportunityTableData
