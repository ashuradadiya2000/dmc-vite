import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ExportAuditDescriptionData from '../../../../../../components/export-audit-table/audit-description-tables';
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
      dataField: "description",
      text: 'description',
      headerStyle: () => {
        return { width: '35%', minWidth: '250px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.description ? item?.description : '-'}</>
        )
      },
    },
    {
      dataField: "desc_len",
      text: 'desc Length',
      sort: true,
      headerStyle: () => {
        return { width: '120px', minWidth: '120px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.desc_len ? item?.desc_len : '-'}</>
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
        <ExportAuditDescriptionData
          csvdata={data?.desc_over_one_fifty_five_char_war_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];
  const tableId = 'desc_over_one';
  const { pagination } = TablePagination(data?.desc_over_one_fifty_five_char_war_json, tableId, 10);
  return (
    <>
      <div className='table-inner-block'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          columns={columns}
          data={data?.desc_over_one_fifty_five_char_war_json || []}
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
                    pagination={data?.desc_over_one_fifty_five_char_war_json?.length > 10 ? pagination : ''}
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
