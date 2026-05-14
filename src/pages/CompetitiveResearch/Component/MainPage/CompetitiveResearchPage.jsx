import { useEffect, useState, useRef } from "react";
import SearchSelect from "../../../../components/select";
import { Spinner } from "react-bootstrap";
import ReactCountryFlag from "react-country-flag";
import { getAllCountryList } from "../../../../services/common";
import { getCompetitiveUserHistory, organicPaidCompetitiveData, } from "../../../../services/competitive-research";
import { errorToast, isValidHttpUrl, navigateApiCall, } from "../../../../helper";
import { LimitCard } from "../../../../components/icons/icons";
import { useSelector } from "react-redux";
import ConnectAdminModal from "../../../SubscriptionPlanList/ConnectAdmin-modal";
import { useNavigate } from "react-router-dom";
import CompetiiveResearchImgSectin from "./CompetiiveResearchImgSectin";
import CompetitiveSEOInsights from "./CompetitiveSEOInsights";
import AllInOneToolSection from "./AllInOneToolSection";

const CompetitiveResearchPage = ({
  setCurrentPage,
  setSearchData,
  userDomainHistory,
  setUserDomainHistory,
  setShowUserDomainHistoryPage,
}) => {
  const navigate = useNavigate();
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => setExitLimit(false);
  const new_domain = localStorage.getItem("new_domain");
  const [urlValue, setUrlValue] = useState(new_domain ? new_domain : "");
  const [urlError, setUrlError] = useState("");
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [countryError, setCountryError] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const inputRef = useRef();
  const [selectDomain, setSelectDomain] = useState({
    value: "domain",
    label: "*.domain.com/*",
    sub_title: "With Subdomains",
  });

  const [domainSearchLoading, setDomainSearchLoading] = useState(false);
  const getUserHistoryDomain = async () => {
    setDomainSearchLoading(true);

    try {
      const res = await getCompetitiveUserHistory();
      const { data, status } = res;

      if (status === 200) {
        setUserDomainHistory(data?.data ?? []);
      }
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setDomainSearchLoading(false);
    }
  };
  const handlesubmit = async () => {
    if (!isValidHttpUrl(urlValue)) {
      setUrlError("Please enter a valid URL");
      return;
    }
    setSearchLoading(true);

    const payload = {
      address: urlValue,
      language_name: "English",
      location_name: selectedCountry?.name,
      location_code: selectedCountry?.id,
    };
    try {
      const { data, status, error } = await organicPaidCompetitiveData(payload);
      if (status === 200) {
        navigateApiCall(navigate, { checkuser: 1 });
        setSearchData({
          url: urlValue,
          domain: selectDomain,
          country: selectedCountry,
          competitiveData: data?.data,
        });
        localStorage.setItem("domain_url", urlValue);
        localStorage.setItem("location_data", selectedCountry?.id);
        localStorage.setItem("comp_res_id", data?.data?.competitive_research_id ?? '');
        setCurrentPage("dashboard");
      }
      setSearchLoading(false);
    } catch (error) {
      setSearchLoading(false);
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
  const handleAnalyseAgain = async (urlDomain, locationName, locationCode) => {
    if (!isValidHttpUrl(urlDomain)) {
      setUrlError("Please enter a valid URL");
      return;
    }
    setSearchLoading(true);

    const payload = {
      address: urlDomain,
      language_name: "English",
      location_name: locationName,
      location_code: locationCode,
    };
    try {
      const { data, status, error } = await organicPaidCompetitiveData(payload);
      if (status === 200) {
        navigateApiCall(navigate, { checkuser: 1 });
        const countryCode = country?.find(
          (country) => country?.id == locationCode
        );
        setSearchData({
          url: urlDomain,
          domain: selectDomain,
          country: {
            id: locationCode,
            name: locationName,
            ...(countryCode?.country_code
              ? {
                country_code: countryCode?.country_code,
              }
              : {}),
          },
          competitiveData: data?.data,
        });
        localStorage.setItem("domain_url", urlDomain);
        localStorage.setItem("location_data", locationCode);
        localStorage.setItem("comp_res_id", data?.data?.competitive_research_id ?? '');
        setCurrentPage("dashboard");
      }
      setSearchLoading(false);
    } catch (error) {
      setSearchLoading(false);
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

  const getUrlEndIndex = (value, pattern) => {
    const patternArray = pattern.split("");
    let builtPattern = "";
    let indexD = 0;
    for (let i = 0; i < patternArray.length; i++) {
      builtPattern += patternArray[i];

      if (value.startsWith(builtPattern)) {
        indexD = i;
        continue;
      } else {
        // return false;
      }
    }

    return indexD;
  };
  const handleUrlChange = (e) => {
    let value = e.target.value?.trimStart();

    if (!value) {
      setUrlValue("");
      return;
    }
    let indx = getUrlEndIndex(value, "https://");
    if (indx) {
      value = value.slice(indx + 1);
    }
    if (!value.startsWith("https://") && !value.startsWith("http://")) {
      value = "https://" + value;
    }
    setUrlValue(value);
  };

  const handleUrlKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = urlValue;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setUrlValue("");
      } else if (selectionStart !== selectionEnd) {
        const updatedValue =
          currentValue.slice(0, selectionStart) +
          currentValue.slice(selectionEnd);
        setUrlValue(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue =
          currentValue.slice(0, selectionStart - 1) +
          currentValue.slice(selectionEnd);
        setUrlValue(updatedValue);
      }
    }
  };

  const domainOptions = [
    {
      value: "domain",
      label: "*.domain.com/*",
      sub_title: "With Subdomains",
    },
    { value: "url", label: "URL", sub_title: "Exact URL" },
    {
      value: "main_domain",
      label: "domain.com/*",
      sub_title: "Without Subdomains",
    },
  ];

  const countryDropDown = () => {
    return (
      <div>
        <div className="country-dropdown " style={{ minWidth: "180px" }}>
          <SearchSelect
            options={country || []}
            getOptionLabel={(opt) => opt?.name}
            getOptionValue={(opt) => opt?.name}
            onChange={(obj) => {
              setSelectedCountry(obj);
            }}
            formatOptionLabel={(country) => (
              <div className="project-item">
                <ReactCountryFlag
                  countryCode={country?.country_code}
                  svg
                  title={country?.country_code}
                  style={{
                    width: "18px",
                    height: "18px",
                  }}
                />
                <span>{country?.name}</span>
              </div>
            )}
            placeholder="Select Country..."
            value={selectedCountry ?? ""}
            defaultValue={(selectedCountry) => (
              <div className="project-item">
                <ReactCountryFlag
                  countryCode={selectedCountry?.country_code}
                  svg
                  title={selectedCountry?.country_code}
                  style={{
                    width: "18px",
                    height: "18px",
                  }}
                />
                <span>{selectedCountry?.name}</span>
              </div>
            )}
          />
        </div>
        {countryError && <small className="text-danger">{countryError}</small>}
      </div>
    );
  };

  useEffect(() => {
    getAllCountries();
    getUserHistoryDomain();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList();
      if (status === 200) {
        const countries = data?.data?.countries?.map((country) => ({
          ...country,
          location_code: country.id || country.id, // fallback if needed
        }));
        setCountry(data?.data?.countries);
        if (ipLocationInfo) {
          const selectCountry = data?.data?.countries?.find(el => el?.country_code === ipLocationInfo?.country_code);
          setSelectedCountry(selectCountry);
        }
      }
    } catch (error) {
    }
  };
  return (
    <>
      <div className={`competitive-research-container`}>
        {/* //heading and description  */}
        <div className="title-content">
          <h1>Competitive Research</h1>
          <div className="fs-5">
            Reveal Your Competitors' Top-Performing SEO and PPC Strategies
          </div>
        </div>

        {/* filters  */}
        <div className="competitive-research-filter-outer-container">
          <form className="competitive-research-filter-form">
            {/* <div className="button-groups mb-3"> */}
            <div className="domain-input">
              <div
                className="domain-search-wrapper"
                onBlur={() => setInputFocused(false)}
              >
                <input
                  ref={inputRef}
                  className="form-control domain-name-input"
                  value={urlValue ?? ""}
                  onChange={handleUrlChange}
                  onFocus={() => setInputFocused(true)}
                  type="search"
                  placeholder="Enter the address of your competitor"
                  name="random-url-input"
                  autoComplete="off"
                />

                {inputFocused ? (
                  domainSearchLoading ? (
                    <div className="search-dropdown">
                      <ul className="list-group">
                        <li className="list-group-item">
                          <span>Domain data is loading</span>
                        </li>
                      </ul>
                    </div>
                  ) : userDomainHistory?.length > 0 ? (
                    <div className="search-dropdown">
                      <ul className="list-group">
                        {userDomainHistory?.map((item, index) => (
                          <li key={index} className="list-group-item">
                            <span
                              className="cursor-pointer"
                              style={{ cursor: "pointer" }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                handleUrlChange({
                                  target: {
                                    value: item.address,
                                  },
                                });
                                if (inputRef.current) {
                                  inputRef.current.blur();
                                }
                                setInputFocused(false);
                                const selectCountry = country?.find((country) => country?.id == item?.location_code);
                                setSelectedCountry(selectCountry);
                                handleAnalyseAgain(item?.address.startsWith("http://") || item?.address.startsWith("https://") ? item?.address : `https://${item?.address}`, item?.location_name, item?.location_code);
                              }}
                            >
                              {item.address} ({item?.location_name})
                            </span>
                            <button
                              className="view-all-btn"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setCurrentPage("dashboard");
                                setShowUserDomainHistoryPage(true);
                              }}
                            >
                              View All
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="search-dropdown">
                      <ul className="list-group">
                        <li className="list-group-item">
                          <span>Your search history will appear here</span>
                        </li>
                      </ul>
                    </div>
                  )
                ) : (
                  ""
                )}
              </div>

              {urlError && (
                <small className="text-danger  ml-3">{urlError}</small>
              )}
            </div>
            {countryDropDown()}
            {/* <div className="country-dropdown-CR">
              </div> */}
            <div className="competitive-research-btn-action">
              <button
                className="btn btn-primary btn-sm analyze-button"
                type="button"
                style={{ height: "38.5px" }}
                onClick={handlesubmit}
                disabled={searchLoading || !urlValue || !selectedCountry}
              >
                {searchLoading ? (
                  <Spinner className="me-1" size="sm" />
                ) : (
                  <i className="ri-search-line text-base me-1"></i>
                )}
                Analyze
              </button>
              {userInfo?.parent_id ? (
                <ConnectAdminModal
                  show={exitLimit}
                  onHide={handleConnectClose}
                />
              ) : exitLimit ? (
                <LimitCard onClose={setExitLimit} />
              ) : (
                ""
              )}
            </div>
          </form>
        </div>
        {/* new design */}
        <CompetiiveResearchImgSectin />
        <CompetitiveSEOInsights />
        <AllInOneToolSection />
        {/* old design */}
        {/* <div className="competitive-research-details-container">
          <div className="details-container">
            <p className="details-heading">
              Analyze Your Competitors' Website in Depth with DM Cockpit
            </p>
            <StrategiesSlider />
          </div>

          // organic research section
          <OrganicCompetitor />

          // paid competitor research
          <PaidCompetitorResearch />
        </div> */}
      </div>
    </>
  );
};

export default CompetitiveResearchPage;
