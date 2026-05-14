import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ExportAuditData from '../../../../../../components/export-audit-table/audit-data';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar } from '../../../../../../helper';

const BelowTableList = ({ data, loading }) => {
  const columns = [
    {
      dataField: "url",
      text: 'page URL',
      classes: 'ps-4',
      headerClasses: 'ps-4',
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
      dataField: "title",
      text: 'title',
      headerStyle: () => {
        return { width: '35%', minWidth: '250px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.title ? item?.title : '-'}</>
        )
      },
    },
    {
      dataField: "title_len",
      text: 'title Length',
      sort: true,
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.title_len ? item?.title_len : '-'}</>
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
        <ExportAuditData
          csvdata={data?.title_below_thirty_char_war_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const tableId = 'title_below_thirty';
  const { pagination } = TablePagination(data?.title_below_thirty_char_war_json, tableId, 10);
  return (
    <>
      <div className='table-inner-block'>
        <ToolkitProvider
          bootstrap4
          keyField="title"
          columns={columns}
          data={data?.title_below_thirty_char_war_json || []}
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
                    pagination={data?.title_below_thirty_char_war_json?.length > 10 ? pagination : ''}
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

export default BelowTableList
