import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { isArrayValid, LoadingMessage, removeDuplicatesKeyword } from '../../../../../helper';
import { suggestionKeyword } from '../../../AddProjectForm/data';

const SuggestionsKeywords = ({ suggestionsList, setSuggestionsList, keywords, setSuggestionsKeywordList, suggestionsKeywordList, setSelectSuggestionsKeyword, selectSuggestionsKeyword, setMainSuggestionsList, setKeywords }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const table_name = localStorage.getItem('table_name');

  useEffect(() => {
    const sortedList = Array.isArray(suggestionKeyword)
      ? suggestionKeyword?.sort((a, b) => b?.avg_monthly_searches - a?.avg_monthly_searches)
      : [];
    setSuggestionsList(sortedList?.slice(0, 300));
    setMainSuggestionsList(suggestionKeyword);
  }, []);

  const handleOnSelect = (row, isSelect) => {
    if (isSelect) {
      if (!suggestionsKeywordList.some(item => item.keyword === row.keyword)) {
        const updatedSuggestionsList = [...suggestionsKeywordList, row];
        setSuggestionsKeywordList(updatedSuggestionsList);

        const updatedKeywords = `${keywords}\n${row.keyword}`.trim();
        const uniqueText = removeDuplicatesKeyword(updatedKeywords);
        setKeywords(uniqueText);
      }

      if (!selectSuggestionsKeyword.includes(row.keyword)) {
        setSelectSuggestionsKeyword([...selectSuggestionsKeyword, row.keyword]);
      }
    } else {
      const updatedSuggestionsList = suggestionsKeywordList.filter(item => item.keyword !== row.keyword);
      setSuggestionsKeywordList(updatedSuggestionsList);

      const updatedSelectKeywords = selectSuggestionsKeyword.filter(keyword => keyword !== row.keyword);
      setSelectSuggestionsKeyword(updatedSelectKeywords);

      const updatedKeywords = keywords
        ?.split('\n')
        ?.filter(keyword => keyword !== row.keyword)
        ?.join('\n');
      setKeywords(updatedKeywords);
    }
  };

  const handleOnSelectAll = (isSelect, rows) => {
    if (isSelect) {
      const selectedKeywords = rows?.map((el) => el?.keyword);
      setSelectSuggestionsKeyword(selectedKeywords);
      setSuggestionsKeywordList(rows);
      const newKeywords = rows?.map(row => row?.keyword).join('\n');
      const combinedKeywords = `${keywords || ''}\n${newKeywords}`.trim();
      const uniqueKeywords = removeDuplicatesKeyword(combinedKeywords);
      setKeywords(uniqueKeywords);
    } else {
      setSelectSuggestionsKeyword([]);
      setSuggestionsKeywordList([]);
      const deselectedKeywords = rows?.map((el) => el?.keyword);
      const updatedKeywords = keywords
        ?.split('\n')
        ?.filter(keyword => !deselectedKeywords.includes(keyword))
        ?.join('\n');
      setKeywords(updatedKeywords);
    }
  };

  const isAllSelected = suggestionsKeywordList?.length === suggestionsList?.length;
  const [searchValue, setSearchValue] = useState("");

  return (
    <>
      {suggestionsList?.length > 0 && <div className='searchbar-block'>
        <input
          type="search"
          className="form-control"
          placeholder='Search'
          value={searchValue?.trimStart()}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>}
      <div className="card-table">
        <div className="table-responsive-sm">
          <table className="table table-borderless mb-0">
            <thead>
              <tr>
                <th width={30}>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllSelected}
                      disabled={suggestionsList?.length === 0}
                      onChange={(e) => handleOnSelectAll(e.target.checked, suggestionsList)}
                    />
                  </div>
                </th>
                <th>Keyword Sug.</th>
                <th width={100}>Search Vol.</th>
                <th>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={4}><LoadingMessage /></td></tr> : <>
                {suggestionsList?.length > 0 ? <>
                  {isArrayValid(suggestionsList?.filter((name) => name?.keyword?.match(new RegExp(searchValue, "i"))) || [])?.map((el) => (
                    <tr key={el?.keyword}>
                      <td>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={selectSuggestionsKeyword?.includes(el?.keyword) ||
                              keywords.trim().toLowerCase().split('\n').includes(el?.keyword.trim().toLowerCase())}
                            // checked={selectSuggestionsKeyword?.includes(el?.keyword) || (keywords && keywords?.trim()?.toLowerCase()?.split('\n').includes(el?.keyword.trim()?.toLowerCase()))}
                            onChange={(e) => handleOnSelect(el, e.target.checked)}
                          />
                        </div>
                      </td>
                      <td>{el?.keyword}</td>
                      <td>{el?.avg_monthly_searches}</td>
                      <td>{el?.competition_index}</td>
                    </tr>
                  ))}</> : <tr><td colSpan={4}><div className='google-loading'>No Data Found</div></td></tr>}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default SuggestionsKeywords
