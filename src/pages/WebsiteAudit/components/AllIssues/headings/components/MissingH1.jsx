import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ExportAuditData from '../../../../../../components/export-audit-table/audit-data';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar } from '../../../../../../helper';

const MissingH1TableList = ({ data, loading }) => {
  const columns = [
    {
      dataField: "url",
      text: 'page URL',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      sort: true,
      formatter: (_, item) => {
        return (
          <><span className='url-links'>{item?.url ? item?.url : '-'}<Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></>
        )
      },
    },
    {
      dataField: "title",
      text: 'Title',
      formatter: (_, item) => {
        return (
          <>{item?.title ? item?.title : '-'}</>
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
        <ExportAuditData
          csvdata={data?.h1_miss_error_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const tableId = 'missingh1_title';
  const { pagination } = TablePagination(data?.h1_miss_error_json, tableId, 10);

  return (
    <div className='table-inner-block'>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        columns={columns}
        data={data?.h1_miss_error_json || []}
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
                  pagination={data?.h1_miss_error_json?.length > 10 ? pagination : ''}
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

export default MissingH1TableList
