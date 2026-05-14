
import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar, isArrayValid} from '../../../../../../helper';
import ExportAuditMultipleH1Data from '../../../../../../components/export-audit-table/audit-multipleh1';

const MultipleH1TableList = ({ data, loading }) => {
  const columns = [
    {
      dataField: "url",
      text: 'page URL',
      sort: true,
      headerStyle: () => {
        return { width: '45%', minWidth: '45%' };
      },
      formatter: (_, item) => {
        return (
          <><span className='url-links'>{item?.url ? item?.url : '-'}<Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></>
        )
      },
    },
    {
      dataField: "h1_count",
      text: 'H1 count',
      sort: true,
      headerStyle: () => {
        return { width: '35%', minWidth: '250px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.h1_count ? item?.h1_count : 0}</>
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
      text: <span className='text-nowrap'>
        <ExportAuditMultipleH1Data
          csvdata={data?.h1_multi_error_json}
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
          <tbody>
            {isArrayValid(row?.h1_tag)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className="white-space ps-5"> {el ? el : '-'}</td>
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
  const tableId = 'missingh1_title';
  const { pagination } = TablePagination(data?.h1_multi_error_json, tableId, 10);
  return (
    <>
      <div className='table-inner-block'>
        <ToolkitProvider
          bootstrap4
          keyField="seo_unique_id"
          columns={columns}
          data={data?.h1_multi_error_json || []}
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
                    pagination={data?.h1_multi_error_json?.length > 10 ? pagination : ''}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>
    </>
  )
}

export default MultipleH1TableList
