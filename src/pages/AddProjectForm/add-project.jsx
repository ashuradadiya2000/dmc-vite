import React, { useEffect, useState } from 'react'
import SearchSelect from '../../components/select'
import { errorToast, isArrayValid, isValidHttpUrl, LoadingMessage, menuLocalStorageset, RemoveUrlDomain, safeBtoa } from '../../helper'
import { Form, Spinner } from 'react-bootstrap';
import { BingIcons, GoogleIcons, LaptopIcons, LimitCard, MobileIcons } from '../../components/icons/icons';
import { toast } from 'react-toastify';
import { useDebounce } from '../../components/debounce';
import { GetLocationList } from '../../services/common';
import { SAVE_DATE_INFO } from '../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';
import { addProject, fetchProjectId, projectUpdate } from '../../services/projects';
import ReactCountryFlag from 'react-country-flag';
import ConnectAdminModal from '../SubscriptionPlanList/ConnectAdmin-modal';
import { useNavigate } from 'react-router-dom';

const AddProjectModal = ({ setStep, connection_page, ranking_page, setProjectPageShow, keyword_ranking, setCountriesList, ranking_pageData }) => {
  const dispatch = useDispatch();
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const navigate = useNavigate();
  const [title, setTitle] = useState(null);
  const [url, setUrl] = useState(null);
  const [errorList, setErrorList] = useState('');
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const table_name = localStorage.getItem('table_name');
  const update_project = localStorage.getItem('update_project');
  const project_setting = localStorage.getItem('project_setting');
  const ranking_project = localStorage.getItem('ranking_project');
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => setExitLimit(false);
  const [searchEngine, setSearchEngine] = useState({
    engineList: [
      {
        country: null,
        search_engine: null,
        device: null
      }
    ],
  });

  const handleLocationChange = (index, obj) => {
    const updatedList = searchEngine?.engineList?.map((item, i) => {
      if (index === i) {
        return { ...item, country: obj };
      }
      return item;
    });
    setSearchEngine({ ...searchEngine, engineList: updatedList });
  };

  const handleSearchEngineChange = (value, index) => {
    const updatedList = searchEngine?.engineList?.map((item, i) => {
      if (index === i) {
        return { ...item, search_engine: value };
      }
      return item;
    });
    setSearchEngine({ ...searchEngine, engineList: updatedList });
  };

  const handleDeviceChange = (value, index) => {
    const updatedList = searchEngine?.engineList?.map((item, i) => {
      if (index === i) {
        return { ...item, device: value };
      }
      return item;
    });
    setSearchEngine({ ...searchEngine, engineList: updatedList });
  };

  const handleAddEngine = () => {
    if (searchEngine.engineList.length) {
      setSearchEngine({
        ...searchEngine,
        engineList: [
          ...searchEngine.engineList,
          { country: '', search_engine: '', device: '' }
        ],
      });
    }
  };

  const handleDeleteButton = (index) => {
    const updatedContacts = [...searchEngine.engineList];
    updatedContacts.splice(index, 1);
    setSearchEngine({ ...searchEngine, engineList: updatedContacts });
  };

  const handleKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = url;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setUrl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      }
    }
  };

  const handleInputChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setUrl('');
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setUrl(value);
    if (e.target.value) {
      if (ranking_project === 'true') {
        setTitle(title);
      } else if (!connection_page) {
        const urlValue = RemoveUrlDomain(e.target.value?.replace(/\/+$/, '')?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, ""));
        setTitle(urlValue);
      }
    }
  };

  const handleChangeTitle = (e) => {
    if (!e.target.value) {
      setTitle('');
    } else {
      setTitle(e.target.value?.trimStart());
    }
  };

  const [statecity, setStatecity] = useState([]);
  const [query, setQuery] = useState('');
  const searchQuery = useDebounce(query, 500);
  const [currentIndex, setCurrentIndex] = useState(false);
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      getAllStateCity(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  useEffect(() => {
    if (ipLocationInfo && !table_name) {
      getAllStateCity(ipLocationInfo?.city ?? ipLocationInfo?.region ?? ipLocationInfo?.country_name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ipLocationInfo])

  const getAllStateCity = async (search, projectId) => {
    try {
      setIsLoadingIndex(currentIndex)
      const { data, status } = await GetLocationList(search);
      if (status === 200) {
        const updatedLocations = data?.data?.locations?.map(location => {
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
        if (ipLocationInfo && (!table_name || projectId)) {
          const selectCountry = updatedLocations?.find(el => el?.country_code === ipLocationInfo?.country_code);
          if (selectCountry) {
            setSearchEngine({
              engineList: [
                {
                  country: selectCountry,
                  search_engine: "google",
                  device: "desktop"
                }
              ],
            })
          }
        }
      }
      setIsLoadingIndex(null)
    } catch (error) {
      setIsLoadingIndex(null)
      errorToast(error);
    }
  };

  const handleAddProject = async () => {
    try {
      let error = {};
      if (!isValidHttpUrl(url)) {
        error.url = 'Please enter a valid domain (e.g., https://example.com)';
      }
      if (!title) {
        error.title = 'Please fill this required field!';
      }
      if (Array.isArray(searchEngine?.engineList)) {
        error.engineList = [];
        searchEngine?.engineList?.forEach((ele, index) => {
          const engineErrors = {};
          if (!ele?.country) {
            engineErrors.country = 'Please fill this required field!';
          }
          if (!ele?.search_engine) {
            engineErrors.search_engine = 'Please fill this required field!';
          }
          if (!ele?.device) {
            engineErrors.device = 'Please fill this required field!';
          }
          if (Object.keys(engineErrors).length > 0) {
            error.engineList[index] = engineErrors;
          }
        });
      }
      setErrorList({ ...errorList, errors: error });
      setLoading(true);
      if (isValidHttpUrl(url) && (Object.keys(error)?.length === 0 || error?.engineList?.length === 0)) {
        dispatch({ type: SAVE_DATE_INFO, payload: { custom: false, customlist: [], start: null, end: null, selected: false } });
        const projectCountry = searchEngine?.engineList?.map((el) => {
          let searchEngineCode;
          if (el?.search_engine === "google") {
            searchEngineCode = el?.device === "desktop" ? 1 : el?.device === "mobile" ? 2 : '';
          } else if (el?.search_engine === "bing") {
            searchEngineCode = el?.device === "desktop" ? 3 : el?.device === "mobile" ? 4 : '';
          }
          return {
            search_engine: searchEngineCode,
            country: {
              country_code: el?.country.country_code,
              name: el?.country.country_name,
              country_id: el?.country.country_id,
            },
            location: {
              location_id: el?.country?.location_id,
              location: el?.location?.name?.split(', ').join(',') ?? el?.country?.name
            }
          };
        });
        let payload = {
          title: title,
          url: url?.replace(/\/+$/, '')?.toLowerCase(),
          project_country_mapping: projectCountry,
          api_pull_day: 'everyday',
        };
        const { data, status } = await addProject(payload);
        if (status === 200) {
          setStep('keyword_modal');
          const { id, url, title } = data?.data
          toast.success(data.message);
          localStorage.setItem('project_title', safeBtoa(title));
          localStorage.setItem('project_name', btoa(url))
          localStorage.setItem('table_name', btoa(id));
          menuLocalStorageset();
          localStorage.setItem('chart_active', 'average');
          localStorage.setItem('add_project_status', true);
          navigate(window.location.pathname + '?checkplanservices=1')
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 200);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.data?.hasLimitOver === true) {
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

  const FetchProjectById = async () => {
    try {
      setUpdateLoading(true);
      const { data, status } = await fetchProjectId(atob(table_name));
      if (status === 200) {
        setTitle(data?.data?.title)
        setUrl(data?.data?.url)
        if (data?.data?.url && data?.data?.project_country_mapping?.length > 0) {
          setSearchEngine({
            engineList: data?.data?.project_country_mapping
          });
        } else if (ipLocationInfo) {
          getAllStateCity(ipLocationInfo?.city ?? ipLocationInfo?.region ?? ipLocationInfo?.country_name, 'project_id');
        }
      }
      setUpdateLoading(false);
    } catch (error) {
      setUpdateLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (table_name === null || table_name === '' || table_name === undefined) return;
    FetchProjectById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table_name]);

  const project_url = localStorage.getItem('project_url');

  const handleProjectUpdate = async (event) => {
    event.preventDefault();
    try {
      let error = {};
      if (!isValidHttpUrl(url)) {
        error.url = 'Please enter a valid domain (e.g., https://example.com)';
      }
      if (!title) {
        error.title = 'Please fill this required field!';
      }
      if (Array.isArray(searchEngine?.engineList)) {
        error.engineList = [];
        searchEngine?.engineList?.forEach((ele, index) => {
          const engineErrors = {};
          if (!ele?.country && !ele?.id) {
            engineErrors.country = 'Please fill this required field!';
          }
          if (!ele?.search_engine && !ele?.id) {
            engineErrors.search_engine = 'Please fill this required field!';
          }
          if (!ele?.device && !ele?.id) {
            engineErrors.device = 'Please fill this required field!';
          }
          if (Object.keys(engineErrors).length > 0) {
            error.engineList[index] = engineErrors;
          }
        });
      }
      setErrorList({ ...errorList, errors: error });
      setLoading(true);
      if (isValidHttpUrl(url) && title && error?.engineList?.length === 0) {
        const projectCountry = searchEngine?.engineList?.map((el) => {
          let searchEngineCode;
          if (el?.search_engine === "google") {
            searchEngineCode = el?.device === "desktop" ? 1 : el?.device === "mobile" ? 2 : '';
          } else if (el?.search_engine === "bing") {
            searchEngineCode = el?.device === "desktop" ? 3 : el?.device === "mobile" ? 4 : '';
          }
          let obj = {
            search_engine: el?.id ? el?.search_engine : searchEngineCode,
            country: {
              country_code: el?.country.country_code,
              name: el?.country?.name,
              country_id: el?.country.google_id ?? el?.country.country_id,
            },
            location: {
              location: el?.locations?.location ?? el?.locations?.name?.split(', ').join(',') ?? el?.country?.name,
              location_id: el?.country.location_id ?? el?.locations?.google_id ?? el?.country.id
            }
          }
          if (el?.id) {
            obj['id'] = el?.id
          }
          if (el?.project_id) {
            obj['project_id'] = el?.project_id
          }
          return obj
        });
        const payload = {
          title: title,
          url: url?.replace(/\/+$/, '')?.toLowerCase(),
          project_country_mapping: projectCountry,
          api_pull_day: 'everyday',
        }
        const { data, status } = await projectUpdate(atob(table_name), payload);
        if (status === 200) {
          ["update_project", "project_setting", "ranking_project"]?.forEach(key => localStorage.removeItem(key));
          if (project_url === 'true' && ranking_page) {
            setProjectPageShow(false);
            setCountriesList(true);
          } else {
            if (keyword_ranking) {
              setCountriesList(true);
            }
            setStep('keyword_modal');
            const { id } = data?.data
            toast.success(data.message);
            localStorage.setItem('project_title', safeBtoa(title));
            localStorage.setItem('project_name', btoa(url))
            localStorage.setItem('table_name', btoa(id));
            menuLocalStorageset();
            localStorage.setItem('chart_active', 'average');
          }
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  return (
    <div className='add-card-block'>
      <div className="row g-3 g-md-4 g-xxl-5 mb-3" style={{ position: 'relative' }}>
        <div className="col-lg-6">
          <div className="form-group">
            <label className="form-label"> URL <span className="text-danger">*</span> </label>
            <input type="text" className="form-control" id="url" placeholder="https://www.demo.com" name="url" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
            {errorList?.errors?.url && <small className="text-danger">{errorList?.errors?.url}</small>}
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label className="form-label">Company Name<span className="text-danger">*</span> </label>
            <input type="text" className="form-control" id="title" name="title" placeholder="Enter your company name" value={title ?? ''} onChange={handleChangeTitle} />
            {errorList?.errors?.title && <small className="text-danger">{errorList?.errors?.title}</small>}
          </div>
        </div>
      </div>
      {updateLoading ? <div className='text-center p-3'><LoadingMessage /></div> : <>
        <div className="add-project-details mb-3">
          {isArrayValid(searchEngine?.engineList)?.map((item, index) => {
            return (
              <div key={index} className='mb-3'>
                <div className="inner-input-block row g-3 g-lg-4 g-xxl-5 mb-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label"> Location <span className="text-danger">*</span> </label>
                      <SearchSelect
                        options={statecity || []}
                        onChange={(e) => {
                          handleLocationChange(index, e)
                        }}
                        onInputChange={(text) => {
                          setQuery(text)
                          if (currentIndex !== index) {
                            setCurrentIndex(index)
                          }
                        }}
                        value={item?.locations ?? item?.country}
                        formatOptionLabel={locations => (
                          <div className="project-item">
                            <ReactCountryFlag countryCode={locations?.country_code} svg title={locations?.country_code}
                              style={{
                                width: "16px",
                                height: "16px",
                              }}
                            />
                            <span>{locations?.location ?? locations?.name}</span>
                          </div>
                        )}
                        isLoading={isLoadingIndex == index}
                        getOptionLabel={(opt) => opt.name}
                        getOptionValue={(opt) => opt.location_id}
                        placeholder="Search your city"
                        maxMenuHeight={180}
                        className="project-page-select"
                        isDisabled={item?.id}
                      />
                      {errorList?.errors?.engineList[index] && <small className="text-danger">{errorList?.errors?.engineList[index]?.country}</small>}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="add-search-engine-block">
                      <div className="form-group">
                        <label className="form-label white-space"> Search Engine <span className="text-danger">*</span> </label>
                        <div className='engine-device-radio-btn'>
                          <div className='custom-tooltip'>
                            <Form.Check
                              inline
                              label={<GoogleIcons />}
                              name={`engine_${index}`}
                              type="radio"
                              id={`engine_1_${index}`}
                              checked={searchEngine.engineList[index].search_engine === 'google' || item?.search_engine === 1 || item?.search_engine === 2}
                              onChange={() => handleSearchEngineChange('google', index)}
                              disabled={item?.id}
                            />
                            <span className="hover-tooltip">Google</span>
                          </div>
                          <div className='custom-tooltip'>
                            <Form.Check
                              inline
                              label={<BingIcons />}
                              name={`engine_${index}`}
                              type="radio"
                              id={`engine_2_${index}`}
                              checked={searchEngine.engineList[index].search_engine === 'bing' || item?.search_engine === 3 || item?.search_engine === 4}
                              onChange={() => handleSearchEngineChange('bing', index)}
                              disabled={item?.id}
                            />
                            <span className="hover-tooltip">Bing</span>
                          </div>
                        </div>
                        {errorList?.errors?.engineList[index] && <small className="text-danger">{errorList?.errors?.engineList[index]?.search_engine}</small>}
                      </div>
                      <div className="form-group">
                        <label className="form-label white-space"> Device <span className="text-danger">*</span> </label>
                        <div className='engine-device-radio-btn'>
                          <div className='custom-tooltip'>
                            <Form.Check
                              inline
                              label={<LaptopIcons />}
                              name={`device_${index}`}
                              type="radio"
                              id={`device_1_${index}`}
                              checked={searchEngine.engineList[index].device === 'desktop' || item?.search_engine === 1 || item?.search_engine === 3}
                              onChange={() => handleDeviceChange('desktop', index)}
                              disabled={item?.id}
                            />
                            <span className="hover-tooltip">Desktop</span>
                          </div>
                          <div className='custom-tooltip'>
                            <Form.Check
                              inline
                              label={<MobileIcons />}
                              name={`device_${index}`}
                              type="radio"
                              id={`device_2_${index}`}
                              checked={searchEngine.engineList[index].device === 'mobile' || item?.search_engine === 2 || item?.search_engine === 4}
                              onChange={() => handleDeviceChange('mobile', index)}
                              disabled={item?.id}
                            />
                            <span className="hover-tooltip">Mobile</span>
                          </div>
                          {searchEngine?.engineList?.length > 1 && (
                            <span className="btn btn-sm btn-danger delete-btn" onClick={() => handleDeleteButton(index)}>
                              <i className="ri-delete-bin-5-line"></i>
                            </span>
                          )}
                        </div>
                        {errorList?.errors?.engineList[index] && <small className="text-danger">{errorList?.errors?.engineList[index]?.device}</small>}
                      </div>
                    </div>
                  </div>
                </div>
                {searchEngine?.engineList?.length - 1 === index && searchEngine?.engineList?.length && (
                  <span className="add-btn" onClick={handleAddEngine}>
                    <i className="ri-add-line"></i>Add More Location
                  </span>
                )}
                {searchEngine?.errors && searchEngine.errors[index] && (
                  <small className="text-danger ms-4">{searchEngine.errors[index]?.phone}</small>
                )}
              </div>
            )
          })}
        </div>
      </>}
      <div className='add-card-btn d-block'>
        {update_project ? <button className='btn btn-primary min-100' onClick={handleProjectUpdate} disabled={loading} type="submit">
          {ranking_pageData ? 'Submit' : ranking_project || project_url === 'false' || project_setting ? 'Next : Add Keywords' : 'Update Project'} {loading && <Spinner className="ms-2" size='sm' />}
        </button> :
          <button className='btn btn-primary min-100' onClick={handleAddProject} disabled={loading} type="submit">
            {loading ? 'You are fetching keywords' : 'Next : Add Keywords'}  {loading && <Spinner className="ms-2" size='sm' />}
          </button>}
        {userInfo?.parent_id ?
          <ConnectAdminModal
            show={exitLimit}
            onHide={handleConnectClose}
          /> :
          exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
        }
      </div>
    </div>
  )
}

export default AddProjectModal
