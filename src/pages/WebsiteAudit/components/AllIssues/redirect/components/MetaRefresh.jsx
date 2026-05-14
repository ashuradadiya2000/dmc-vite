import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ExportAuditRedirectData from '../../../../../../components/export-audit-table/audit-redirect';
import { CommonSearchBar } from '../../../../../../helper';

const MetaRefreshTableList = ({ data, loading }) => {
  const [arrList, setarrList] = useState();
  useEffect(() => {
    if (data?.meta_refresh_redirect_error_json && Array.isArray(data?.meta_refresh_redirect_error_json) && data?.meta_refresh_redirect_error_json?.length) {
      setarrList(data?.meta_refresh_redirect_error_json)
    }
  }, [data?.meta_refresh_redirect_error_json])
  const columns = [
    {
      dataField: "url",
      text: 'Page URL',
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
      dataField: "last_url_status_code",
      text: 'status code',
      formatter: (_, item) => {
        return (
          <>{item?.last_url_status_code ? item?.last_url_status_code : '-'}</>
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
        <ExportAuditRedirectData
          csvdata={arrList}
          date={data?.updated_at}
          label="status_code"
        />
      </span>
    },
  ];
  const tableId = 'redirect_for_five';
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

export default MetaRefreshTableList
