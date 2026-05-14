import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Modal, Spinner } from 'react-bootstrap';
import ExportKeywordModal from '../../../components/export-keyword/index.js';
import { BreadcrumbList, CommonAlert, CreateProjectBtn, LoadingMessage, ProjectSettingBtn, SerpFeatures, errorToast, getSearchEngineIcon, isArrayValid, removeDuplicatesKeyword, safeAtob, specialCharRegex } from '../../../helper/index.js';
import { CompetitorCount, DeleteKeyword, KeywordRankingCount, KeywordTopPositions, addGroupKeyworsInGroup, AddKeywords, addTagKeywors, addTargetUrlKeywors, getCountriesList, getKeywordsList, getKeywordsSearch, } from '../../../services/keyword-ranking.js';
import KeywordTable from './components/keyword-table.js';
import ExportKeywordGroupModal from '../../../components/export-keyword/exportGroup.js';
import { SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes.js';
import ReacheckKeyword from '../../../components/recheck-keyword/index.js';
import LocationDatePicker from '../DatePicker/index.js';
import moment from 'moment';
import PositionsFilter from './components/PositionsFilter.js';
import SelectOrTargetUrl from './components/SelectOrTargetUrl.js';
import SelectOrCreateGroup from './components/SelectOrCreateGroup.js';
import SelectOrCreateTag from './components/SelectOrCreateTag.js';
import SelectOrCreateGroupKeyword from './components/SelectOrCreateGroupKeyword.js';
import PositionsCharts from './components/Charts/index.js';
import LocationName from './components/location-name.js';
import AddCompetitorModal from '../Competitor/add-competitor.js';
import UserAssignProject from '../Competitor/user-assign-project.js';
import { RankingsIcons, LimitCard } from '../../../components/icons/icons.jsx';
import SuggestionsKeywords from './components/suggestions-keyword.js';
import DeleteModal from '../../../components/common-modal/delete-modal.js';
import ConnectionCards from '../../../components/connection-card/connection-box.js';
import AddProjectPage from '../../AddProjectForm/index.js';
import LogoSvg from '../../../components/logo/index.js';
import CountryCard from '../../AddProjectForm/country-card.js';
import SeoExpiredCard from '../../../components/expired-card/seo-card.js';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal.js';
import PageTopheader from '../../../components/connection-card/top-header.js';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting.js';
import ProjectUserModal from '../../../components/project-user-modal/index.js';
import { useDebounce } from '../../../components/debounce/index.js';
import RankingAiOverview from './components/ai-overview.js';

export default function KeywordRankingDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token, role, userPermissions } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const countryUniqueId = search.get('uniqueId');
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const table_name = localStorage.getItem('table_name');
  const [detailsEventsData, setdetailsEventsData] = useState("");
  const [show, setShow] = useState(false);
  const [showDuplicatesKeyword, setDuplicatesKeyword] = useState(false);
  const [alreadyExistKeyword, setAlreadyExistKeyword] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const { start, end, custom, customlist } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [selectkeywordsId, setSelectkeywordsId] = useState([]);
  const [newKeywords, setNewKeywords] = useState([]);
  const [newKeywordsLoding, setNewKeywordsLoding] = useState(false);
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [keywords, setKeywords] = useState("");
  const [keywordPositionsList, setKeywordPositionsList] = useState([]);
  const [showKeywordModal, setShowKeywordModal] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showUpdateProject, setShowUpdateProject] = useState(false);
  const handleCloseUpdate = () => setShowUpdateProject(false);
  const [showProjectSetting, setShowProjectSetting] = useState(false);
  const handleCloseProjectSetting = () => setShowProjectSetting(false);
  const [selectedViewMode, setSelectedViewMode] = useState(localStorage.getItem('view_mode') ?? 'list');
  const [showViewMode, setShowViewMode] = useState(false);
  const [suggestionsKeywordList, setSuggestionsKeywordList] = useState([]);
  const [selectSuggestionsKeyword, setSelectSuggestionsKeyword] = useState([]);
  const [suggestionsList, setSuggestionsList] = useState([]);
  const [mainSuggestionsList, setMainSuggestionsList] = useState([]);

  const [newGroup, setNewGroup] = useState({
    group_name: 'General',
  });
  const [current, setCurrent] = useState('all');
  const [searchValue, setSearchValue] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [availableDateList, setAvailableDateList] = useState([]);
  const [userModalShow, setUserModalShow] = useState(false);
  const sub_user_list = localStorage.getItem("sub_user_list");
  const [keywordError, setKeywordError] = useState("");
  const [specialCharKeyword, setSpecialCharKeyword] = useState([]);
  const [loadingTable, setLoadingTable] = useState(false);
  const [keywordLoading, setKeywordLoading] = useState(false);
  const rank_tracker = localStorage.getItem("rank_tracker");
  const [keywordCount, setKeywordCount] = useState(null);
  const [showCompetitor, setShowCompetitor] = useState(false);
  const [competitorTotalCount, setCompetitorTotalCount] = useState(null);
  const project_url = localStorage.getItem('project_url');
  const keyword_range_limit = localStorage.getItem('keyword_range_limit');
  const [step, setStep] = useState('keyword_modal');
  const [countriesList, setCountriesList] = useState(false);
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => {
    setExitLimit(false);
    setShow(false);
  }
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  useEffect(() => {
    (async () => {
      if (atob(id) && token && (rank_tracker === 'true' || role === 'super_admin')) {
        await getAllCountries();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table_name, countriesList, rank_tracker]);

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      setLoading(false);
      setShow(true);
      handleCompetitorCount();
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  const handleClose = (obj) => {
    if (obj === true) {
      setShow(true);
    } else {
      setStep('');
      setShow(false);
    }
    setKeywords('');
    localStorage.removeItem('project_key');
    setLoading(false);
    setKeywordError("");
    setSpecialCharKeyword([]);
    setSelectSuggestionsKeyword([]);
    setSuggestionsKeywordList([]);
    setNewGroup({ group_name: 'General' })
    navigate(window.location.pathname);
  };

  const handleShow = () => {
    setCountriesList(false);
    setLoading(false);
    setShow(true);
    setStep('keyword_modal');
    setNewKeywords([]);
    // navigate(window.location.pathname + `?modal_show=${true}`);
  };

  const handleShowUpdate = () => {
    setCountriesList(false);
    localStorage.setItem('update_project', true);
    setShowUpdateProject(true);
  };

  const handleShowProjectSetting = (key) => {
    setCountriesList(false);
    localStorage.setItem('update_project', true);
    localStorage.setItem('project_key', key)
    localStorage.setItem('project_setting', true);
    setShowProjectSetting(true);
  };

  const handleCloseDuplicates = () => {
    setKeywords('');
    setDuplicatesKeyword(false);
  };

  const handleCloseDeleteModal = () => setShowKeywordModal(false);
  const handleShowDeleteModal = () => setShowKeywordModal(true);

  const getKeywordList = async (country) => {
    try {
      setLoading(true);
      let formdata = new FormData();
      let range = current.split(',');
      if (country && country?.length > 0 && country[0]?.country_id) {
        const defaultLoc = country.find((el) => el.location_id === selectedLocation?.location_id);
        if (defaultLoc?.location_id && defaultLoc?.country_id && defaultLoc?.search_engine) {
          formdata.append('country_id', defaultLoc?.country_id);
          formdata.append('location_id', defaultLoc?.location_id);
          formdata.append('search_engine', defaultLoc?.search_engine);
        } else {
          formdata.append('country_id', country[0]?.country_id);
          formdata.append('location_id', country[0]?.location_id);
          formdata.append('search_engine', country[0]?.search_engine);
        }
        formdata.append('view_mode', selectedViewMode);
        if (custom) {
          const list = isArrayValid(customlist).map((ele) => moment(ele).format('YYYY-MM-DD'))
          formdata.append('compareBy', "true")
          formdata.append('customDates', list)
        } else {
          if (start) {
            formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
          }
          if (end) {
            formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
          }
        }
        if (current !== 'all') {
          formdata.append('position_start', range[0]);
          formdata.append('position_end', range[1]);
        }
        const { status, data } = await getKeywordsList(atob(id), formdata);
        if (status === 200) {
          if (selectedViewMode === 'list') {
            SerpFeatures(data?.data?.keyword_position?.data);
          } else {
            data?.data?.keyword_position?.data?.map((ele) => {
              return SerpFeatures(ele?.item);
            });
          }
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          setdetailsEventsData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const getAllCountries = async () => {
    try {
      setLoadingTable(true);
      const { data, status } = await getCountriesList(atob(id));
      if (status === 200) {
        if (data?.data?.length == 0) {
          localStorage.setItem('project_url', false)
        } else {
          localStorage.setItem('project_url', true);
        }
        setCountryList(data?.data);
        var obj = data?.data.find((el) => el?.location_id === selectedLocation?.location_id && el?.search_engine === selectedLocation?.search_engine);
        var uniqueCountryId = data?.data?.find((el) => el?.uniqueId == countryUniqueId);
        if (obj?.location_id) {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: obj } });
        } else {
          if (uniqueCountryId) {
            dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: uniqueCountryId } });
          } else {
            dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: data?.data[0] } });
          }
        }
        if (custom) await getKeywordList(data?.data);
      }
      setLoadingTable(false);
    } catch (error) {
      setLoadingTable(false);

    }
  };

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchKeyword(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      getKeywordList(countryList);
    }
    setSearchValue(e.target.value);
  };

  const handleSearchKeyword = async (search) => {
    try {
      if (search) {
        let range = current.split(',');
        const formdata = new FormData();
        formdata.append('country_id', selectedLocation?.country_id);
        formdata.append('location_id', selectedLocation?.location_id);
        formdata.append('search_engine', selectedLocation?.search_engine);
        formdata.append('view_mode', selectedViewMode);
        if (current !== 'all') {
          formdata.append('position_start', range[0]);
          formdata.append('position_end', range[1]);
        }
        if (custom) {
          formdata.append('compareBy', "true")
          formdata.append('customDates', customlist)
        } else {
          if (start) {
            formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
          }
          if (end) {
            formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
          }
        }
        const { status, data } = await getKeywordsSearch(atob(id), formdata, search);
        if (status === 200) {
          if (selectedViewMode === 'list') {
            SerpFeatures(data?.data?.keyword_position?.data);
          } else {
            data?.data?.keyword_position?.data?.map((ele) => {
              return SerpFeatures(ele?.item);
            });
          }
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          setdetailsEventsData(data?.data);
        }
      }
    } catch (error) {

    }
  };

  const handleSubmit = async () => {
    setSearchValue(null);
    setNewKeywords([]);
    try {
      const keywordList = keywords?.split('\n')?.map(ele => ele?.trim())?.filter(ele => ele);
      const suggestionsData = [];
      if (mainSuggestionsList?.length > 0) {
        const dataList = mainSuggestionsList?.filter(item => keywordList?.includes(item?.keyword));
        if (dataList?.length > 0) {
          suggestionsData.push(...dataList);
        }
      };
      if (!selectedViewMode) {
        toast.error('Please select group!');
        return;
      }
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
        const { status, data } = await AddKeywords(atob(id), payload);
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
            toast.success(data?.message ?? 'Project keyword created successfully');
            setShow(false);
            if (queryParams.get('mode') === 'show_cr' && userPermissions.includes('competitors')) {
              setShowCompetitor(true);
            } else if (queryParams.get('mode') === 'show_cr' && (role === 'client' || role === 'manager')) {
              if (sub_user_list > 0) {
                setUserModalShow(true);
              }
            }
            await getKeywordList(countryList);
            setNewGroup({ group_name: 'General' })
            await getKeywordCount();
            setKeywords('');
            setKeywordError('');
            setMainSuggestionsList([]);
            navigate(window.location.pathname + '?checkkeyword=1&checkplanservices=1')
            setTimeout(() => {
              navigate(window.location.pathname)
            }, 200);
          }
          setSpecialCharKeyword([]);
          await getAllCountries()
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

        const { status, data } = await AddKeywords(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message ?? 'Project keyword created successfully');
          handleCloseDuplicates();
          handleClose();
          setKeywords('');
          await getKeywordList(countryList);
          navigate(window.location.pathname + '?checkkeyword=1&checkplanservices=1')
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 200);
        }
      } else {
        setNewKeywordsLoding(false);
        handleCloseDuplicates();
        handleClose(true);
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

  const handleDeleteKeyword = async () => {
    setSearchValue(null);
    try {
      setDeleteLoading(true);
      if (selectkeywords.length > 0) {
        document.querySelector('.selection-cell-header').click();
      }
      if (selectkeywords && selectkeywords?.length > 0) {
        let payload = {
          countryId: selectedLocation?.country_id,
          locationId: selectedLocation?.location_id,
          engine: selectedLocation?.search_engine,
        };
        if (checkedAll) {
          payload['flag'] = '';
          payload['keywords'] = selectkeywords;
        } else {
          payload['flag'] = '';
          payload['keywords'] = selectkeywords;
        }
        const { data, status } = await DeleteKeyword(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message);
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          setdetailsEventsData(data?.data);
          setShowKeywordModal(false);
          setCheckedAll(false);
          setKeywordPosition([]);
          setSelectkeywords([]);
          await getKeywordList(countryList);
          await getKeywordCount();
          navigate(window.location.pathname + '?checkkeyword=1&checkplanservices=1')
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 200);
        }
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

      errorToast(error);
    }
  };

  const KeywordFilterByDateRage = async (start, end, custom) => {
    setKeywordPositionsList([]);
    setSearchValue(null);
    try {
      setLoading(true);
      if (selectkeywords?.length > 0) {
        document.querySelector('.selection-cell-header').click();
      }
      let range = current.split(',');
      const formdata = new FormData();
      if (selectedLocation?.country_id) {
        formdata.append('country_id', selectedLocation?.country_id);
      }
      if (selectedLocation?.location_id) {
        formdata.append('location_id', selectedLocation?.location_id);
      }
      if (selectedLocation?.search_engine) {
        formdata.append('search_engine', selectedLocation?.search_engine);
      }
      formdata.append('view_mode', selectedViewMode);
      if (current !== 'all') {
        formdata.append('position_start', range[0]);
        formdata.append('position_end', range[1]);
      }
      if (custom) {
        formdata.append('compareBy', "true")
        formdata.append('customDates', start)
      } else {
        if (start) {
          formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
        }
        if (end) {
          formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
        }
      }
      const { data, status } = await getKeywordsList(atob(id), formdata);
      if (status === 200) {
        if (selectedViewMode === 'list') {
          SerpFeatures(data?.data?.keyword_position?.data);
        } else {
          data?.data?.keyword_position?.data?.map((ele) => {
            return SerpFeatures(ele?.item);
          });
        }
        setKeywordPositionsList(data?.data?.keyword_position?.data);
        setdetailsEventsData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getKeywordRankingByLocation = async (country_id, location_id, search_engine, startdate, enddate) => {
    setKeywordPositionsList([]);
    setSearchValue(null);
    try {
      setLoading(true);
      const formdata = new FormData();
      let range = current.split(',');
      formdata.append('country_id', country_id);
      formdata.append('location_id', location_id);
      formdata.append('search_engine', search_engine);
      formdata.append('view_mode', selectedViewMode);
      if (current !== 'all') {
        formdata.append('position_start', range[0]);
        formdata.append('position_end', range[1]);
      }
      if (custom) {
        const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
        formdata.append('compareBy', "true")
        formdata.append('customDates', list)
      } else {
        if (startdate) {
          formdata.append('start_date', moment(startdate).format('YYYY-MM-DD'));
        }
        if (enddate) {
          formdata.append('end_date', moment(enddate).format('YYYY-MM-DD'));
        }
      }
      const { data, status } = await getKeywordsList(atob(id), formdata);
      if (status === 200) {
        if (selectedViewMode === 'list') {
          SerpFeatures(data?.data?.keyword_position?.data);
        } else {
          data?.data?.keyword_position?.data?.map((ele) => {
            return SerpFeatures(ele?.item);
          });
        }
        setKeywordPositionsList(data?.data?.keyword_position?.data);
        setdetailsEventsData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getSummaryByTopPositions = async (val) => {
    if (userPermissions.includes('keyword_ranking')) {
      setKeywordPositionsList([]);
      setCurrent(val);
      try {
        setLoading(true);
        let formdata = new FormData();
        if (val) {
          let range = val.split(',');
          formdata.append('view_mode', selectedViewMode);
          if (val !== 'all') {
            formdata.append('position_start', range[0]);
            formdata.append('position_end', range[1]);
          }
          if (selectedLocation?.country_id) {
            formdata.append('country_id', selectedLocation?.country_id);
          }
          if (selectedLocation?.location_id) {
            formdata.append('location_id', selectedLocation?.location_id);
          }
          if (selectedLocation?.search_engine) {
            formdata.append('search_engine', selectedLocation?.search_engine);
          }
          if (custom) {
            const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
            formdata.append('compareBy', "true")
            formdata.append('customDates', list)
          } else {
            if (start) {
              formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
            }
            if (end) {
              formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
            }
          }
          const { data, status } = await KeywordTopPositions(atob(id), formdata);
          if (status === 200) {
            if (selectedViewMode === 'list') {
              SerpFeatures(data?.data?.keyword_position?.data);
            } else {
              data?.data?.keyword_position?.data?.map((ele) => {
                return SerpFeatures(ele?.item);
              });
            }
            setKeywordPositionsList(data?.data?.keyword_position?.data);
            setdetailsEventsData(data?.data);
          }
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    }
  };

  const getKeywordListByView = async (mode) => {
    localStorage.setItem('view_mode', mode);
    setKeywordPositionsList([]);
    try {
      setLoading(true);
      let formdata = new FormData();
      let range = current.split(',');
      if (selectedLocation && selectedLocation?.country_id) {
        setSelectkeywords('');
        formdata.append('country_id', selectedLocation?.country_id);
        formdata.append('location_id', selectedLocation?.location_id);
        formdata.append('search_engine', selectedLocation?.search_engine);
        formdata.append('view_mode', mode);
        if (current !== 'all') {
          formdata.append('position_start', range[0]);
          formdata.append('position_end', range[1]);
        }
        if (custom) {
          formdata.append('compareBy', "true")
          formdata.append('customDates', customlist)
        } else {
          if (start) {
            formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
          }
          if (end) {
            formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
          }
        }
        const { status, data } = await getKeywordsList(atob(id), formdata);
        if (status === 200 && data?.data) {
          if (mode === 'list') {
            SerpFeatures(data?.data?.keyword_position?.data);
          } else {
            data?.data?.keyword_position?.data?.map((ele) => {
              return SerpFeatures(ele?.item);
            });
          }
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          setdetailsEventsData(data?.data);
        }
        setSelectedViewMode(mode);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setSelectedViewMode(mode);
    }
  };

  const addToGroupAllKeyword = async (group) => {
    try {
      if (group) {
        const payload = {
          ...group,
          keywords: selectkeywords,
        };

        const { data, status } = await addGroupKeyworsInGroup(atob(id), payload);
        if (status === 200) {
          setKeywordPositionsList([]);
          setdetailsEventsData([]);
          setSelectkeywords([]);
          setKeywordPosition([]);
          await getKeywordList(countryList);
          await getKeywordListByView('group');
          localStorage.setItem('view_mode', 'group');
        }
      }
    } catch (error) {

    }
  };

  const addToTagKeyword = async (tag) => {
    try {
      if (tag) {
        const payload = {
          ...tag,
          keywords: selectkeywords,
        };
        const { status } = await addTagKeywors(atob(id), payload);
        if (status === 200) {
          setKeywordPositionsList([]);
          setdetailsEventsData([]);
          setSelectkeywords([]);
          setKeywordPosition([]);
          await getKeywordList(countryList);
          await getKeywordListByView('tag');
          localStorage.setItem('view_mode', 'tag');
        }
      }
    } catch (error) {

    }
  };

  const addToTargetUrlKeyword = async (targeturl) => {
    try {
      if (targeturl) {
        const payload = {
          ...targeturl,
          keywords: selectkeywords,
        };
        const { status } = await addTargetUrlKeywors(atob(id), payload);
        if (status === 200) {
          setKeywordPositionsList([]);
          setdetailsEventsData([]);
          setSelectkeywords([]);
          setKeywordPosition([]);
          await getKeywordList(countryList);
          await getKeywordListByView('target_url');
          localStorage.setItem('view_mode', 'target_url');
        }
      }
    } catch (error) {

    }
  };

  const handleDropdownClick = () => {
    setShowViewMode(!showViewMode);
  };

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
      if (atob(id) && token && rank_tracker === 'true') {
        await getKeywordCount();
      }
    })();
    // eslint-disable-line react-hooks/exhaustive-deps
  }, []);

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

  const keywordTotal = keywordCount;
  const keywordTotalCount = (keywordTotal * 100) / keyword_range_limit;
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const MenuItem = ({ index, onClick, iconClass, text, viewMode, selectedViewMode }) => (
    <li key={index} onClick={() => onClick(viewMode)} className={selectedViewMode === viewMode ? "active" : ""}>
      <i className={iconClass}></i>
      <span>{text}</span>
    </li>
  );

  const menuItems = [
    { index: 0, viewMode: "list", iconClass: "ri-list-check", text: "List" },
    { index: 1, viewMode: "group", iconClass: "ri-folder-line", text: "Groups" },
    { index: 2, viewMode: "tag", iconClass: "ri-price-tag-3-line", text: "Tags" },
    { index: 3, viewMode: "target_url", iconClass: "ri-link-m", text: "Target URL" },
    { index: 4, viewMode: "href", iconClass: "ri-links-line", text: "URL in SERP" },
  ];
  const handleShowCompetitor = () => {
    handleCompetitorCount();
    setShowCompetitor(true);
  };
  const handleCompetitorCount = async () => {
    try {
      const { status, data } = await CompetitorCount(atob(id));
      if (status === 200) {
        setCompetitorTotalCount(data?.data)
      }
    } catch (error) {

    }
  };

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
      const combinedKeywords = `${keywords}\n${sugKeywordList}`?.trim();
      const uniqueText = removeDuplicatesKeyword(combinedKeywords);
      setKeywords(uniqueText);
    }
  }, [suggestionsKeywordList]);

  const keywordStatus = keywordPositionsList?.some(item => item?.status === 0 || item?.is_updated === 0);

  return (
    <>
      {rank_tracker === 'false' ? <SeoExpiredCard /> :
        <>
          {project_url === 'false' ? <>
            <h5 className='mb-3'>Connections</h5>
            <div className='row'>
              <div className='col-lg-6 col-xxl-5'>
                <ConnectionCards
                  imageSrc={require('../../../assets/images/connections/ranking.webp')}
                  title="Keyword setup"
                  btnText="Keyword setup"
                  role={role}
                  connectAction={() => handleShowProjectSetting('set_up')}
                  noPermissions={!userPermissions.includes('keyword_ranking') || !userPermissions.includes('add_project')}
                />
              </div>
            </div>
          </> : <>
            {keywordStatus && <CommonAlert variant="success" value="Ranking data for this keyword is currently being updated. Please check back shortly." />}
            <div className='title-list-block mb-2'>
              <BreadcrumbList
                className='mb-0'
                pageName="Ranking Details"
                color="#2D023D"
              />
              <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
              <ProjectSettingBtn handleShow={setCreateProject} />
            </div>
            <PageTopheader
              titleClassName="text-capitalize"
              projectName={project_name}
              bgColor="#4A2457"
              pageName={<h5><strong>Ranking</strong></h5>}
              iconName={<RankingsIcons />}
            />
            <RankingAiOverview />
            <div className="county-date-block mb-3">
              <LocationDatePicker
                countryList={countryList}
                onChangeCountry={getKeywordRankingByLocation}
                onChangeDates={KeywordFilterByDateRage}
                setAvailableDateList={setAvailableDateList}
                reacheckDate={true}
              />
              <div className="btn-groups ms-auto">
                <button className="btn btn-primary btn-sm dropdown-toggle" disabled={!userPermissions.includes('keyword_ranking')} onClick={handleShow}>
                  <i className="ri-add-fill me-2 font-size-16"></i> Add Keyword
                </button>
                <ReacheckKeyword
                  availableDateList={availableDateList}
                  country={countryList}
                  selectedLocation={selectedLocation}
                  id={id}
                  keywordLoading={keywordLoading}
                  setKeywordLoading={setKeywordLoading}
                  selectkeywordsId={selectkeywordsId}
                  getKeywordList={getKeywordList}
                  setSearchValue={setSearchValue}
                />
                <div className="dropdown ms-auto">
                  <button className="btn btn-primary btn-sm dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" disabled={!userPermissions.includes('keyword_ranking')}>
                    <i className="ri-settings-2-line font-size-14 me-2"></i> Ranking Settings
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                    {/* <li className="dropdown-item" onClick={() => handleShowProjectSetting('project_setting_key')}>Project Settings</li> */}
                    <li className="dropdown-item" onClick={handleShow}>Add Keyword</li>
                    <li className="dropdown-item" onClick={handleShowUpdate}>Add Location</li>
                    <li className="dropdown-item" onClick={handleShowCompetitor}>Add Competitors</li>
                  </ul>
                </div>
              </div>
            </div>
            {loadingTable ? <LoadingMessage className='page-loading' /> : <>
              <div className="title-location-block">
                <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
                <LocationName />
              </div>
              <PositionsFilter
                detailsEventsData={detailsEventsData}
                current={current}
                getSummaryByTopPositions={getSummaryByTopPositions}
                loading={loading}
              />
              {/* <PositionsCharts /> */}
              <div className="button-groups mb-3">
                <h4 className="g-title mb-0">Keyword Positions</h4>
                <div className="app-search keyword-search-box">
                  <div className="position-relative">
                    <input type="search" className="form-control" placeholder="Search..." value={searchValue ?? ''} onChange={handleSearchChange} />
                    <span className="ri-search-line"></span>
                  </div>
                </div>

                {!selectkeywords?.length > 0 && (
                  <>
                    <div className="dropdown view-mode-dropdown">
                      <button className="btn btn-primary btn-sm dropdown-toggle" data-bs-toggle="dropdown" onClick={handleDropdownClick} disabled={!userPermissions.includes('keyword_ranking')}>
                        View mode :
                        <span className='view-name mx-2'>
                          <i className={selectedViewMode == "list" ? "ri-list-check" : selectedViewMode == "group" ? "ri-folder-line" : selectedViewMode == "tag" ? "ri-price-tag-3-line" : selectedViewMode == "target_url" ? "ri-link-m" : selectedViewMode == "href" ? "ri-links-line" : ''}></i>
                          <span className="ms-1">
                            {selectedViewMode === '' ? 'list' : selectedViewMode.replace('_', ' ')}
                          </span>
                        </span>
                        <i className="ri-arrow-down-s-line"></i>
                      </button>
                      <ul className="dropdown-menu p-0">
                        {isArrayValid(menuItems)?.map(item => (
                          <MenuItem key={item?.index} {...item} onClick={getKeywordListByView} selectedViewMode={selectedViewMode} />
                        ))}
                      </ul>
                    </div>
                  </>
                )}
                {selectkeywords?.length > 0 && (
                  <>
                    <SelectOrTargetUrl
                      urllist={detailsEventsData?.targetUrlLists}
                      addToTargetUrlKeyword={addToTargetUrlKeyword}
                    />
                    <SelectOrCreateGroup
                      groups={detailsEventsData?.groupLists}
                      addtogroup={selectkeywords}
                      addToGroupAllKeyword={addToGroupAllKeyword}
                    />
                    <SelectOrCreateTag
                      taglist={detailsEventsData?.tagLists}
                      addToTagKeyword={addToTagKeyword}
                    />

                  </>
                )}
                {selectedViewMode == 'list' && (
                  <>
                    <ExportKeywordModal
                      csvdata={keywordPosition}
                      date_column={detailsEventsData}
                      selectedlocation={selectedLocation}
                      checkedAll={checkedAll}
                      dateRange={{ start, end }}
                      showExport={showExport}
                      setShowExport={setShowExport}
                      current={current}
                      defaultData={keywordPositionsList}
                      selectkeywords={selectkeywords}
                    />
                  </>
                )}
                {selectedViewMode !== 'list' && (
                  <>
                    <ExportKeywordGroupModal
                      csvdata={keywordPosition}
                      date_column={detailsEventsData}
                      selectedlocation={selectedLocation}
                      checkedAll={checkedAll}
                      dateRange={{ start, end }}
                      showExport={showExport}
                      setShowExport={setShowExport}
                      selectedViewMode={selectedViewMode}
                      current={current}
                      defaultData={keywordPositionsList}
                      selectkeywords={selectkeywords}
                      setSelectkeywords={setSelectkeywords}
                    />
                  </>
                )}
                <button className="btn btn-md btn-danger btn-sm" title="Delete" onClick={handleShowDeleteModal} disabled={!selectkeywords.length || !userPermissions.includes('keyword_ranking')} >
                  <i className="ri-delete-bin-5-fill font-size-14"></i>
                </button>
              </div>
              <div className="gtable keyword-positions-table">
                <KeywordTable
                  data={keywordPositionsList}
                  date_column={detailsEventsData?.date_column}
                  setKeywordPosition={setKeywordPosition}
                  keywordPosition={keywordPosition}
                  viewMode={selectedViewMode}
                  groupLists={detailsEventsData?.groupLists}
                  tagLists={detailsEventsData?.tagLists}
                  selectkeywords={selectkeywords}
                  setSelectkeywords={setSelectkeywords}
                  setCheckedAll={setCheckedAll}
                  loading={loading}
                  setSelectkeywordsId={setSelectkeywordsId}
                  selectkeywordsId={selectkeywordsId}
                />
              </div>
              {keywordLoading ? <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> : <>
              </>}
            </>}
          </>}

          <DeleteModal
            backdropClassName="backdrop-overly"
            size={'md'}
            show={showKeywordModal}
            onHide={handleCloseDeleteModal}
            contentText="keyword"
            btnComponent={<button type="button" onClick={handleDeleteKeyword} disabled={deleteLoading} className="btn btn-danger btn-sm">
              Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>}
          />

          <Modal
            show={show}
            backdrop="static"
            keyboard={false}
            fade="false"
            onHide={handleClose}
            size={'xl'}
            centered
            fullscreen={true}
            className='project-flow-modal'
          >
            <>
              <div className="modal-body">
                <div className='logo-breadcrumb-block'>
                  <LogoSvg />
                  <div className="breadcrumb">
                    <li style={{ cursor: 'pointer' }} onClick={handleClose}><i className="ri-arrow-left-s-line"></i>Back to Dashboard</li>
                  </div>
                </div>
                <div className='row project-card-item'>
                  <div className='col-md-12 col-xl-10 col-xxl-7 mx-auto'>
                    <div className='project-flow-title'>
                      <h4>Add Keywords</h4>
                    </div>
                    <div className='modal-inner-body'>
                      {step === 'keyword_modal' && <>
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
                              ></textarea>
                              {keywordError && <small className="text-danger">{keywordError}</small>}
                            </div>
                            <div className="col-lg-5">
                              <div className='suggestions-keyword-list'>
                                {role !== 'super_admin' && (
                                  <>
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
                                  </>
                                )}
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
                                <SelectOrCreateGroupKeyword
                                  groups={detailsEventsData?.groupLists}
                                  addtogroup={selectkeywords}
                                  newGroup={newGroup}
                                  setNewGroup={setNewGroup}
                                />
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
                            <button className='btn btn-primary btn-sm min-100 ms-md-auto' type="button" onClick={handleSubmit} disabled={addLoading}>
                              Save Keywords {addLoading && <Spinner className="ms-2" size='sm' />}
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
                      </>
                      }
                    </div>
                  </div>
                  {/* <div className='col-md-12 col-xl-10 col-xxl-8 mx-auto'>
                    <div className='row'>
                      <div className='col-md-3'>
                        <StepList
                          isActive={isActive}
                          isMobileActive={isMobileActive}
                          setIsMobileActive={setIsMobileActive}
                          setIsActive={setIsActive}
                          step={step}
                          defult_step='keyword_modal'
                        />
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </>
          </Modal>

          <Modal
            backdropClassName="backdrop-overly"
            className="duplicates-keyword-modal"
            show={showDuplicatesKeyword && show}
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
                  <ul className='existkeyword-list'>
                    {isArrayValid(alreadyExistKeyword).map((el, i) => {
                      return <li key={i}>{el?.keyword}
                        <div className='country-flag'>
                          {getSearchEngineIcon(el?.search_engine)}
                          <span>({el?.region})</span>
                        </div>
                      </li>;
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

          <Modal show={showProjectSetting} onHide={handleCloseProjectSetting} size={'xl'} className='project-flow-modal' fullscreen={true}>
            <>
              <div className="modal-body">
                <AddProjectPage
                  setProjectPageShow={setShowProjectSetting}
                  connection_page={true}
                  setCountriesList={setCountriesList}
                />
              </div>
            </>
          </Modal>

          <Modal show={showUpdateProject} onHide={handleCloseUpdate} size={'xl'} className='project-flow-modal' fullscreen={true}>
            <>
              <div className="modal-body">
                <AddProjectPage
                  setProjectPageShow={setShowUpdateProject}
                  ranking_page={true}
                  connection_page={true}
                  setCountriesList={setCountriesList}
                  defult_step='project_modal'
                  ranking_pageData={true}
                />
              </div>
            </>
          </Modal>

          {showProjectSetting || showCompetitor ? <AddCompetitorModal
            setShowCompetitor={setShowCompetitor}
            showCompetitor={showCompetitor}
            competitorTotalCount={competitorTotalCount}
            handleCompetitorCount={handleCompetitorCount}
            countryList={countryList}
            details_page={true}
            defult_step='competitors_modal'
          /> : ''}

          {role === 'client' || role === 'manager' ?
            <UserAssignProject setUserModalShow={setUserModalShow} userModalShow={userModalShow} /> : ''
          }

          <ProjectSettingModal
            updateItem={{ id: atob(id) }}
            handleClose={() => setCreateProject(false)}
            show={createProject}
          />
          <ProjectUserModal
            showAdd={showAdd}
            setShowAdd={setShowAdd}
            userModalShow={userModalOpen}
            setUserModalShow={setUserModalOpen}
          />
        </>
      }
    </>
  );
}
