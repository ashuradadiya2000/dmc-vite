import React from 'react';
import CustomTable from '../../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import TablePagination from '../../../../../../components/table/table-pagination';
import { formatMoney, getPagination } from '../../../../../../helper';
import { Link } from 'react-router-dom';

const AllTableData = ({ data, loading,name }) => {

  const dataList = [
    {
      id: '1', issues: `First Contentful Paint (${name ? name : 'FCP'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'Sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
    {
      id: '2', issues: `First Contentful Paint (${name ? name : 'FCP'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'Sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
    {
      id: '3', issues: `First Contentful Paint (${name ? name : 'LCP'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'Sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
    {
      id: '4', issues: `First Contentful Paint (${name ? name : 'FCP'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'Sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
    {
      id: '5', issues: `First Contentful Paint (${name ? name : 'TBT'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'Sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
    {
      id: '6', issues: `First Contentful Paint (${name ? name : 'CLS'})...`, pages: '2', fixed: '10', new: '12', status: 'Resolved', item: [
        { url: 'https://www.austekhomeimprovements.com', 'referring_pages': '10', 'html_size': '201189', 'page_size': '200.7KB', 'loading_time': '3.327', 'ttfb': '0.001', 'sitemap': true, 'title': 'Pergolas Penrith |...' }
      ]
    },
  ]

  const columns = [
    {
      dataField: 'issues',
      text: 'Issues',
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'>{item?.issues ? item?.issues : '-'}</span>
        )
      },
    },
    {
      dataField: 'pages',
      text: 'pages',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.pages ? item?.pages : '0'}</>
        )
      },
    },
    {
      dataField: 'fixed',
      text: 'fixed',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.fixed ? item?.fixed : '0'}</>
        )
      },
    },
    {
      dataField: 'new',
      text: 'new',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.new ? item?.new : '0'}</>
        )
      },
    },
    {
      text: 'action',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <span style={{ cursor: 'pointer' }}><i className="ri-loop-right-line font-size-16 me-1"></i> Reset</span>
        )
      },
    },
    {
      dataField: 'status',
      text: 'Status',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.status ? item?.status : '-'}</>
        )
      },
    },
  ];

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table core-web-table">
          <tr>
            <th>URL</th>
            <th>Referring Pages</th>
            <th>HTML Size</th>
            <th>Page Size</th>
            <th>Loading Time</th>
            <th>TTFB</th>
            <th>Is In Sitemap</th>
            <th>Title</th>
          </tr>
          <tbody>
            {row?.item && row?.item?.length > 0 && row?.item?.map((el, i) => {
              return (
                <tr>
                  <td>{el?.url ? <><Link to={el?.url} target="_blank">{el?.url}</Link></> : ''}</td>
                  <td>{el?.referring_pages ? el?.referring_pages : ''}</td>
                  <td>{el?.html_size ? formatMoney(el?.html_size) : ''}</td>
                  <td>{el?.page_size ? el?.page_size : ''}</td>
                  <td>{el?.loading_time ? el?.loading_time : ''}</td>
                  <td>{el?.ttfb ? el?.ttfb : ''}</td>
                  <td>{el?.sitemap ? el?.sitemap : ''}</td>
                  <td>{el?.title ? el?.title : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    },
    showExpandColumn: true,
    expandHeaderColumnRenderer: () => "",
    expandColumnRenderer: ({ expanded }) => {
      if (expanded) {
        return <i className="ri-arrow-down-s-line"></i>;
      }
      return <i className="ri-arrow-right-s-line"></i>;
    },
  };

  const tableId = 'core_all_table';
  const { pagination } = TablePagination(dataList, tableId, 10);
  return (
    <div className='section-block'>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={dataList || []}
          expandRow={expandRow}
          columns={columns}
          pagination={getPagination(dataList, pagination)}
          loading={loading}
        />
      </div>
    </div>
  )
}

export default AllTableData
