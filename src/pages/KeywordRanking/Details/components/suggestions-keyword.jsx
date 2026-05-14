import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { KeywordSuggestion } from '../../../../services/keyword-ranking';
import { errorToast, isArrayValid, LoadingMessage, removeDuplicatesKeyword } from '../../../../helper';

const SuggestionsKeywords = ({ suggestionsList, setSuggestionsList, keywords, setSuggestionsKeywordList, suggestionsKeywordList, setSelectSuggestionsKeyword, selectSuggestionsKeyword, setMainSuggestionsList, setKeywords }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const table_name = localStorage.getItem('table_name');
  const add_project_status = localStorage.getItem('add_project_status');
  const connect_setup_project = localStorage.getItem("connect_setup_project");
  const project_url = localStorage.getItem('project_url');

  const getKeywordSuggestion = async () => {
    try {
      setLoading(true);
      const project_id = id ? id : table_name
      const { data, status } = await KeywordSuggestion(atob(project_id));
      if (status === 200) {
        const sortedList = Array.isArray(data?.data) ? data.data.sort((a, b) => b?.avg_monthly_searches - a?.avg_monthly_searches) : [];
        setSuggestionsList(sortedList?.slice(0, 50));
        setMainSuggestionsList(sortedList);
        if (add_project_status || connect_setup_project || project_url === 'false') {
          const sugKeywordList = sortedList?.slice(0, 5)?.map(item => item?.keyword).join('\n');
          setKeywords(sugKeywordList)
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (id, table_name) {
      getKeywordSuggestion();
    }
  }, [id, table_name]);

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

      const updatedKeywords = keywords?.split('\n')?.filter(keyword => keyword !== row.keyword)?.join('\n');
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
      const updatedKeywords = keywords?.split('\n')?.filter(keyword => !deselectedKeywords.includes(keyword))?.join('\n');
      setKeywords(updatedKeywords);
    }
  };

  const isAllSelected = suggestionsKeywordList?.length === suggestionsList?.length;
  const [searchValue, setSearchValue] = useState("");

  const keywordList = keywords?.split('\n')?.map(ele => ele?.trim())?.filter(ele => ele);
  const sortedData = suggestionsList?.sort((a, b) => {
    const aInData1 = keywordList?.includes(a.keyword);
    const bInData1 = keywordList?.includes(b.keyword);
    if (aInData1 && !bInData1) return -1;
    if (!aInData1 && bInData1) return 1;
    if (aInData1 && bInData1) {
      return b.avg_monthly_searches - a.avg_monthly_searches;
    }
    return b.avg_monthly_searches - a.avg_monthly_searches;
  });

  useEffect(() => {
    if (sortedData) {
      setSuggestionsList(sortedData);
    }
  }, [sortedData]);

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
                            checked={selectSuggestionsKeyword?.includes(el?.keyword) || keywords.trim().toLowerCase().split('\n').includes(el?.keyword.trim().toLowerCase())}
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
