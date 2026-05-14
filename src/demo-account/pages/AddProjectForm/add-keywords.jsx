import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { isArrayValid, removeDuplicatesKeyword } from '../../../helper';
import SuggestionsKeywords from '../KeywordRanking/Details/components/suggestions-keyword';
import SelectOrCreateGroupKeyword from '../KeywordRanking/Details/components/SelectOrCreateGroupKeyword';
import CountryCard from './country-card';
import { userProfileData } from '../ProfileManagements/data';

const AddKeywordsModal = ({ setStep, countryList, competitor_page }) => {
  const [keywords, setKeywords] = useState("");
  const [keywordRange, setKeywordRange] = useState('');
  const [suggestionsKeywordList, setSuggestionsKeywordList] = useState([]);
  const [selectSuggestionsKeyword, setSelectSuggestionsKeyword] = useState([]);
  const [suggestionsList, setSuggestionsList] = useState([]);
  const [mainSuggestionsList, setMainSuggestionsList] = useState([]);
  const [keywordCount, setKeywordCount] = useState(null);
  const [addLoading, setAddLoading] = useState(false);
  const [keywordError, setKeywordError] = useState("");
  const project_key = localStorage.getItem('project_key')
  const [newGroup, setNewGroup] = useState({
    group_name: 'General',
  });

  useEffect(() => {
    const userSubDetails = userProfileData?.user_sub_details;
    if (Array.isArray(userSubDetails)) {
      isArrayValid(userSubDetails)?.some((item) => {
        if (item?.subscription_json) {
          const subscription = JSON.parse(item?.subscription_json);
          if (subscription?.keyword_range?.keyword_range) {
            return setKeywordRange(subscription?.keyword_range?.keyword_range)
          }
        }
        return false;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const keywordTotal = keywordCount ?? 0;
  const keywordTotalCount = (keywordTotal * 100) / keywordRange;

  const handleOnchangeKeyword = (e) => {
    const formattedInput = e.target.value?.replace(/,\s*/g, '\n')?.replace(/\n\s*\n/g, "\n");
    setKeywords(formattedInput);
    if (e.key === 'Enter') {
      const keywordsToRemove = formattedInput.split('\n');
      const filteredData = suggestionsKeywordList?.filter(item => keywordsToRemove?.includes(item?.keyword));
      setSuggestionsKeywordList(filteredData);
      const filteredKeywords = filteredData?.map(item => item?.keyword);
      setSelectSuggestionsKeyword(filteredKeywords);
    } else {
      setSuggestionsKeywordList([]);
      setSelectSuggestionsKeyword([]);
    }
  };

  useEffect(() => {
    if (suggestionsKeywordList?.length > 0) {
      const sugKeywordList = suggestionsKeywordList?.map(item => item?.keyword).join('\n');
      const combinedKeywords = `${keywords}\n${sugKeywordList}`.trim();
      const uniqueText = removeDuplicatesKeyword(combinedKeywords);
      setKeywords(uniqueText);
    }
  }, [suggestionsKeywordList]);

  const handleSubmit = async () => {
    try {
      const keywordList = keywords?.split('\n')?.map(ele => ele?.trim())?.filter(ele => ele);
      const suggestionsData = [];
      if (mainSuggestionsList?.length > 0) {
        const dataList = mainSuggestionsList?.filter(item => keywordList?.includes(item?.keyword));
        if (dataList?.length > 0) {
          suggestionsData.push(...dataList);
        }
      };
      if (!keywordList || keywordList?.length == 0) {
        setKeywordError('Please enter keywords!');
        return;
      }
      const filteredArray = keywordList?.filter(item => item !== null && item !== undefined && item?.trim() !== '');
      if (filteredArray && Array.isArray(filteredArray) && filteredArray?.length > 0) {
        const keywordSet = new Set();
        const duplicates = [];
        const uniqueKeywords = [];
        filteredArray?.forEach(keyword => {
          const lowerKeyword = keyword?.toLowerCase();
          if (keywordSet.has(lowerKeyword)) {
            duplicates.push(keyword);
          } else {
            keywordSet.add(lowerKeyword);
            uniqueKeywords.push(keyword);
          }
        });

        if (duplicates?.length > 0) {
          setKeywordError(`Duplicate: ${duplicates.join(', ')}`);
          return;
        } else {
          setKeywordError('');
        }
        setAddLoading(true);
        setStep('competitors_modal');
        setNewGroup({ group_name: 'General' })
        setKeywords('');
        setKeywordError('');
        setMainSuggestionsList([]);
      }
      setAddLoading(false);
    } catch (error) {
      setAddLoading(false);
    }
  };
  return (
    <>
      <CountryCard
        countryList={countryList}
      />
      <div className='add-card-block'>
        <div className="row g-3 mb-4">
          <div className="col-lg-7">
            <textarea
              id="keyword"
              className="form-control keyword-input"
              name="keyword"
              rows="10"
              value={keywords ?? ''}
              onChange={handleOnchangeKeyword}
              required
            >
            </textarea>
            {keywordError && <small className="text-danger">{keywordError}</small>}
          </div>
          <div className="col-lg-5">
            <div className='suggestions-keyword-list'>
              <div className="total-keyword">
                <div className="progress-bar-text">
                  <p className="mb-0">Added keywords:</p>
                  <span className="progress-bar-progress"> 39 / 5000 </span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar positive"
                    role="progressbar"
                    style={{ width: `${keywordTotalCount}%` }}
                    aria-valuenow={keywordTotalCount}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
              <SuggestionsKeywords
                setSuggestionsKeywordList={setSuggestionsKeywordList}
                suggestionsKeywordList={suggestionsKeywordList}
                setSelectSuggestionsKeyword={setSelectSuggestionsKeyword}
                selectSuggestionsKeyword={selectSuggestionsKeyword}
                setSuggestionsList={setSuggestionsList}
                suggestionsList={suggestionsList}
                setMainSuggestionsList={setMainSuggestionsList}
                keywords={keywords}
                setKeywords={setKeywords}
                new_project_setup={true}
              />
              <div className="add-keyword-group">
                <SelectOrCreateGroupKeyword
                  groups=''
                  newGroup={newGroup}
                  setNewGroup={setNewGroup}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='add-card-btn pt-2 keyword-modal-action'>
          {!competitor_page && <button className='btn btn-secondary min-100' type="submit" onClick={() => { setStep('project_modal'); localStorage.setItem('update_project', true) }}> Go Back </button>}
          {project_key === 'project_setting_key' && <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={() => setStep('competitors_modal')}>Skip</button>}
          <button className='btn btn-primary' disabled={addLoading} onClick={handleSubmit}>{competitor_page ? 'Save Keywords' : 'Next : Add Competitors'}  {addLoading && <Spinner className="ms-2" size='sm' />}</button>
        </div>
      </div>

    </>
  )
}

export default AddKeywordsModal
