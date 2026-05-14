import React from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import CustomTable from '../../../../../components/table';
import { formatCash } from '../../../../../helper';

const SuggestedKeywordTable = ({ data, loading, setSelectKeyword, selectKeyword, setSelectKeywordList, selectKeywordList, setSearchValue, searchValue, setCheck }) => {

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
      if (selectKeywordList && selectKeywordList?.length > 0) {
        setSelectKeywordList([...selectKeywordList, row]);
      } else {
        setSelectKeywordList([row]);
      }
      if (!selectKeyword.includes(row?.keyword)) {
        setSelectKeyword([...selectKeyword, row?.keyword])
      }
    } else {
      setSelectKeyword(selectKeyword?.filter((j) => j != row.keyword));
      setSelectKeywordList(selectKeywordList?.filter((x) => x.keyword !== row.keyword));
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    const ids = rows;
    if (isSelect && ids?.length > 0) {
      setSelectKeywordList(ids);
      setSelectKeyword(ids?.map((el) => el?.keyword))
    } else {
      setSelectKeywordList([]);
      setSelectKeyword([]);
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
          <label className="form-label">Keyword Search from suggested list</label>
          <input
            type="search"
            className="form-control"
            placeholder='Search keyword'
            value={searchValue?.trimStart()}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Select keyword from suggested list:</label>
          <div className='suggested-list'>
            <CustomTable
              bootstrap4
              keyField="keyword"
              data={data?.filter((name) => name?.keyword?.match(new RegExp(searchValue, "i"))) || []}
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

export default SuggestedKeywordTable
