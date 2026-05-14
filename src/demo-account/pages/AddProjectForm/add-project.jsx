import React, { useEffect, useState } from 'react'
import SearchSelect from '../../../components/select'
import { isArrayValid, menuLocalStorageset, RemoveUrlDomain } from '../../../helper'
import { Form, Spinner } from 'react-bootstrap';
import { IconsProvider } from '../../../components/icons/icons';
import { useDebounce } from '../../../components/debounce';
import { useDispatch } from 'react-redux';
import ReactCountryFlag from 'react-country-flag';
import { LocationList, updateProjectList } from './data';

const AddProjectModal = ({ setStep, connection_page, ranking_page, setProjectPageShow, keyword_ranking, setCountriesList, ranking_pageData }) => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState(null);
  const [url, setUrl] = useState(null);
  const [errorList, setErrorList] = useState('');
  const [loading, setLoading] = useState(false);
  const table_name = localStorage.getItem('table_name');
  const update_project = localStorage.getItem('update_project');
  const ranking_project = localStorage.getItem('ranking_project');
  const project_setting = localStorage.getItem('project_setting');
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
          { location: '', search_engine: '', device: '' }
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
    const updatedLocations = LocationList?.locations?.map(location => {
      const matchingCountry = LocationList?.countries?.find(country => country?.country_code === location?.country_code);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleAddProject = async () => {
    try {
      let error = {};
      if (!url) {
        error.url = 'Please fill this required field!';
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
      if (Object.keys(error)?.length == 0 || error?.engineList?.length === 0) {
        setStep('keyword_modal');
        menuLocalStorageset();
        localStorage.setItem('chart_active', 'average');
        localStorage.setItem('add_project_status', true);
      }
      setLoading(false);
    } catch (error) {

    }
  };

  useEffect(() => {
    if (table_name === null || table_name === '' || table_name === undefined) return;
    setTitle(updateProjectList?.title)
    setUrl(updateProjectList?.url)
    if (updateProjectList?.url && updateProjectList?.project_country_mapping?.length > 0) {
      setSearchEngine({
        engineList: updateProjectList?.project_country_mapping
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table_name]);

  const project_url = localStorage.getItem('project_url');
  const handleProjectUpdate = async (event) => {
    event.preventDefault();
    try {
      let error = {};
      if (!url) {
        error.url = 'Please fill this required field!';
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
      if (url && title && error?.engineList?.length === 0) {
        localStorage.removeItem('update_project');
        localStorage.removeItem('ranking_project');
        if (project_url === 'true' && ranking_page) {
          setProjectPageShow(false);
          setCountriesList(true);
        } else {
          if (keyword_ranking) {
            setCountriesList(true);
          }
          setStep('keyword_modal');
          localStorage.setItem('project_title', btoa(title));
          localStorage.setItem('project_name', btoa(url))
          menuLocalStorageset();
          localStorage.setItem('chart_active', 'average');
        }
      }
      setLoading(false);
    } catch (error) {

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
                        <Form.Check
                          inline
                          label={<IconsProvider.GoogleIcons />}
                          name={`engine_${index}`}
                          type="radio"
                          id={`engine_1_${index}`}
                          checked={searchEngine.engineList[index].search_engine === 'google'}
                          onChange={() => handleSearchEngineChange('google', index)}
                          disabled={item?.id}
                        />
                        <Form.Check
                          inline
                          label={<IconsProvider.BingIcons />}
                          name={`engine_${index}`}
                          type="radio"
                          id={`engine_2_${index}`}
                          checked={searchEngine.engineList[index].search_engine === 'bing'}
                          onChange={() => handleSearchEngineChange('bing', index)}
                          disabled={item?.id}
                        />
                      </div>
                      {errorList?.errors?.engineList[index] && <small className="text-danger">{errorList?.errors?.engineList[index]?.search_engine}</small>}
                    </div>
                    <div className="form-group">
                      <label className="form-label white-space"> Device <span className="text-danger">*</span> </label>
                      <div className='engine-device-radio-btn'>
                        <Form.Check
                          inline
                          label={<IconsProvider.LaptopIcons />}
                          name={`device_${index}`}
                          type="radio"
                          id={`device_1_${index}`}
                          checked={searchEngine.engineList[index].device === 'desktop'}
                          onChange={() => handleDeviceChange('desktop', index)}
                          disabled={item?.id}
                        />
                        <Form.Check
                          inline
                          label={<IconsProvider.MobileIcons />}
                          name={`device_${index}`}
                          type="radio"
                          id={`device_2_${index}`}
                          checked={searchEngine.engineList[index].device === 'mobile'}
                          onChange={() => handleDeviceChange('mobile', index)}
                          disabled={item?.id}
                        />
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
                  <i className="ri-add-line"></i>Add more
                </span>
              )}
              {searchEngine?.errors && searchEngine.errors[index] && (
                <small className="text-danger ms-4">{searchEngine.errors[index]?.phone}</small>
              )}
            </div>
          )
        })}
      </div>
      <div className='add-card-btn d-block'>
        {update_project ? <button className='btn btn-primary min-100' onClick={handleProjectUpdate} disabled={loading} type="submit">
          {ranking_pageData ? 'Submit' : ranking_project || project_url === 'false' || project_setting ? 'Next : Add Keywords' : 'Update Project'} {loading && <Spinner className="ms-2" size='sm' />}
        </button> :
          <button className='btn btn-primary min-100' onClick={handleAddProject} disabled={loading} type="submit">
            {loading ? 'You are fetching keywords' : 'Next : Add Keywords'}  {loading && <Spinner className="ms-2" size='sm' />}
          </button>}
      </div>
    </div>
  )
}

export default AddProjectModal
