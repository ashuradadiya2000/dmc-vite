import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar, isArrayValid } from '../../../../../../helper';
import ExportAuditInternalData from '../../../../../../components/export-audit-table/audit-internal';

const NonDescriptiveTableList = ({ data, loading }) => {
  const groupedArray = data?.int_link_non_desc_text_sug_json?.reduce((acc, obj) => {
    const pageUrl = obj?.pageUrl;
    acc[pageUrl] = [...(acc[pageUrl] || []), obj];
    return acc;
  }, {});

  const dataListArr = Object.entries(groupedArray || {}).map(([url, items]) => ({
    updated_date: data?.updated_at,
    source_page_count: items?.length,
    url,
    items
  }));

  const columns = [
    {
      dataField: "url",
      text: 'Page URL',
      sort: true,
      formatter: (_, item) => {
        return (
          <><span className='url-links'>{item?.url ? item?.url : '-'}<Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></>
        )
      },
    },
    {
      dataField: "source_page_count",
      text: "Source Page",
      sort: true,
      headerStyle: () => {
        return { width: '20%', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.source_page_count ? item?.source_page_count : '0'} pages</>
        )
      },
    },
    {
      text: 'Discovered',
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'> {item?.updated_date ? <>{moment(item?.updated_date).format("DD MMM YYYY (hh:mm)")}</> : '-'} </span>
        )
      },
    },
    {
      headerStyle: () => {
        return { width: '50px', minWidth: '50px' };
      },
      text: <span className='text-nowrap'>
        <ExportAuditInternalData
          csvdata={data?.int_link_non_desc_text_sug_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          {/* <thead>
            <tr>
              <th></th>
              <th></th>
              <th style={{width:'20%',minWidth:'100px'}}></th>
              <th style={{width:'140px',minWidth:'140px'}}></th>
              <th style={{width:'50px',minWidth:'50px'}}></th>
            </tr>
          </thead> */}
          <tbody>
            {isArrayValid(row?.items)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className='ps-5' width={"33px"}>{i + 1}.</td>
                  <td className="white-space"> <span className='url-links'>{el?.intUrl ? el?.intUrl : '-'}<Link to={el?.intUrl} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></td>
                  <td style={{ width: '20%', minWidth: '100px' }}>{el?.intNonDesText ? el?.intNonDesText : '-'}</td>
                  <td style={{ width: '140px', minWidth: '140px' }}></td>
                  <td style={{ width: '50px', minWidth: '50px' }}></td>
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
  const tableId = 'nofollow_link';
  const { pagination } = TablePagination(dataListArr, tableId, 10);

  return (
    <div className='table-inner-block'>
      <ToolkitProvider
        bootstrap4
        keyField="url"
        columns={columns}
        data={dataListArr || []}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block'>
                <CommonSearchBar searchProps={props.searchProps} placeholder="Filter by Page URL" />
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  expandRow={expandRow}
                  pagination={dataListArr?.length > 10 ? pagination : ''}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </div>
  )
}

export default NonDescriptiveTableList
