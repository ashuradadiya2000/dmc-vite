import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ExportAuditWordData from '../../../../../../components/export-audit-table/audit-wordcount';
import { CommonSearchBar } from '../../../../../../helper';

const DescConsistencyTableList = ({ data, loading }) => {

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
      dataField: "score",
      text: "score",
      sort: true,
      headerStyle: () => {
        return { width: '20%', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.score ? item?.score : '0'}</>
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
        <ExportAuditWordData
          csvdata={data?.desc_consistency_notice_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const tableId = 'desc_consistency';
  const { pagination } = TablePagination(data?.desc_consistency_notice_json, tableId, 10);

  return (
    <div className='table-inner-block'>
      <ToolkitProvider
        bootstrap4
        keyField="url"
        columns={columns}
        data={data?.desc_consistency_notice_json || []}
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
                  pagination={data?.desc_consistency_notice_json?.length > 10 ? pagination : ''}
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

export default DescConsistencyTableList
