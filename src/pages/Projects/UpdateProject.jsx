import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import SearchSelect from "../../components/select";
import { useDebounce } from "../../components/debounce";
import { getAllCountryList, stateLocationList } from '../../services/common';
import { engineIconsList, errorToast, isValidHttpUrl, menuLocalStorageset, safeBtoa } from '../../helper';
import { fetchProjectId, projectUpdate } from '../../services/projects';
import ReactCountryFlag from 'react-country-flag';
import ToolTipCustom from '../../components/tooltip';
import { Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function UpdateProject({ setIsUpdated = () => { }, projectId, setShowUpdate, fetchProject, project_page, ranking_page, ranking_update, setCountryShow, setShowUpdateProject }) {
  const navigate = useNavigate()
  const { userPermissions } = useSelector((state) => state?.user);
  const [loading, setLoading] = useState(false);
  const [titleUpdate, setTitleUpdate] = useState('');
  const [urlUpdate, setUrlUpdate] = useState('');
  const [selectApiPullDay, setSelectApiPullDay] = useState('');
  const [titleError, setTitleError] = useState('');
  const [countryUpdate, setCountryUpdate] = useState([]);
  const [statecity, setStatecity] = useState([]);
  const [urlError, setUrlError] = useState('');
  const { token } = useSelector((state) => state.user);
  const [phoneNumber, setPhoneNumber] = useState([]);
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const [engineRegion, setEngineRegion] = useState([
    {
      search_engine: null,
      country: null,
      locations: null,
      error1: null,
      error2: null,
      error3: null,
    },
  ]);
  const convertStringToArray = (str) => {
    if (!str) return [];
    return str.split(',').map(item => item.trim()).filter(item => item);
  };
  const fetchprojectById = async () => {
    const { data, status } = await fetchProjectId(projectId);
    if (status === 200) {
      setTitleUpdate(data?.data?.title)
      setUrlUpdate(data?.data?.url)
      setSelectApiPullDay(data?.data?.api_pull_day)
      // const phoneNumbersArray = convertStringToArray(data?.data?.number);
      // setPhoneNumber(phoneNumbersArray);
      if (data?.data?.url && data?.data?.project_country_mapping?.length > 0) {
        setEngineRegion(data?.data?.project_country_mapping);
      } else {
        setEngineRegion([{
          search_engine: null,
          country: null,
          locations: null,
          error1: null,
          error2: null,
          error3: null,
        }]);
      }
    }
  }
  useEffect(() => {
    if (projectId === null || projectId === '' || projectId === undefined) return;
    fetchprojectById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, token]);

  useEffect(() => {
    (async () => {
      await getAllCountries();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList()
      if (status === 200) {
        setCountryUpdate(data?.data?.countries)
      }
    } catch (error) {
      errorToast(error);
    }
  };

  function isValid() {
    let isValid = true
    if (!titleUpdate) {
      isValid = false
      setTitleError("Please fill this required field !")
    } else {
      setTitleError("")
    }
    if (!urlUpdate) {
      isValid = false
      setUrlError(" Please fill this required field !")
    } else {
      setUrlError("")
    }
    if (urlUpdate !== '') {
      if (isValidHttpUrl(urlUpdate)) {
        isValid = true;
      } else {
        setUrlError("Please enter a valid url");
        isValid = false;
      }
    }
    // if (phoneNumber?.length == 0) {
    //   isValid = false;
    //   setPhoneNumberError("Please fill this required field !");
    // } else {
    //   setPhoneNumberError("");
    // }
    // if (!selectApiPullDay) {
    //     isValid = false
    //     setSelectApiPullDayError(" Please select this required field !")
    // } else {
    //     setSelectApiPullDayError("")
    // }

    for (let index = 0; index < engineRegion.length; index++) {
      const element1 = engineRegion[index].search_engine;
      const element2 = engineRegion[index].country;

      if (!element1 || element1 === '') {
        isValid = false;
        const values = [...engineRegion];
        values[index]["error1"] = " Please select this required field !";
        setEngineRegion(values);
      } else {
        const values = [...engineRegion];
        values[index]["error1"] = "";
        setEngineRegion(values);
      }

      if (element2 === "" || element2 === null || element2 === undefined) {
        isValid = false;
        const values = [...engineRegion];
        values[index]["error2"] = " Please fill this required field !";
        setEngineRegion(values);
      } else {
        const values = [...engineRegion];
        values[index]["error2"] = "";
        setEngineRegion(values);
      }
    }
    return isValid
  }

  const handleProjectUpdate = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      if (isValid()) {
        const projectCountry = engineRegion?.map((el) => {
          let obj = {
            search_engine: el?.search_engine,
            country: {
              country_code: el?.country.country_code,
              name: el?.country.name,
              country_id: el?.country.id ?? el?.country.google_id,
            },
            location: {
              location: el?.locations?.location ?? el?.locations?.name?.split(', ').join(',') ?? el?.country?.name,
              location_id: el?.locations?.location_id ?? el?.locations?.google_id ?? el?.country.id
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
        // const phoneArr = ',' + phoneNumber?.join(',') + ',';
        const payload = {
          title: titleUpdate,
          url: urlUpdate?.replace(/\/+$/, '')?.toLowerCase(),
          project_country_mapping: projectCountry,
          api_pull_day: selectApiPullDay,
          // number: phoneArr
        }
        const { data, status } = await projectUpdate(projectId, payload);
        if (status === 200) {
          toast.success(data?.message);
          if (typeof (fetchProject) === 'function') {
            if (project_page) {
              await fetchProject()
            }
          }
          if (setIsUpdated) {
            setIsUpdated(true);
          }
          if (ranking_update) {
            setCountryShow(true);
            setShowUpdateProject(false);
          } else {
            setShowUpdate(false);
          }
          localStorage.removeItem('project_url');
          if (ranking_page) {
            const { id, url, title } = data?.data
            localStorage.setItem('project_title', safeBtoa(title));
            localStorage.setItem('project_name', btoa(url))
            localStorage.setItem('table_name', btoa(id));
            localStorage.setItem('ranking_dashboard', true);
            menuLocalStorageset();
            localStorage.setItem('chart_active', 'average');
            if (userPermissions.includes('detail')) {
              navigate(`/project/${btoa(id)}/detail?mode=show_cr&checkproject=1`)
              setTimeout(() => {
                navigate(window.location.pathname + '?mode=show_cr')
              }, 200);
            }
          }
        } else {
          toast.error(`Error: ${data?.message}`);
          setShowUpdate(false);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  }

  const handleAddEnginenRegion = () => {
    setEngineRegion([...engineRegion, { search_engine: '', country: '', location: '' }]);
  };

  const handleDeleteButton = (index) => {
    const values = [...engineRegion];
    values.splice(index, 1);
    // values.pop();
    setEngineRegion(values);
  };

  const [query, setQuery] = useState('');
  const searchQuery = useDebounce(query, 500);
  const [currentIndex, setCurrentIndex] = useState(null);
  useEffect(() => {
    if (searchQuery && searchQuery?.length >= 2) {
      getAllStateCity(searchQuery)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, searchQuery?.length])

  const [isLoadingIndex, setIsLoadingIndex] = useState(null);
  const getAllStateCity = async (search) => {
    try {
      setIsLoadingIndex(currentIndex);
      const sort_code = engineRegion[currentIndex].country.country_code;
      const { data, status } = await stateLocationList(sort_code, search);
      if (status === 200) {
        setStatecity(data?.data);
      }
      setIsLoadingIndex(null);
    } catch (error) {

      setIsLoadingIndex(null);
      errorToast(error);
    }
  };

  const handleSelectCountry = (obj, index) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, country: obj, locations: '' };
      }
      return item;
    });
    setEngineRegion(temparr);
    setStatecity([]);
  };

  const handleSelectLocation = (obj, index) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, locations: obj };
      }
      return item;
    });
    setEngineRegion(temparr);
  };

  const handleSelectSearchEngine = (index, value) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, search_engine: value };
      }
      return item;
    });
    setEngineRegion(temparr);
  };

  const reportDays = [
    { value: 'everyday', label: "Everyday" },
    // { value: 'weekly', label: "Weekly"},
    // { value: 'monthly', label: "Monthly"}
  ]
  // const handleUrlChange = (e) => {
  //   let value = e.target.value;
  //   if (!value.startsWith('http://') && !value.startsWith('https://')) {
  //     value = 'https://' + value;
  //   }
  //   setUrlUpdate(value);
  // };
  const handleKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = urlUpdate;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setUrlUpdate('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setUrlUpdate(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setUrlUpdate(updatedValue);
      }
    }
  };

  const handleUrlChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setUrlUpdate('');
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setUrlUpdate(value);
  };
  return (
    <>
      <form className='project-update' onSubmit={handleProjectUpdate}>
        <div className="row">
          <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label" htmlFor="url">URL</label>
              <input type="text" className="form-control" id="url" placeholder="https://www.demo.com" value={urlUpdate ?? ''} onChange={handleUrlChange} onKeyDown={handleKeyDown} />
              <small className="text-danger">{urlError}</small>
              <span className="invalid-feedback hide" role="alert" id="url-error"> <strong></strong> </span>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label" htmlFor="title">Company Name</label>
              <input type="text" className="form-control" id="titleUpdate" name="title" placeholder="Something Awesome" value={titleUpdate ?? ''} onChange={(e) => setTitleUpdate(e.target.value)} />
              <small className="text-danger">{titleError}</small>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="mb-3">
              <label htmlFor="note" className="form-label">Check Frequency <ToolTipCustom values="We recommend letting rank trackers check your rankings on a daily basis because it gives you: The level of detail you need to be able to quickly act when you see a huge drop." /></label>
              <input type="text" className="form-control text-capitalize" name='api_pull_day' id="url" placeholder="enter check frequency" value={selectApiPullDay ?? ''} onChange={(e) => setSelectApiPullDay(e.target.value)} disabled />
            </div>
          </div>
        </div>
        <div id="search-engine" className='search-engine-block mb-3'>
          {engineRegion && engineRegion?.length > 0 && engineRegion?.map((item, index) => {
            return (
              <div className="row align-items-center" key={index}>
                <div className="col-lg-4">
                  <div className="mb-3">
                    <label htmlFor="search_engine" className="form-label">Search Engine </label>
                    <SearchSelect
                      isDisabled={item?.id}
                      value={engineIconsList.find(el => el?.value == item.search_engine)}
                      options={engineIconsList}
                      onChange={(obj) => {
                        handleSelectSearchEngine(index, obj?.value);
                      }}
                      placeholder="Select Search Engine"
                      className="project-page-select"
                    />
                    <small className="text-danger">{engineRegion[index]?.error1}</small>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="mb-3">
                    <label htmlFor="region" className="form-label">Select Country</label>
                    <SearchSelect
                      isDisabled={item?.id}
                      value={item?.country}
                      options={countryUpdate}
                      getOptionLabel={(opt) => opt.name}
                      getOptionValue={(opt) => opt.name}
                      onChange={(e) => {
                        handleSelectCountry(e, index)
                        if (currentIndex !== index) {
                          setCurrentIndex(index)
                        }
                      }}
                      formatOptionLabel={country => (
                        <div className="project-item">
                          <ReactCountryFlag countryCode={country?.country_code} svg title={country?.country_code}
                            style={{
                              width: "16px",
                              height: "16px",
                            }}
                          />
                          <span>{country?.name}</span>
                        </div>
                      )}
                      placeholder="Select country"
                      maxMenuHeight={180}
                      className="project-page-select"
                    />
                    <small className="text-danger"> {engineRegion[index]?.error2} </small>
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="mb-3">
                    <label htmlFor="search_engine" className="form-label">Location</label>
                    <SearchSelect
                      isDisabled={item?.id}
                      // isDisabled={!engineRegion[index]?.countryRegion}
                      onChange={(e) => {
                        handleSelectLocation(e, index)
                      }}
                      onInputChange={(text) => {
                        setQuery(text)
                        if (currentIndex !== index) {
                          setCurrentIndex(index)
                        }
                      }}
                      options={statecity || []}
                      getOptionLabel={(opt) => opt?.location || opt.name}
                      getOptionValue={(opt) => opt?.location || opt.name}
                      value={item?.locations}
                      placeholder="Search your city"
                      isLoading={isLoadingIndex == index}
                      maxMenuHeight={180}
                      className="project-page-select"
                    />
                    <small className="text-danger"> {engineRegion[index]?.error3} </small>
                  </div>
                </div>
                <div className="col-lg-1 ps-lg-0">
                  <div className="btn-groups mt-2">
                    {engineRegion?.length - 1 === index && <button type="button" className="btn btn-sm btn-primary add-region" onClick={() => handleAddEnginenRegion()}><i
                      className="ri-add-fill font-size-18"></i>
                    </button>}
                    {/* {!item?.id && engineRegion?.length > 1 && (engineRegion?.length === index + 1) ? */}
                    {engineRegion.length > 1 && (
                      <button type="button" className="btn btn-sm btn-danger add-region" onClick={() => handleDeleteButton(index)}><i className="ri-delete-bin-5-fill font-size-16" ></i>
                      </button>
                    )}
                    {/* : null} */}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="card-footer p-0">
          <button className='btn btn-primary btn-sm ms-auto' disabled={loading} type="submit"> Save Project {loading && <Spinner className="ms-2" size='sm' />} </button>
        </div>
      </form>
    </>
  )
}
