import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { errorToast, isArrayValid, navigateApiCall, removeDuplicatesKeyword, specialCharRegex } from '../../helper';
import { AddKeywords, KeywordRankingCount } from '../../services/keyword-ranking';
import SuggestionsKeywords from '../KeywordRanking/Details/components/suggestions-keyword';
import { toast } from 'react-toastify';
import SelectOrCreateGroupKeyword from '../KeywordRanking/Details/components/SelectOrCreateGroupKeyword';
import CountryCard from './country-card';
import { LimitCard } from '../../components/icons/icons';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import { useNavigate } from 'react-router-dom';

const AddKeywordsModal = ({ setStep, countryList, setShowAddKeyword, competitor_page, setCountriesList, setProjectPageShow, ranking_page }) => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { token, role } = useSelector((state) => state?.user);
  const [keywords, setKeywords] = useState("");
  const [suggestionsKeywordList, setSuggestionsKeywordList] = useState([]);
  const [selectSuggestionsKeyword, setSelectSuggestionsKeyword] = useState([]);
  const [suggestionsList, setSuggestionsList] = useState([]);
  const [mainSuggestionsList, setMainSuggestionsList] = useState([]);
  const [keywordCount, setKeywordCount] = useState(null);
  const rank_tracker = localStorage.getItem("rank_tracker");
  const table_name = localStorage.getItem('table_name');
  const [addLoading, setAddLoading] = useState(false);
  const [keywordError, setKeywordError] = useState("");
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => setExitLimit(false);
  const project_key = localStorage.getItem('project_key');
  const connect_setup_project = localStorage.getItem('connect_setup_project');
  const [specialCharKeyword, setSpecialCharKeyword] = useState([]);
  const keyword_range_limit = localStorage.getItem('keyword_range_limit');
  const [newGroup, setNewGroup] = useState({
    group_name: 'General',
  });
  const getKeywordCount = async () => {
    try {
      const { data, status } = await KeywordRankingCount();
      if (status === 200) {
        setKeywordCount(data?.data);
      }
    } catch (error) {

    }
  };

  useEffect(() => {
    (async () => {
      if (table_name && token && rank_tracker === 'true') {
        await getKeywordCount();
      }
    })();
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [table_name]);

  useEffect(() => {
    if (['manager', 'client', 'sub_assign_user'].includes(role)) {
      const userSubDetails = userInfo?.user_sub_details;
      if (Array.isArray(userSubDetails)) {
        userSubDetails.forEach((item) => {
          const subscription = item?.subscription_json && JSON.parse(item.subscription_json);
          const isActiveSEOorDigital = item?.is_active === 1 && ['seo', 'digital'].includes(item?.sub_category?.default_name);
          if (subscription && isActiveSEOorDigital) {
            const keywordRangeLimit = subscription?.keyword_range?.keyword_range;
            if (keywordRangeLimit) {
              localStorage.setItem('keyword_range_limit', keywordRangeLimit);
            }
          }
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, userInfo]);


  const keywordTotal = keywordCount ?? 0;
  const keywordTotalCount = (keywordTotal * 100) / keyword_range_limit;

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
  }, [suggestionsKeywordList, suggestionsList]);

  const [alreadyExistKeyword, setAlreadyExistKeyword] = useState([]);
  const [newKeywords, setNewKeywords] = useState([]);
  const [newKeywordsLoding, setNewKeywordsLoding] = useState(false);
  const [showDuplicatesKeyword, setDuplicatesKeyword] = useState(false);

  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));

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
        setSpecialCharKeyword([]);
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

        const specialKeyword = uniqueKeywords?.filter(item =>
          specialCharRegex.test((item || '')?.replace(/[\u200B-\u200D\uFEFF]/g, ''))
        );
        if (specialKeyword?.length > 0) {
          setSpecialCharKeyword(specialKeyword);
          return;
        } else {
          setSpecialCharKeyword([]);
        }
        const keywordsData = uniqueKeywords?.filter(keyword =>
          !suggestionsData.some(suggestion =>
            suggestion?.keyword?.toLowerCase() === keyword?.toLowerCase()
          )
        );
        setAddLoading(true);
        var tempArr = [];
        for (const obj of countryList) {
          tempArr.push({
            country_id: obj.country_id,
            country_code: obj.countryCode,
            location_id: obj.location_id,
            location_name: obj.region,
            engine: obj.search_engine,
            lat_long: obj?.lat_long,
          });
        }
        let payload = {
          url: project_name?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, ''),
          countries: tempArr ?? 0,
          keywords: keywordsData?.length > 0 ? keywordsData?.map(el => el?.toLowerCase()) : [],
          suggestions_keywords: suggestionsData ?? [],
        };
        if (newGroup?.group_name) {
          payload['group_name'] = newGroup?.group_name;
        }
        const { status, data } = await AddKeywords(atob(table_name), payload);
        if (status === 200) {
          if (data?.status === false) {
            toast.error(data?.message);
            setAlreadyExistKeyword(data?.data);
            let arr1 = keywordList;
            let arr2 = data?.data?.map((item) => item?.keyword);
            for (var i = arr1.length - 1; i >= 0; i--) {
              for (var j = 0; j < arr2.length; j++) {
                if (arr1[i] && arr1[i]?.toLowerCase() === arr2[j]?.toLowerCase()) {
                  arr1.splice(i, 1);
                }
              }
            }
            setNewKeywords(arr1);
            setDuplicatesKeyword(true);
          } else {
            // if (competitor_page) {
            //   setShowAddKeyword(false);
            //   setCountriesList(true);
            // } else {
            //   setStep('competitors_modal');
            // }
            // navigate(window.location.pathname + '?checkplanservices=1')
            // setTimeout(() => {
            //   navigate(window.location.pathname)
            // }, 200);
            toast.success(data?.message ?? 'Project keyword created successfully');
            setNewGroup({ group_name: 'General' })
            await getKeywordCount();
            setKeywords('');
            setKeywordError('');
            setMainSuggestionsList([]);
            setCountriesList(true);
            // competitors_modal remove
            if (project_key === 'project_setting_key' || project_key === 'set_up') {
              if (window.location.pathname === `/project/${table_name}/detail`) {
                navigate(window.location.pathname)
                navigateApiCall(navigate, { checkproject: 1 });
                localStorage.removeItem('connect_setup_project')
              } else {
                navigate(`/project/${table_name}/detail`);
                navigateApiCall(navigate, { checkproject: 1 });
                localStorage.removeItem('connect_setup_project')
              }
              localStorage.setItem('project_url', true);
            } else if (connect_setup_project === 'true') {
              navigate(`/project/${table_name}/detail`);
              navigateApiCall(navigate, { checkproject: 1, checkavailabledate: 1 });
              localStorage.removeItem('connect_setup_project')
            } else {
              navigate(`/project/${table_name}/connections`)
              navigateApiCall(navigate, { checkproject: 1 });
            }
            setProjectPageShow(false);
          }
          setSpecialCharKeyword([]);
        }
      }
      setAddLoading(false);
    } catch (error) {
      setAddLoading(false);
      if (error?.response?.data?.overLimit) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  const handleRemoveDuplicate = async () => {
    try {
      if (newKeywords?.length > 0) {
        setNewKeywordsLoding(true);
        var tempArr = [];
        for (const obj of countryList) {
          tempArr.push({
            country_id: obj.country_id,
            country_code: obj.countryCode,
            location_id: obj.location_id,
            location_name: obj.region,
            engine: obj.search_engine,
            lat_long: obj?.lat_long,
          });
        }
        const sugKeywordsData = [];
        if (newKeywords?.length > 0) {
          if (mainSuggestionsList?.length > 0) {
            for (const obj of mainSuggestionsList) {
              const matchFound = newKeywords.some(item =>
                item?.toLowerCase() === obj?.keyword?.toLowerCase()
              );
              if (matchFound) {
                sugKeywordsData.push(obj);
              }
            }
          }
        }
        const keywordsData = [];
        if (mainSuggestionsList?.length > 0) {
          for (const obj of newKeywords) {
            const matchFound = mainSuggestionsList.some(item =>
              item?.keyword?.toLowerCase() === obj?.toLowerCase()
            );
            if (!matchFound) {
              keywordsData.push(obj);
            }
          }
        }
        let payload = {
          url: project_name?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, ''),
          countries: tempArr ?? 0,
          keywords: sugKeywordsData?.length === 0 ? newKeywords : keywordsData ?? [],
          suggestions_keywords: sugKeywordsData ?? [],
        };
        if (newGroup?.group_name) {
          payload['group_name'] = newGroup?.group_name;
        }

        const { status, data } = await AddKeywords(atob(table_name), payload);
        if (status === 200) {
          toast.success(data?.message ?? 'Project keyword created successfully');
          handleCloseDuplicates();
          setKeywords('');
          // if (competitor_page) {
          //   setShowAddKeyword(false);
          // } else {
          //   setStep('competitors_modal');
          // }
          setCountriesList(true);
          navigate(window.location.pathname + '?checkplanservices=1')
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 200);
        }
      } else {
        setNewKeywordsLoding(false);
        handleCloseDuplicates();
        setKeywords('');
        setSelectSuggestionsKeyword([]);
        setSuggestionsKeywordList([]);
        setMainSuggestionsList([]);
      }
      setNewKeywordsLoding(false);
    } catch (error) {
      setNewKeywordsLoding(false);

      if (error?.response?.data?.overLimit) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  const handleCloseDuplicates = () => {
    setKeywords('');
    setDuplicatesKeyword(false);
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
              className="form-control"
              name="keyword"
              rows="18"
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
                  <span className="progress-bar-progress">
                    {keywordTotal} / {keyword_range_limit ? keyword_range_limit : 0}
                  </span>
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
        {specialCharKeyword?.length > 0 ? <div className='mb-3'>
          <ul className='specialchar-keyword-list'>
            {isArrayValid(specialCharKeyword).map((el, i) => {
              return <li key={i}>{el} </li>
            })}
          </ul>
          <small className="text-danger">Remove special characters keyword from the keyword list</small>
        </div> : ''}
        <div className='add-card-btn pt-2 keyword-modal-action'>
          {!competitor_page && <button className='btn btn-secondary min-100' type="submit" onClick={() => { setStep('project_modal'); localStorage.setItem('update_project', true) }}> Go Back </button>}
          {/* {project_key === 'project_setting_key' && <button className='btn btn-secondary btn-sm min-100 ms-auto' onClick={() => setStep('competitors_modal')}>Skip</button>} */}
          <button className='btn btn-primary' disabled={addLoading} onClick={handleSubmit}>
            Save Keywords
            {/* {competitor_page ? 'Save Keywords' : 'Next : Add Competitors'} */}
            {addLoading && <Spinner className="ms-2" size='sm' />}
          </button>
          {userInfo?.parent_id ?
            <ConnectAdminModal
              show={exitLimit}
              onHide={handleConnectClose}
            /> :
            exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
          }
        </div>
      </div>
      <Modal
        backdropClassName="backdrop-overly"
        className="duplicates-keyword-modal"
        show={showDuplicatesKeyword}
        onHide={handleCloseDuplicates}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">
              Keyword list contains duplicates
            </h5>
            <button type="button" className="btn-close" onClick={handleCloseDuplicates}></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <p>
                Duplicates found: <strong>{alreadyExistKeyword?.length}</strong>
              </p>
              <ul>
                {isArrayValid(alreadyExistKeyword).map((el, i) => {
                  return <li key={i}>{el.keyword}</li>;
                })}
              </ul>
              <p>Remove duplicates from the keyword list?</p>
            </div>
            <div className="action-btn text-end">
              <button type="submit" onClick={handleRemoveDuplicate} disabled={newKeywordsLoding} className="btn btn-danger btn-sm">
                Yes, Remove Duplicates {newKeywordsLoding && <Spinner className="ms-2" size='sm' />}
              </button>
            </div>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddKeywordsModal
