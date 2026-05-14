import { Link } from 'react-router-dom';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import moment from 'moment';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar, isArrayValid } from '../../../../../../helper';
import ExportAuditDuplicateH1Data from '../../../../../../components/export-audit-table/audit-duplicateh1';
import { useEffect, useState } from 'react';

const DuplicateTableList = ({ data, loading }) => {
  const [groupData, setGroupData] = useState([]);

  const removeDuplicateUrls = (data) => {
    return data?.map(obj => {
      const uniqueUrls = new Set();
      const uniqueItems = obj?.items?.filter(item => {
        if (uniqueUrls.has(item?.url)) {
          return false;
        }
        uniqueUrls.add(item?.url);
        return true;
      });
      return { ...obj, items: uniqueItems, duplicates_page_count: uniqueItems?.length };
    });
  };
  useEffect(() => {
    if (data?.h1_dup_error_json) {
      const groupedData = {};
      data?.h1_dup_error_json?.forEach(item => {
        const h1DuplicateKeys = Object.values(item?.h1_duplicate);
        h1DuplicateKeys.forEach(key => {
          if (!groupedData[key]) {
            groupedData[key] = [];
          }
          groupedData[key].push(item);
        });
      });
      const arrayList = Object.entries(groupedData)?.map(([title, items]) => ({
        updated_date: data?.updated_at,
        title,
        items
      }));
      const uniqueDataList = removeDuplicateUrls(arrayList);
      setGroupData(uniqueDataList);
    }
  }, [data?.h1_dup_error_json]);


  const columns = [
    {
      dataField: "title",
      text: 'Headings',
      sort: true,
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
          <span className='text-nowrap'> {data?.updated_at ? <>{moment(data?.updated_at).format("DD MMM YYYY (hh:mm)")}</> : '-'} </span>
        )
      },
    },
    {
      headerStyle: () => {
        return { width: '50px', minWidth: '50px' };
      },
      text: <span className='text-nowrap'>
        <ExportAuditDuplicateH1Data
          csvdata={groupData}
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
          <thead>
            <tr>
              <th className="ps-5">No.</th>
              <th>page URL</th>
            </tr>
          </thead>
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
  const tableId = 'dubh1_title';
  const { pagination } = TablePagination(groupData, tableId, 10);
  return (
    <>
      <div className='table-inner-block'>
        <ToolkitProvider
          bootstrap4
          keyField="title"
          columns={columns}
          data={groupData || []}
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
                    pagination={groupData?.length > 10 ? pagination : ''}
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

export default DuplicateTableList
