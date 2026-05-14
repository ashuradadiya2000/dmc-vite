import { Link } from "react-router-dom";
import { formatCash, getPagination, isArrayValid } from "../../../../helper";
import TablePagination from "../../../../components/table/table-pagination";
import CustomTable from "../../../../components/table";

const CommonTable = ({ tabKey, data, loading }) => {
  const isGainer = tabKey === "topgainers";

  const columns = [
    {
      id: 1,
      dataField: "href",
      text: "URL in SERP",
      formatter: (_, item) => {
        const newUrl = item?.href && new URL(item?.href);
        return (
          <>
            {(item?.href === null || item?.href === 'None') ? '' : <Link to={newUrl?.origin} target='_blank'>{item?.href}</Link>}
          </>
        )
      }
    },
    {
      id: 1,
      dataField: "keywordTotal",
      text: "Total Keyword",
      sort: true,
      headerStyle: () => {
        return { width: '25%' };
      },
    },
    {
      id: 3,
      dataField: "maxAverageTotal",
      text: "Average Search Volume",
      sort: true,
      headerStyle: () => {
        return { width: '25%' };
      },
      formatter: (_, item) => {
        return (
          <span className="d-flex align-items-center">
            {parseInt(item?.maxAverageTotal)}
            {item?.maxAverageTotal && item?.avgKeywordTotal ? (
              <>
                {item?.avgKeywordTotal >= 1 ? (
                  <span className={isGainer ? "text-success" : "text-danger"}>
                    <i className={`ri-arrow-${isGainer ? "up" : "down"}-s-fill font-size-14`} ></i>
                    {item?.avgKeywordTotal}
                  </span>
                ) : (
                  <span className="text-danger">
                    <i className="ri-arrow-down-s-fill font-size-14"></i>
                    {Math.abs(item?.avgKeywordTotal).toFixed(2)}
                  </span>
                )}
              </>
            ) : (
              ""
            )}
            <text className="ms-2">
              ({item?.items?.reduce((prev, accu) => prev + accu.search_volume, 0)})
            </text>
          </span>
        )
      }
    },
  ];

  const expandRow = {
    renderer: (row) => {
      return (
        <table className="table custom-table">
          <thead>
            <tr>
              <th width="30" className="expand-cell"></th>
              <th>Keyword</th>
              <th width="25%">Ranking</th>
              <th width="25%">Search Vol.</th>
            </tr>
          </thead>
          <tbody>
            {isArrayValid(row.items)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className="expand-cell"></td>
                  <td>{el.keyword}</td>
                  <td>{el.position}</td>
                  <td>{formatCash(el.search_volume)}</td>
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
    // clickToSelect: true,
    clickToExpand: true,
  };

  const tableId = tabKey;
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <CustomTable
        bootstrap4
        keyField="href"
        data={data || []}
        columns={columns.sort((a, b) => a.id - b.id)}
        expandRow={expandRow}
        selectRow={selectRow}
        pagination={getPagination(data, pagination)}
        loading={loading}
      />
    </>
  );
};

export default CommonTable;
