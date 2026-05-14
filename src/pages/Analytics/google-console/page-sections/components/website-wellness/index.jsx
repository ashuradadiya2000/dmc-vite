import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import TablePagination from '../../../../../../components/table/table-pagination';
import CustomTable from '../../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import ValidationStatus from '../overview/validation-status';
import { getPagination } from '../../../../../../helper';

const WellnessTab = () => {
  const totalSegments = 25; // Total bars in the arc
  const filledSegments = 9; // Number of green bars
  const emptySegments = totalSegments - filledSegments;

  const dataList = [
    ...Array(filledSegments).fill({ value: 1, color: '#4BD569' }), // Green filled bars
    ...Array(emptySegments).fill({ value: 1, color: '#FFFFFF1A' }), // Gray empty bars
  ];
  const dataTableList = [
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
  const { pagination } = TablePagination(dataTableList, tableId, 10);
  return (
    <div className='wellness-tab-block'>
      <div className='wellness-chart-banner'>
        <div className='row text-center align-items-center g-4'>
          <div className='col-md-6'>
            <div className='wellness-chart' style={{ '--height': 310 / 2 + 'px' }}>
              <ResponsiveContainer width={300} height={300}>
                <PieChart>
                  <Pie
                    data={dataList}
                    startAngle={180}
                    endAngle={0}
                    innerRadius={75}
                    dataKey="value"
                    paddingAngle={2}
                    cornerRadius={5}
                    stroke="none"
                  >
                    {dataList.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className='chart-text'> -B </div>
            </div>
            <div className='chart-content-block'>
              <h5>Your page could be better</h5>
              <button className='btn btn-sm btn-danger'>Recommendations: 5</button>
            </div>
          </div>
          <div className='col-md-6'>
            <div className='chart-banner-img'>
              <img src={require('../../../../../../assets/images/gsc-wellness-banner.png')} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={dataTableList || []}
          columns={columns}
          pagination={getPagination(dataTableList, pagination)}
          // loading={loading}
        />
      </div>
    </div>
  )
}

export default WellnessTab
