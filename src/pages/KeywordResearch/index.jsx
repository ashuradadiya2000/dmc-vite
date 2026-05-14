import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import ListTable from './tables/list-table';
import SearchSelect from '../../components/select';
import { errorToast, isValidHttpUrl } from '../../helper';
import { GetLocationList, KeywordPlanner } from '../../services/common';
import { getAllProjectList } from '../../services/projects';
import AddProjectKeyword from './components/add-keyword-project';
import ReactCountryFlag from "react-country-flag";
import { OverlayTrigger, ProgressBar, Spinner, Tooltip } from 'react-bootstrap';
import KeywordPlannerDateRangePicker from './datepicker';
import moment from 'moment';
import { useDebounce } from '../../components/debounce';
import { useSelector } from 'react-redux';
import { ResearchIcon } from '../../components/icons/icons';
import IntentTable from './tables/intent-table';
import OverviewData from './components/overview';
import { getIntentByKeyword } from './data';
import SearchVolumeChart from './components/search-volume-chart';
import QuestionTable from './tables/question-table';
import KeywordResearchInsight from './tables/keyword-insight-table';
import { countryCodeToCurrency } from '../../components/country-list-data';
import SerpTable from './tables/serp-table';
import ContentSlider from './components/slider-content';

const KeywordResearch = () => {
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [keywordAll, setKeywordAll] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [researchKeywordData, setResearchKeywordData] = useState(null);
  const [dataShow, setDataShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const [plannerStatus, setPlannerStatus] = useState('keyword');
  const [domainValue, setDomainValue] = useState({ value: 2, label: 'Search By URL' });
  const [selectedLocation, setSelectedLocation] = useState('');
  const [project, setProject] = useState([]);
  const [show, setShow] = useState(false);
  const end = moment().subtract(1, "months").toLocaleString();
  const defultDate = moment().subtract(12, "months").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [showAllData, setShowAllData] = useState(false);
  const [showDataList, setShowDataList] = useState([]);
  const [statecity, setStatecity] = useState([]);
  const [query, setQuery] = useState('');
  const searchQuery = useDebounce(query, 500);
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);
  const [searchValueShow, setSearchValueShow] = useState(false);
  const [timerLoading, setTimerLoading] = useState(0);
  const [researchData, setResearchData] = useState({
    url: null,
    keyword: null,
    errors: null,
  });

  const handleShowProject = () => {
    GetAllProject();
    setShow(true);
  };

  useEffect(() => {
    if ((researchData?.keyword || researchData?.url) && selectCustomDate?.start && selectCustomDate?.end && selectedLocation?.location_id) {
      fetchResearchKeyword();
    }
  }, [selectCustomDate]);

  useEffect(() => {
    if (selectedLocation?.location_id && (researchData?.keyword || researchData?.url) && selectCustomDate?.start && selectCustomDate?.end && dataShow) {
      fetchResearchKeyword();
    }
  }, [selectedLocation?.location_id]);

  const fetchResearchKeyword = async () => {
    setResearchKeywordData([]);
    setSelectedItem("");
    setTimerLoading(0);
    const interval = setInterval(() => {
      setTimerLoading(prev => {
        if (prev < 95) return prev + 1;
        return prev;
      });
    }, 200)
    try {
      let error = {};
      if (plannerStatus === "domain") {
        if (!isValidHttpUrl(researchData?.url)) {
          error.url = 'Please enter a valid URL.';
        }
      } else if (!researchData?.keyword || researchData?.keyword?.trim() === '') {
        error.keyword = 'Please enter your keyword.';
      }

      if (!selectedLocation) {
        error.region_id = 'Select your location.';
      }
      setResearchData({ ...researchData, errors: error });
      if (Object.keys(error).length === 0) {
        document.body.classList.add('research-loading');
        setLoading(true);
        setSearchLoading(true);
        setSearchValueShow(false);
        const searchValue = plannerStatus === 'keyword' ? researchData?.keyword?.toLowerCase()?.trim()?.replace(/\s+/g, ' ') : researchData?.url
        const payload = {
          region_id: String(selectedLocation?.location_id),
          country_id: String(selectedLocation?.country_id),
          region: String(selectedLocation?.name),
          country: String(selectedLocation?.country_code),
          date_range: `${moment(selectCustomDate?.start).format('YYYY-MM-DD')} ${moment(selectCustomDate?.end).format('YYYY-MM-DD')}`,
          search_by: plannerStatus === 'keyword' ? 1 : domainValue?.value,
          search_value: searchValue,
        };
        const { data, status } = await KeywordPlanner(payload);
        if (status === 200) {
          document.body.classList.remove('research-loading');
          setDataShow(true);
          clearInterval(interval);
          setTimerLoading(100);
          if (data?.data) {
            setSelectedItem((prevData) => ({
              ...prevData,
              search_value: searchValue
            }));
            if (data?.data?.results?.length > 0) {
              const selectObj = data?.data?.results?.find(el => el?.keyword === searchValue)
              setSelectedItem((prevData) => ({
                ...prevData,
                keyword: selectObj ? selectObj : plannerStatus === "domain" ? data?.data?.results[0] : null,
              }));
            }
            if (data?.data?.ai_intent) {
              const selectIntent = getIntentByKeyword(data?.data?.ai_intent, searchValue);
              const domainIntent = data?.data?.ai_intent && Object.keys(data?.data?.ai_intent)[0]
              setSelectedItem((prevData) => ({
                ...prevData,
                intent: plannerStatus === "domain" ? domainIntent?.toLowerCase() : selectIntent?.toLowerCase(),
              }));
            }
            setResearchKeywordData(data?.data);
          }
          toast.success(data?.message);
          setKeywordPosition([]);
          setSelectkeywords([]);
          setDomainValue({ value: 2, label: 'Search By URL' });
        }
        setLoading(false);
        setSearchLoading(false);
        setTimeout(() => {
          setTimerLoading(0);
        }, 100);
      }
    } catch (error) {
      setDataShow(false);
      setSearchLoading(false);
      setTimerLoading(0);
      clearInterval(interval);
      setLoading(false);
      errorToast(error);
    }
  };

  const handleGetResearchKeyword = async (e) => {
    e.preventDefault();
    setSearchLoading(true);
    await fetchResearchKeyword();
    setSearchLoading(false);
  };

  const handleUpdateResearchKeyword = async () => {
    setSelectedItem((prevData) => ({
      ...prevData,
      search_value: plannerStatus === 'keyword' ? researchData?.keyword : researchData?.url
    }));
    setSearchLoading(true);
    await fetchResearchKeyword();
    setSearchLoading(false);
  };

  const handleEditClick = () => {
    setSearchValueShow(true);
  };

  const handleNoEdit = () => {
    setSearchValueShow(false);
    if (plannerStatus === "domain") {
      setResearchData((prevData) => ({
        ...prevData,
        url: selectedItem?.search_value ?? researchData?.url
      }));
    } else {
      setResearchData((prevData) => ({
        ...prevData,
        keyword: selectedItem?.search_value ?? researchData?.keyword
      }));
    }
  };

  const GetAllProject = async () => {
    try {
      const { data, status } = await getAllProjectList();
      if (status === 200) {
        setProject(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handlePlannerFilter = (value) => {
    setPlannerStatus(value);
    localStorage.setItem('planner_filter', value);
    setResearchData({
      url: null,
      keyword: null,
      errors: null,
    })
  };

  const handleUrlKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = researchData?.url;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setResearchData((prevData) => ({
          ...prevData,
          url: ''
        }));
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setResearchData((prevData) => ({
          ...prevData,
          url: updatedValue
        }));
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setResearchData((prevData) => ({
          ...prevData,
          url: updatedValue
        }));
      }
    }
  };

  const handleUrlChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setResearchData((prevData) => ({
        ...prevData,
        url: ''
      }));
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setResearchData((prevData) => ({
      ...prevData,
      url: value
    }));
  };

  const domainOptions = [
    { value: 2, label: 'Search By URL' },
    { value: 3, label: 'Search By Site' }
  ]

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      getAllStateCity(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  useEffect(() => {
    if (ipLocationInfo) {
      getAllStateCity(ipLocationInfo?.city ?? ipLocationInfo?.region ?? ipLocationInfo?.country_name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ipLocationInfo])

  const getAllStateCity = async (search) => {
    try {
      setIsLoadingIndex(true)
      const { data, status } = await GetLocationList(search);
      if (status === 200) {
        const updatedLocations = data?.data?.locations?.length > 0 && data?.data?.locations?.map(location => {
          const matchingCountry = data?.data?.countries?.find(country => country?.country_code === location?.country_code);
          if (matchingCountry) {
            return {
              ...location,
              country_id: matchingCountry.country_id,
              country_name: matchingCountry.name
            };
          }

          return location;
        });
        setStatecity(updatedLocations);
        if (ipLocationInfo && !selectedLocation) {
          const selectCountry = updatedLocations?.find(el => el?.country_code === ipLocationInfo?.country_code);
          setSelectedLocation(selectCountry)
        }
      }
      setIsLoadingIndex(false)
    } catch (error) {
      setIsLoadingIndex(false)
      errorToast(error);
    }
  };

  const countryDropDown = () => {
    return (
      <div className='research-dropdown-menu'>
        <SearchSelect
          options={statecity || []}
          getOptionLabel={(opt) => opt?.name}
          getOptionValue={(opt) => opt?.name}
          onChange={(obj) => setSelectedLocation(obj)}
          onInputChange={(text) => {
            setQuery(text)
          }}
          isLoading={isLoadingIndex}
          formatOptionLabel={(option, { context }) => {
            const CountryItem = (
              <div className="project-item gap-2">
                <ReactCountryFlag countryCode={option?.country_code} svg title={option?.country_code} style={{ width: "16px", height: "16px" }} />
                <span>{option?.name}</span>
              </div>
            );

            if (context === "menu") {
              return CountryItem;
            }

            return (
              <OverlayTrigger key={option?.location_id || option?.country_code} placement="top" overlay={<Tooltip className="url-tooltip text-capitalize" id={`tooltip-${option?.location_id || option?.country_code}`} > {option?.name} </Tooltip>} >
                {CountryItem}
              </OverlayTrigger>
            );
          }}

          placeholder="Search your location"
          value={selectedLocation ?? ''}
          className='research-dropdown'
          maxMenuHeight={150}
        />
        {researchData?.errors && <small className="text-danger">{researchData?.errors?.region_id}</small>}
      </div>
    )
  }

  const handleBack = () => {
    setDataShow(false);
    setResearchKeywordData(null);
    setDomainValue({ value: 2, label: 'Search By URL' });
    setKeywordPosition([]);
    setSelectkeywords([]);
  }

  const handleNavigation = (items, key, data) => {
    setShowAllData(true);
    setKeywordPosition([]);
    setSelectkeywords([]);
    if (data) {
      setShowDataList({ items, key, data });
      setKeywordAll(items);
    } else {
      setShowDataList({ items, key });
      setKeywordAll(items);
    }
  }

  const handleBackShowAll = () => {
    setShowAllData(false);
    setShowDataList([]);
    setKeywordAll([]);
    setKeywordPosition([]);
    setSelectkeywords([]);
  }

  const currency = countryCodeToCurrency[selectedLocation?.country_code];

  const handleChangeFields = (e) => {
    setResearchData({ ...researchData, [e.target.name]: e.target.value });
  };
  return (
    <>
      {showAllData ?
        <KeywordResearchInsight
          data={showDataList}
          loading={loading}
          selectedLocation={selectedLocation}
          handleClose={handleBackShowAll}
          handleShowProject={handleShowProject}
          setKeywordPosition={setKeywordPosition}
          keywordPosition={keywordPosition}
          selectkeywords={selectkeywords}
          setSelectkeywords={setSelectkeywords}
          setCheckedAll={setCheckedAll}
          setKeywordAll={setKeywordAll}
          checkedAll={checkedAll}
          keywordAll={keywordAll}
        />
        : <>
          {dataShow && <>
            <div className="breadcrumb mb-1">
              <li><a onClick={handleBack} style={{ cursor: "pointer" }}>Keyword Research</a></li>
              <li>Overview</li>
            </div>
            <div className='research-main-title'>
              <h2>{plannerStatus === "domain" ? 'Url' : 'Keyword'}:</h2>
              <div className='editable-title-block'>
                {searchValueShow ?
                  <div className="rename-control-input">
                    {plannerStatus === "domain" ? <>
                      <input
                        type="url"
                        className="form-control title-input"
                        placeholder="Enter Url"
                        name="url"
                        value={researchData?.url ?? ''}
                        onChange={handleUrlChange}
                        onKeyDown={handleUrlKeyDown}
                      />
                    </>
                      : <>
                        <input
                          type="text"
                          className="form-control title-input"
                          placeholder="Add Keyword"
                          name="keyword"
                          value={researchData?.keyword ?? ''}
                          onChange={handleChangeFields}
                        />
                      </>
                    }
                    <div className="rename-control-wrapper">
                      <button className='btn' onClick={handleUpdateResearchKeyword} disabled={searchLoading || (plannerStatus === 'domain' ? !researchData?.url : !researchData?.keyword)}>
                        {searchLoading ? <Spinner size='sm' /> : <i className="ri-check-fill"></i>}
                      </button>
                      <button className="btn" onClick={handleNoEdit}>
                        <i className="ri-close-line"></i>
                      </button>
                    </div>
                    {researchData?.errors && <small className="text-danger">{researchData?.errors?.url}</small>}
                    {researchData?.errors && <small className="text-danger">{researchData?.errors?.keyword}</small>}
                  </div> :
                  <>
                    <span>{plannerStatus === "domain" ? researchData?.url : researchData?.keyword?.toLowerCase()}</span>
                    <button className="p-1 text-primary edit-title-btn" disabled={searchLoading || (plannerStatus === 'domain' ? !researchData?.url : !researchData?.keyword)} onClick={handleEditClick}>
                      <i className="ri-pencil-fill font-size-16"></i>
                    </button>
                  </>
                }
              </div>
            </div>
            <div className='title-list-block flex-wrap'>
              <div className='selected-location-menu'>
                {countryDropDown()}
              </div>
              <KeywordPlannerDateRangePicker
                callback={(start, end) => {
                  setSelectCustomDate({ start, end });
                }}
              />
            </div>
          </>}
          {loading ?
            <>
              <div className='keyword-research-loading'>
                <div className='loading-count'><span>{timerLoading?.toFixed(0)}</span> %</div>
                <div className='dec-text mb-2'>Please wait while the page is loading...</div>
                <ProgressBar now={timerLoading?.toFixed(0)} className='mb-2' />
                <div className='dec-text'> With our keyword research tool, say goodbye to guessing and <br className='d-none d-md-block' /> hello to data-driven insights that will supercharge your SEO strategy.</div>
              </div>
              <ContentSlider />
            </>
            : dataShow ? <>
              <div className='keyword-research-overview mb-4'>
                <div className='row g-4 overview-card-block'>
                  <OverviewData data={selectedItem} currency={currency} selectedItem={selectedItem} intentData={researchKeywordData?.ai_intent} />
                  <div className='col-lg-6'>
                    <SearchVolumeChart data={selectedItem?.keyword} />
                  </div>
                </div>
              </div>
              <IntentTable
                data={researchKeywordData?.ai_intent}
                handleShow={handleNavigation}
                loading={loading}
              />
              <ListTable
                data={researchKeywordData?.results?.length > 0 ? researchKeywordData?.results : []}
                loading={loading}
                selectedLocation={selectedLocation}
                plannerStatus={plannerStatus}
                handleShow={handleNavigation}
                currency={currency}
              />
              <SerpTable
                data={researchKeywordData?.google_result}
                loading={loading}
                selectedLocation={selectedLocation}
                handleShow={handleNavigation}
              />
              <div className='row g-4'>
                <div className='col-12'>
                  <QuestionTable
                    data={researchKeywordData?.google_result}
                    handleShow={handleNavigation}
                  />
                </div>
                {/* <div className='col-xl-8'>
                  <AdCopiesCards />
                </div> */}
              </div>
            </>
              :
              <div className={`keyword-research-container ${researchKeywordData ? 'table-show' : ''}`}>
                <div className='title-content'>
                  <h1>Keyword <ResearchIcon /> Research</h1>
                  <div className='sort-dec'>
                    With our keyword research tool, say goodbye to guessing and<br className='d-none d-lg-block' /> hello to data-driven insights that will supercharge your SEO strategy.
                  </div>
                </div>
                <div className='input-url-wrapper'>
                  <div className='planner-page'>
                    <ul>
                      <li className={plannerStatus === 'keyword' ? 'active' : ''} onClick={() => handlePlannerFilter('keyword')}>Search By Keyword</li>
                      <li className={plannerStatus === "domain" ? 'active' : ''} onClick={() => handlePlannerFilter("domain")}>Search By Domain</li>
                    </ul>
                  </div>
                  <form className='input-form-block' onSubmit={handleGetResearchKeyword}>
                    <div className='keyword-research-tag-input'>
                      <div className='input-block'>
                        {plannerStatus === 'domain' ? <>
                          <input
                            type="url"
                            className="form-control domain-input"
                            placeholder="Enter Url"
                            name="url"
                            value={researchData?.url ?? ''}
                            onChange={handleUrlChange}
                            onKeyDown={handleUrlKeyDown}
                          />
                          {researchData?.errors && <small className="text-danger">{researchData?.errors?.url}</small>}
                        </> :
                          <>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Add Keyword"
                              name="keyword"
                              value={researchData?.keyword ?? ''}
                              onChange={handleChangeFields}
                            />
                            {researchData?.errors && <small className="text-danger">{researchData?.errors?.keyword}</small>}
                          </>
                        }
                      </div>
                      {countryDropDown()}
                      {plannerStatus === 'domain' &&
                        <div className='research-dropdown-menu'>
                          <SearchSelect
                            options={domainOptions || []}
                            getOptionLabel={(opt) => opt.label}
                            getOptionValue={(opt) => opt.value}
                            value={domainValue ?? ''}
                            placeholder="Select domain"
                            onChange={(val) => {
                              setDomainValue(val)
                            }}
                            isSearchable={false}
                            className="research-dropdown"
                          />
                        </div>
                      }
                      <button className='btn btn-primary btn-sm' type='submit' disabled={searchLoading}>
                        {searchLoading ? <Spinner size='sm' /> : <i className="ri-search-line search-icons"></i>}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
          }
        </>}
      <AddProjectKeyword
        setShow={setShow}
        show={show}
        project={project}
        selectkeywords={selectkeywords}
        setSelectkeywords={setSelectkeywords}
      />
    </>
  )
}

export default KeywordResearch
