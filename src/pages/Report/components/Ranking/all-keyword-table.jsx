import { OverlayTrigger, Popover, Tooltip } from 'react-bootstrap';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../../../components/table';
import TablePagination from '../../../../components/table/table-pagination';
import { formatCash, getPagination, isArrayValid } from '../../../../helper';
import moment from 'moment';
import map_ranking from "../../../../assets/images/icons/local_pack.png";
import { Link } from 'react-router-dom';

const AllKeywordTable = ({ data, loading, dateColumn, currentItem }) => {
  const storedArrayList = localStorage.getItem('listkeyword');
  const parsedArrayList = storedArrayList ? JSON.parse(storedArrayList) : {};
  const tableId = 'report_list_keyword';

  const baseColumns = [
    {
      dataField: 'keyword',
      text: 'Keyword',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      hidden: parsedArrayList?.keyword === true,
      headerStyle: () => ({ minWidth: 300, width: 300 }),
      formatter: (_, item) => (
        <span className='tooltip-title-block'>
          <OverlayTrigger
            overlay={<Tooltip className="url-tooltip custom-tooltip">{item?.keyword}</Tooltip>}
          >
            <div className='title-list'>{item?.keyword}</div>
          </OverlayTrigger>
        </span>
      ),
    },
    {
      dataField: 'search_volume',
      text: 'Search Vol.',
      sort: true,
      hidden: Array.isArray(currentItem?.columns_display) && currentItem?.columns_display?.find(el => el?.value === 'search_volume') ? false : true,
      headerStyle: () => ({ minWidth: 100, width: 100 }),
      formatter: (_, item) => item?.status === 1 ? formatCash(item?.search_volume) : "Updating",
    },
    {
      dataField: 'keyword_difficulty',
      text: 'Difficulties',
      hidden: Array.isArray(currentItem?.columns_display) && currentItem?.columns_display?.find(el => el?.value === 'difficulties') ? false : true,
      headerStyle: () => ({ minWidth: 100, width: 100 }),
      formatter: (_, item) => item?.status === 1 ? item?.keyword_difficulty : "Updating",
    },
    {
      dataField: 'href',
      text: 'URL',
      hidden: Array.isArray(currentItem?.columns_display) && currentItem?.columns_display?.find(el => el?.value === 'url') ? false : true,
      headerStyle: () => ({ minWidth: 100, width: 100 }),
      formatter: (_, item) => {
        return item?.href == "None" ? (
          " - "
        ) : item?.is_updated == 1 ? (
          <>
            <span onClick={(e) => e.stopPropagation()}>
              {item?.href_tool_tip.length > 0 ?
                <OverlayTrigger
                  trigger={["focus"]}
                  rootClose
                  overlay={
                    <Popover id="popover-contained">
                      <Popover.Body>
                        <p className="mb-2">Url Changes History</p>
                        {isArrayValid(item?.href_tool_tip).map((el, i) => {
                          const newUrl = el?.href && new URL(el?.href);
                          return (
                            <div key={i} className="url-list">
                              <span>{el?.date}</span>
                              <Link to={newUrl?.origin} target="_blank"> {el?.href} </Link>
                            </div>
                          );
                        })
                        }
                      </Popover.Body>
                    </Popover>
                  }
                >
                  <button type="button" className="href-link" >
                    <i className="ri-link font-size-16"></i>
                  </button>
                </OverlayTrigger> : <span className="href-link text-dark"><i className="ri-link font-size-16"></i></span>}
              {item?.href_tool_tip?.length > 1 ? <><span className="link-count">{item?.href_tool_tip?.length}</span></> : ""}
            </span>
          </>
        ) : (
          "Updating"
        );
      },
    },
  ];

  // Helper: create ranking columns from date
  const generateRankingColumns = (chunk, chunkOffset = 0) => {
    return chunk.map((dateValue, index) => {
      const columnIndex = chunkOffset + index + 1;
      return {
        id: 5,
        dataField: `day_${columnIndex}.ranking`,
        text: moment(dateValue).format("DD MMM"),
        sort: true,
        hidden: Array.isArray(currentItem?.columns_display) && currentItem?.columns_display?.find(el => el?.value === 'ranking') ? false : true,
        sortFunc: (a, b, order) => {
          if (a == 0 || a == undefined) return 1;
          if (b == 0 || b == undefined) return -1;
          return order === 'asc' ? a - b : b - a;
        },
        headerStyle: () => ({ minWidth: 100, width: 100 }),
        formatter: (_, item) => {
          var daykey = item[`day_${index + 1}`]
          if (daykey) {
            return (
              <div className="d-flex align-items-center" key={index}>
                {item?.is_updated == 1 || daykey?.is_updated == 1 ? <>
                  {daykey?.ranking == 0 && daykey?.upDownRanking < 0 ? <>
                    {daykey?.ranking == 0 ? "-" : <span>{parseInt(daykey?.ranking)}</span>}
                  </>
                    :
                    daykey?.upDownRanking > 0 ?
                      <span>{parseInt(daykey?.ranking)}</span> :
                      daykey?.ranking == 0 && daykey?.upDownRanking == 0 ? '-' :
                        <span>{parseInt(daykey?.ranking)}</span>
                  }
                  {daykey?.google_map_ranking ? (
                    <span className="mx-1">
                      <img src={map_ranking} alt="Local Lack" />{" "}
                      {daykey?.google_map_ranking ?? ""}
                    </span>
                  ) : (
                    ""
                  )}
                  {daykey?.upDownRanking ? (
                    <>
                      {daykey?.upDownRanking >= 1 ? (
                        <span className="text-success">
                          <i className="ri-arrow-up-s-fill font-size-14"></i>
                          {daykey?.upDownRanking}
                        </span>
                      ) : (
                        <span className="text-danger">
                          <i className="ri-arrow-down-s-fill font-size-14"></i>
                          {Math.abs(daykey?.upDownRanking)}
                        </span>
                      )}
                    </>
                  ) : (
                    ""
                  )}
                </> : 'Updating'}
              </div>
            );
          } else {
            return '-'
          }
        },
      };
    });
  };

  const dateArray = Object.values(dateColumn || {});
  const dateWiseData = [];

  if (dateArray?.length > 0) {
    dateWiseData.push(dateArray?.slice(0, 7)); // First chunk: 7 items

    for (let i = 7; i < dateArray?.length; i += 9) {
      dateWiseData.push(dateArray?.slice(i, i + 9)); // Remaining chunks: 9 items
    }
  }

  if (!dateArray.length) return null;

  const validData = data?.length > 0 ? data : [];

  const showRanking = Array.isArray(currentItem?.columns_display) && currentItem?.columns_display?.some(el => el?.value === 'ranking');

  const renderTable = (columns, key, pagination) => (
    <div className="mb-4" key={key}>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={validData}
        columns={columns}
        columnToggle
      >
        {(props) => (
          <div className="gtable">
            <CustomTable
              {...props.baseProps}
              pagination={getPagination(validData, pagination)}
              loading={loading}
            />
          </div>
        )}
      </ToolkitProvider>
    </div>
  );
  return (
    <>
      {showRanking
        ? isArrayValid(dateWiseData)?.map((chunk, idx) => {
          const { pagination } = TablePagination(validData, `${tableId}_${idx}`, 10);
          const showBaseColumns = idx === 0;

          const columns = [
            baseColumns[0], // Always show keyword
            ...(showBaseColumns ? baseColumns.slice(1) : []),
            ...generateRankingColumns(chunk, idx * 7),
          ];

          return renderTable(columns, idx, pagination);
        })
        : renderTable(baseColumns, 'default', TablePagination(validData, `${tableId}_default`, 10).pagination)
      }
    </>
  );
};

export default AllKeywordTable;