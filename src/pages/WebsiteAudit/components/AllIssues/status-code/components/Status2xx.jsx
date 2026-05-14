import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar, isArrayValid } from '../../../../../../helper';
import ExportAuditStatusCodeData from '../../../../../../components/export-audit-table/audit-statuscode';

const Status2xxTableList = ({ data, loading }) => {
  const arrList = isArrayValid(data?.status_two_xx_pass_json)?.map(item => ({
    source_page_count: item?.ref_pages?.length,
    ...item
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
      text: "status code",
      headerStyle: () => {
        return { width: '20%', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.status_code}</>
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
          <span className='text-nowrap'> {data?.updated_at ? <>{moment(data?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'} </span>
        )
      },
    },
    {
      headerStyle: () => {
        return { width: '50px', minWidth: '50px' };
      },
      text: <span className='text-nowrap'>
        <ExportAuditStatusCodeData
          csvdata={arrList}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        row?.ref_pages?.length > 0 && <table className="table custom-table">
          <thead>
            <tr>
              <th className='ps-5' width={"5%"}>No.</th>
              <th>Referring Pages</th>
              <th>Referring Text</th>
            </tr>
          </thead>
          <tbody>
            {isArrayValid(row?.ref_pages)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className='ps-5' width={"5%"}>{i + 1}.</td>
                  <td className="white-space"> <span className='url-links'>{el?.link_from ? el?.link_from : '-'}<Link to={el?.link_from} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></td>
                  <td>{el?.text ? el?.text : '-'}</td>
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
  const tableId = 'status_two';
  const { pagination } = TablePagination(arrList, tableId, 10);

  return (
    <div className='table-inner-block'>
      <ToolkitProvider
        bootstrap4
        keyField="url"
        columns={columns}
        data={arrList || []}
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
                  pagination={arrList?.length > 10 ? pagination : ''}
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

export default Status2xxTableList
