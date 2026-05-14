import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import { CommonSearchBar, isArrayValid } from '../../../../../../helper';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import ExportAuditDescriptionData from '../../../../../../components/export-audit-table/audit-description-tables';

const DuplicateDesTableList = ({ data, loading }) => {
  const groupedArray = data?.desc_dup_error_json?.reduce((acc, obj) => {
    const title = obj?.description;
    acc[title] = [...(acc[title] || []), obj];
    return acc;
  }, {});

  const dataListArr = Object.entries(groupedArray || {}).map(([title, items]) => ({
    updated_date: data?.updated_at,
    duplicates_page_count: items?.length,
    title,
    items
  }));
  const columns = [
    {
      dataField: "title",
      text: 'Title Tag',
      formatter: (_, item) => {
        return (
          <>{item?.title ? item?.title : '-'}</>
        )
      },
    },
    {
      dataField: "duplicates_page_count",
      text: "Duplicates",
      sort: true,
      headerStyle: () => {
        return { width: '20%', minWidth: '100px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.duplicates_page_count ? item?.duplicates_page_count : '0'} pages</>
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
        <ExportAuditDescriptionData
          csvdata={data?.desc_dup_error_json}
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
            {isArrayValid(row?.items)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className='ps-5' width={"5%"}>{i + 1}.</td>
                  <td className="white-space"> <span className='url-links'>{el?.url ? el?.url : '-'}<Link to={el?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link></span></td>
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
  const tableId = 'dub_title';
  const { pagination } = TablePagination(dataListArr, tableId, 10);

  return (
    <>
      <div className='table-inner-block'>
        <ToolkitProvider
          bootstrap4
          keyField="title"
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
    </>
  )
}

export default DuplicateDesTableList
