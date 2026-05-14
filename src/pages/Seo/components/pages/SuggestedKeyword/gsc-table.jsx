import React from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import CustomTable from '../../../../../components/table';
import { formatCash } from '../../../../../helper';

const GscKeywordTable = ({ data, loading, setSelectGscKeyword, selectGscKeyword, setSelectGscKeywordList, selectGscKeywordList, setGscSearchValue, gscSearchValue }) => {

  const columns = [
    {
      dataField: 'keyword',
      text: 'Search Query',
      headerClasses: "keyword-title",
      classes: 'keyword-title',
      formatter: (_, item) => {
        return (
          <OverlayTrigger key={item?.keyword} overlay={<Tooltip className="url-tooltip custom-tooltip" id={item?.keyword}>{item?.keyword}</Tooltip>}>
            <span className='text-nowrap'>{item?.keyword ? item?.keyword : "-"}</span>
          </OverlayTrigger>
        );
      },
    },
    {
      dataField: 'search_volume',
      text: 'Search Vol.',
      classes: 'text-center',
      headerStyle: () => {
        return { width: 120, minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <> {item?.search_volume ? (formatCash(item?.search_volume)) : '-'}</>
        );
      },
    },
    {
      dataField: 'keyword_difficulty',
      text: 'Keyword diff.',
      classes: 'text-center',
      headerStyle: () => {
        return { width: 120, minWidth: 120 };
      },
      formatter: (_, item) => {
        return (
          <> {item?.keyword_difficulty ? item?.keyword_difficulty : '-'}</>
        );
      },
    },
  ];

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (selectGscKeywordList && selectGscKeywordList?.length > 0) {
        setSelectGscKeywordList([...selectGscKeywordList, row]);
      } else {
        setSelectGscKeywordList([row]);
      }
      if (!selectGscKeyword.includes(row?.keyword)) {
        setSelectGscKeyword([...selectGscKeyword, row?.keyword])
      }
    } else {
      setSelectGscKeyword(selectGscKeyword?.filter((j) => j != row.keyword));
      setSelectGscKeywordList(selectGscKeywordList?.filter((x) => x.keyword !== row.keyword));
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    if (isSelect && ids?.length > 0) {
      setSelectGscKeywordList(ids);
      setSelectGscKeyword(ids?.map((el) => el?.keyword))
    } else {
      setSelectGscKeywordList([]);
      setSelectGscKeyword([]);
    }
  };

  const selectRow = {
    mode: "checkbox",
    onSelect: handleOnSelect,
    onSelectAll: handleOnSelectAll,
  };

  return (
    <>
      <form>
        <div className="form-group mb-3">
          <label className="form-label">Keyword Search From Google planner List</label>
          <input
            type="search"
            className="form-control"
            placeholder='Search keyword'
            value={gscSearchValue?.trimStart()}
            onChange={(e) => setGscSearchValue(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Select keyword from Google planner list:</label>
          <div className='suggested-list'>
            <CustomTable
              bootstrap4
              keyField="keyword"
              data={data?.filter((name) => name?.keyword?.match(new RegExp(gscSearchValue, "i"))) || []}
              columns={columns.sort((a, b) => a.id - b.id)}
              selectRow={selectRow}
              loading={loading}
            />
          </div>
        </div>
      </form>
    </>
  )
}

export default GscKeywordTable
