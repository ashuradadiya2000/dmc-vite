import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import SearchSelect from "../../components/select";
import { useDebounce } from "../../components/debounce";
import { getAllCountryList, stateLocationList } from "../../services/common";
import { useNavigate } from "react-router-dom";
import { RemoveUrlDomain, engineIconsList, errorToast, isValidHttpUrl, menuLocalStorageset, safeBtoa } from "../../helper";
import { addProject } from "../../services/projects";
import { SAVE_DATE_INFO } from "../../redux/constants/actionTypes";
import ReactCountryFlag from "react-country-flag";
import ToolTipCustom from "../../components/tooltip";
import { Spinner } from "react-bootstrap";

export default function AddProject({ setIsUpdated, setShowAdd, fetchProject, project_page }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions } = useSelector((state) => state?.user);
  const [title, setTitle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(null);
  const [selectApiPullDay, setSelectApiPullDay] = useState('everyday');
  const [country, setCountry] = useState([]);
  const [titleError, setTitleError] = useState("");
  const [urlError, setUrlError] = useState("");
  const [statecity, setStatecity] = useState([]);
  const { token } = useSelector((state) => state.user);
  const [exitLimit, setExitLimit] = useState(false);
  const [engineRegion, setEngineRegion] = useState([
    {
      searchEngine: null,
      countryRegion: null,
      location: null,
      error1: null,
      error2: null,
      error3: null,
    },
  ]);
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
        setCountry(data?.data?.countries);
      }
    } catch (error) {
      errorToast(error);
    }
  };
  function isValid() {
    let isValid = true;
    if (!title) {
      isValid = false;
      setTitleError("Please fill this required field !");
    } else {
      setTitleError("");
    }
    // if (!url && !title) {
    //   isValid = false;
    //   setTitleError("Please fill this required field !");
    // } else {
    //   setTitleError("");
    // }
    if (!url) {
      isValid = false;
      setUrlError("Please fill this required field !");
    } else {
      setUrlError("");
    }
    if (url !== '') {
      if (isValidHttpUrl(url)) {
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
    //   isValid = false;
    //   setSelectApiPullDayError(" Please select this required field !");
    // } else {
    //   setSelectApiPullDayError("");
    // }

    for (let index = 0; index < engineRegion.length; index++) {
      const element1 = engineRegion[index].searchEngine;
      const element2 = engineRegion[index].countryRegion;
      const element3 = engineRegion[index].location;
      if (!element1) {
        isValid = false;
        const values = [...engineRegion];
        values[index]["error1"] = " Please select this required field !";
        setEngineRegion(values);
      } else {
        const values = [...engineRegion];
        values[index]["error1"] = "";
        setEngineRegion(values);
      }

      if (!element2) {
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
    return isValid;
  }

  const handleAddEnginenRegion = () => {
    setEngineRegion([
      ...engineRegion,
      { searchEngine: "", countryRegion: "", location: "" },
    ]);
  };

  const handleDeleteButton = (index) => {
    const values = [...engineRegion];
    values.splice(index, 1);
    // values.pop();
    setEngineRegion(values);
  };

  const handleAddProject = async () => {
    try {
      // event.preventDefault();
      setLoading(true);
      if (isValid() && title) {
        dispatch({ type: SAVE_DATE_INFO, payload: { custom: false, customlist: [], start: null, end: null, selected: false } });
        const projectCountry = engineRegion.map((el) => {
          return {
            search_engine: el?.searchEngine,
            country: {
              country_code: el?.countryRegion.country_code,
              name: el?.countryRegion.name,
              country_id: el?.countryRegion.id,
            },
            location: {
              location_id: el?.location?.location_id ?? el?.countryRegion.id,
              location: el?.location?.name?.split(', ').join(',') ?? el?.countryRegion?.name
            }
          };
        });
        // const phoneArr = ',' + phoneNumber?.join(',') + ',';
        let payload = {
          // || RemoveUrlDomain(url?.replace(/\/+$/, '')?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, ""))
          title: title,
          // title: title,
          url: url?.replace(/\/+$/, '')?.toLowerCase(),
          project_country_mapping: projectCountry,
          api_pull_day: selectApiPullDay,
          // number: phoneArr
          // assign_user_id: selectSubUser?.id,
        };
        const { data, status } = await addProject(payload);
        if (status === 200) {
          setShowAdd(false);
          setIsUpdated(true);
          const { id, url, title } = data?.data
          toast.success(data.message);
          localStorage.setItem('project_title', safeBtoa(title));
          localStorage.setItem('project_name', btoa(url))
          localStorage.setItem('table_name', btoa(id));
          menuLocalStorageset();
          localStorage.setItem('chart_active', 'average');
          if (userPermissions.includes('detail')) {
            navigate(`/project/${btoa(id)}/detail?mode=show_cr&checkproject=1`)
            setTimeout(() => {
              navigate(window.location.pathname + '?mode=show_cr')
            }, 200);
          }
          if (project_page) {
            await fetchProject();
          }
        } else {
          setShowAdd(false);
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

  const getAllStateCity = async (search) => {
    try {
      setIsLoadingIndex(currentIndex)
      const sort_code = engineRegion[currentIndex]?.countryRegion?.country_code
      const { data, status } = await stateLocationList(sort_code, search);
      if (status === 200) {
        setStatecity(data?.data);
      }
      setIsLoadingIndex(null)
    } catch (error) {
       
      setIsLoadingIndex(null)
      errorToast(error);
    }
  };

  const handleSelectCountry = (obj, index) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, countryRegion: obj, location: { location: '' } }
      }
      return item
    })
    setEngineRegion(temparr);
    setStatecity(null);
  }

  const handleSelectLocation = (obj, index) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, location: obj }
      }
      return item
    })
    setEngineRegion(temparr)
  }

  const handleSelectSearchEngine = (index, value) => {
    const temparr = engineRegion?.map((item, i) => {
      if (index === i) {
        return { ...item, searchEngine: value }
      }
      return item
    })
    setEngineRegion(temparr)
  }

  const reportDays = [
    { value: 'everyday', label: "Everyday" },
    // { value: 'weekly', label: "Weekly"},
    // { value: 'monthly', label: "Monthly"}
  ]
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
      // RemoveUrlDomain(url?.replace(/\/+$/, '')?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, ""))
      const urlValue = RemoveUrlDomain(e.target.value?.replace(/\/+$/, '')?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, ""));
      setTitle(urlValue);
    }
  };
  const handleChangeTitle = (e) => {
    if (!e.target.value) {
      setTitle('');
    } else {
      setTitle(e.target.value?.trimStart());
    }
  };
  return (
    <>
      <div className="row">
        <div className="col-lg-4">
          <div className="mb-3">
            <label className="form-label" htmlFor="url"> URL <span className="text-danger">*</span> </label>
            <input type="text" className="form-control" id="url" placeholder="https://www.demo.com" name="url" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
            <small className="text-danger">{urlError}</small>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="mb-3">
            <label className="form-label" htmlFor="title"> Company Name <span className="text-danger">*</span> </label>
            <input type="text" className="form-control" id="title" name="title" placeholder="Something Awesome" value={title ?? ''} onChange={handleChangeTitle} />
            <small className="text-danger">{titleError}</small>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="mb-3">
            <label htmlFor="note" className="form-label">Check Frequency <ToolTipCustom values="We recommend letting rank trackers check your rankings on a daily basis because it gives you: The level of detail you need to be able to quickly act when you see a huge drop." /></label>
            <input type="text" className="form-control text-capitalize" id="url" placeholder="enter check frequency" name="api_pull_day" value={selectApiPullDay ?? ''} disabled onChange={(e) => setSelectApiPullDay(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="search-engine-block" id="search-engine">
        {engineRegion?.map((item, index) => {
          return (
            <div className="row align-items-center" key={index}>
              <div className="col-lg-4">
                <div className="mb-3">
                  <label htmlFor="search_engine" className="form-label">Search Engine <span className="text-danger">*</span> </label>
                  <SearchSelect
                    options={engineIconsList || ""}
                    onChange={(obj) => {
                      handleSelectSearchEngine(index, obj?.value);
                    }}
                    value={engineIconsList?.find(el => el?.value === item?.searchEngine)}
                    placeholder="Select Search Engine"
                    className="project-page-select"
                  />
                  <small className="text-danger"> {engineRegion[index]?.error1} </small>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="mb-3">
                  <label className="form-label">Select Country<span className="text-danger">*</span> </label>
                  <SearchSelect
                    options={country}
                    getOptionLabel={(opt) => opt.name}
                    getOptionValue={(opt) => opt.name}
                    onChange={(e) => {
                      handleSelectCountry(e, index)
                      if (currentIndex !== index) {
                        setCurrentIndex(index)
                      }
                    }}
                    value={item?.countryRegion}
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
                  <small className="text-danger">
                    {engineRegion[index]?.error2}
                  </small>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="mb-3">
                  <label htmlFor="search_engine" className="form-label">Location</label>
                  <SearchSelect
                    isDisabled={!engineRegion[index]?.countryRegion}
                    options={statecity || []}
                    onChange={(e) => {
                      handleSelectLocation(e, index)
                    }}
                    onInputChange={(text) => {
                      setQuery(text)
                      if (currentIndex !== index) {
                        setCurrentIndex(index)
                      }
                    }}
                    isLoading={isLoadingIndex == index}
                    getOptionLabel={(opt) => opt.name}
                    getOptionValue={(opt) => opt.name}
                    value={item?.location?.location}
                    placeholder="Search your city"
                    maxMenuHeight={180}
                    className="project-page-select"
                  />
                  <small className="text-danger"> {engineRegion[index]?.error3} </small>
                </div>
              </div>
              <div className="col-lg-1 ps-lg-0">
                <div className="btn-groups mt-2 ">
                  {engineRegion.length - 1 === index &&
                    <button
                      type="button"
                      className="btn btn-sm btn-primary add-region"
                      onClick={() => handleAddEnginenRegion()}
                    >
                      <i className="ri-add-fill font-size-18"></i>
                    </button>}
                  {engineRegion?.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-danger add-region"
                      onClick={() => handleDeleteButton(index)}
                    >
                      <i className="ri-delete-bin-5-fill font-size-16"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="card-footer pb-0">
        <button className='btn btn-primary btn-sm min-w-100 ms-auto' onClick={handleAddProject} disabled={loading} type="submit" >
          Next {loading && <Spinner className="ms-2" size='sm' />}
        </button>
      </div>
    </>
  );
}
