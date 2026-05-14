import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ExportAuditWordData from '../../../../../../components/export-audit-table/audit-wordcount';
import { CommonSearchBar, isArrayValid } from '../../../../../../helper';
const DupContentTableList = ({data,loading}) => {

  const columns = [
    {
      dataField: "url",
      text: 'Page URL',
      sort:true,
      formatter: (_, item) => {
        return(
          <><span className='url-links'>{item?.url ? item?.url : '-'}<Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></>
        )
      },
    },
    {
      dataField: "count",
      text: "count",
      sort:true,
      headerStyle: () => {
        return { width: '20%',minWidth:'100px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.count ? item?.count : '0'}</>
        )
      },
    },
    {
      text: 'Discovered',
      headerStyle: () => {
        return { width: '120px',minWidth:'120px' };
      },
      formatter: (_, item) => {
        return (
          <span className='text-nowrap'> {data?.updated_at ? <>{moment(data?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'} </span>
        )
      },
    },
    {
      headerStyle: () => {
        return { width: '50px',minWidth:'50px' };
      },
      text: <span className='text-nowrap'>
        <ExportAuditWordData
          csvdata={data?.dup_content_war_json}
          date={data?.updated_at}
        />
      </span>
    },
  ];

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        row?.reference?.length > 0 && <table className="table custom-table">
          <thead>
            <tr>
              <th className='ps-5' width={"5%"}>No.</th>
              <th>Referring Pages</th>
              <th>Similarity</th>
            </tr>
          </thead>
          <tbody>
            {isArrayValid(row?.reference)?.map((el, i) => {
              return (
              <tr key={i}>
                <td className='ps-5' width={"5%"}>{i+1}.</td>
                <td className="white-space"><span className='url-links'>{el?.url ? el?.url : '-'}<Link to={el?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></td>
                <td>{el?.similarity ? el?.similarity : '-'}</td>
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
  const tableId = 'dup_content';
  const { pagination } = TablePagination(data?.dup_content_war_json, tableId,10);

  return (
    <div className='table-inner-block'>
      <ToolkitProvider
        bootstrap4
        keyField="url"
        columns={columns}
        data={data?.dup_content_war_json || []}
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
                  expandRow={expandRow}
                  { ...props.baseProps }
                  pagination={data?.dup_content_war_json?.length > 10 ? pagination : ''}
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

export default DupContentTableList
