import React from "react";
import { Link } from "react-router-dom";
import { formatCash, isArrayValid } from "../../../../../../helper";
import { Spinner } from "react-bootstrap";
import TablePagination from "../../../../../../components/table/table-pagination";
import staticData from '../../json/SummaryGainers-data.json'; // Adjust the path accordingly
import CustomTable from "../../../../../../components/table";

const SummaryGainers = () => {  
  const data = staticData; // Use static data instead of props
  const loading = false; // Set loading to false since we're using static data

  const columns = [
    {
      id: 1,
      dataField: "href",
      text: "URL in SERP",
      formatter: (_, item) => {
        return (
          <>
            {(item?.href === null || item?.href === 'None') ? '' : <span className="blue">{item?.href}</span>}
          </>
        )
      }
    },
    {
      id: 2,
      dataField: "keywordTotal",
      text: "Total Keyword",
      headerStyle: () => {
        return { width: '25%' };
      },
    },
    {
      id: 3,
      dataField: "maxAverageTotal",
      text: "Average Positions",
      headerStyle: () => {
        return { width: '25%' };
      },
      formatter: (_, item) => {
        return (
          <span className="d-flex align-items-center">
            {parseInt(item?.maxAverageTotal)}
            {item?.maxAverageTotal && item?.avgKeywordTotal ? (
              <>
                {item?.avgKeywordTotal >= 1 ? 
                  <span className='text-success'> 
                    <i className="ri-arrow-up-s-fill font-size-14"></i> 
                    {item?.avgKeywordTotal} 
                  </span> : 
                  <span className='text-danger'>
                    <i className="ri-arrow-down-s-fill font-size-14"></i>
                    {Math.abs(item?.avgKeywordTotal).toFixed(2)} 
                  </span>}
              </>
            ) : ''}
          </span>
        )
      }
    },
  ];

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          {row?.items?.length > 0 ? (
            <thead>
              <tr>
                <th width="30" className="expand-cell"></th>
                <th>Keyword</th>
                <th width="25%">Ranking</th>
                <th width="25%">Search Vol.</th>
              </tr>
            </thead>
          ) : ''}
          <tbody>
            {isArrayValid(row?.items)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className="expand-cell"></td>
                  <td>{el?.keyword}</td>
                  <td>{el?.position}</td>
                  <td>{formatCash(el?.search_volume)}</td>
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

  const selectRow = {
    mode: "checkbox",
    clickToExpand: true,
  };
  
  const tableId = 'topgainer';
  const { pagination } = TablePagination(data, tableId, 10);
  
  return (
    <>
      <CustomTable
        keyField="href"
        data={data || []}
        columns={columns.sort((a, b) => a.id - b.id)}
        expandRow={expandRow}
        selectRow={selectRow}
        pagination={pagination}
        loading={loading}
      />
    </>
  );
};

export default SummaryGainers;
