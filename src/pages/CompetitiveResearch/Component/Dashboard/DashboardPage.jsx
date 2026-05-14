import { useEffect, useRef, useState } from "react";
import rocketIcon from "../../../../assets/images/competitive-research/icons/Dashboard/rocketIcon.svg";
import calenderIcon from "../../../../assets/images/competitive-research/icons/DetailPage/calender-icon-cr.svg";
import { getAllCountryList } from "../../../../services/common";
import ReactCountryFlag from "react-country-flag";
import moment from "moment";
import SearchSelect from "../../../../components/select";
import CRDetailPage from "../DetailPage/CRDetailPage";
import {
  getFormattedOneMonthBackDate,
  modifyExportCrBacklinksDashboard,
  modifyExportCrCompetitorsDashboard,
  modifyExportCrKeywordsDashboard,
  modifyExportCrPagesDashboard,
  modifyExportCrSubDomainsDashboard,
} from "../utils/common";
import {
  getCompetitiveUserHistory,
  getCompetitiveReport,
  organicPaidCompetitiveData,
  postOrganicPaidOtherCompetitiveData,
  postCompetitiverReportData,
} from "../../../../services/competitive-research";
import { toast } from "react-toastify";
import { MdOutlineArrowOutward } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import {
  isArrayValid,
  isValidHttpUrl,
  navigateApiCall,
} from "../../../../helper";
import { Spinner } from "react-bootstrap";
import TableShimmer from "../Common/TableShimmer";
import { errorToast } from "../../../../helper";
import CrPricingSection from "./OverviewTab/CrPricingSection";
import { useSelector } from "react-redux";
import DomainHistoryTable from "../DetailPage/DetailComponents/DetailsTables/DomainHistoryTable";
import { IoInformationCircleOutline } from "react-icons/io5";
import TooltipCR from "../Common/TooltipCR";
import { allCountriesList } from "../utils/constants";
import { url } from "../../../../global";
import { FaDownload } from "react-icons/fa6";
import CRPdfDownload from "../Common/CRPdfDownload";
const DashboardPage = ({
  currentPage,
  setCurrentPage,
  searchData,
  setSearchData,
  userDomainHistory,
  setUserDomainHistory,
  showUserDomainHistoryPage,
  setShowUserDomainHistoryPage,
}) => {
  const navigate = useNavigate();
  const [researchTab, setResearchTab] = useState("organic");
  const [showDetailsPage, setShowDetailsPage] = useState(false);
  const [otherData, setOtherData] = useState(null);
  const [otherDataLoading, setOtherDataLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPricingSection, setShowPricingSection] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [backlinkData, setBacklinkData] = useState(null);
  const [backlinkDataLoading, setBacklinkDataLoading] = useState(false);
  const inputRef = useRef();

  const [selectDomain, setSelectDomain] = useState({
    value: "domain",
    label: "*.domain.com/*",
    sub_title: "With Subdomains",
  });
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState({
    id: 2356,
    name: "India",
    country_code: "IN",
  });
  const [countryError, setCountryError] = useState("");
  const [urlValue, setUrlValue] = useState("");
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [exitLimit, setExitLimit] = useState(false);
  const handleConnectClose = () => setExitLimit(false);
  const new_domain = localStorage.getItem("new_domain");
  const [searchLoading, setSearchLoading] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [launchBtnDataFetched, setLaunchBtnDataFetched] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({
    value: "USD",
    label: "($) USD",
    //   sub_title: "With Subdomains",
  });

  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [dateList, setDateList] = useState({
    start: moment(new Date(defultDate)).format("YYYY-MM-DD"),
    end: moment(new Date(end)).format("YYYY-MM-DD"),
  });
  const [domainSearchLoading, setDomainSearchLoading] = useState(false);

  const getUserHistoryDomain = async () => {
    setDomainSearchLoading(true);

    try {
      const res = await getCompetitiveUserHistory();
      const { data, status } = res;

      if (status === 200) {
        setUserDomainHistory(data?.data ?? []);
      } else {
        // toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      // errorToast(error);
    } finally {
      setDomainSearchLoading(false);
    }
  };
  const getOtherData = async () => {
    setOtherDataLoading(true);

    const payload = {
      comp_res_id: searchData?.competitiveData?.competitive_research_id
        ? searchData?.competitiveData?.competitive_research_id
        : searchData?.competitiveData?.comp_res_id,
      address: searchData?.url,
      language_name: "English",
      location_name: searchData?.country?.name,
      location_code: searchData?.country?.id,
    };

    try {
      const { data, status } = await postOrganicPaidOtherCompetitiveData(
        payload
      );
      if (status === 200) {
        setSearchData({
          ...searchData,
          competitiveData: { ...searchData?.competitiveData, ...data?.data },
        });
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      errorToast(error);
    } finally {
      setOtherDataLoading(false);
    }
  };
  useEffect(() => {
    if (!userDomainHistory || launchBtnDataFetched) {
      getUserHistoryDomain();
    }

    return () => { };
  }, [showUserDomainHistoryPage, launchBtnDataFetched]);
  useEffect(() => {
    getUserHistoryDomain();

    return () => { };
  }, []);

  useEffect(() => {
    if (urlValue === new_domain) {
      handlesubmit(urlValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [new_domain]);

  const handlesubmit = async (urlDomain) => {
    setShowUserDomainHistoryPage(false);
    if (!isValidHttpUrl(urlValue ?? urlDomain)) {
      setUrlError("Please enter a valid URL");
      return;
    }
    setSearchLoading(true);
    const payload = {
      address: urlValue ?? urlDomain,
      language_name: "English",
      location_name: selectedCountry?.name,
      location_code: selectedCountry?.id,
    };
    try {
      const { data, status } = await organicPaidCompetitiveData(payload);
      if (status === 200) {
        navigateApiCall(navigate, { checkplanservices: 1, checkuser: 1 });
        if (data?.data?.is_limit_over === true) {
          setShowPricingSection(true);
          setExitLimit(true);
        } else {
          setExitLimit(false);
          setShowPricingSection(false);
        }
        setSearchData({
          url: urlValue,
          domain: selectDomain,
          country: selectedCountry,
          competitiveData: data?.data,
        });
        localStorage.setItem("domain_url", urlValue);
        localStorage.setItem("location_data", selectedCountry?.id);
        localStorage.setItem("comp_res_id", data?.data?.competitive_research_id ?? '');
        setLaunchBtnDataFetched(true);
      }
      setSearchLoading(false);
    } catch (error) {
      setSearchLoading(false);
      if (error?.response?.data?.hasLimitOver === true) {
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

  const handleResearchAgainsubmit = async (
    urlDomain,
    locationName,
    locationCode
  ) => {
    setUrlValue(urlDomain);
    // setSelectedCountry(locationName);
    setSelectDomain(locationCode);
    setShowUserDomainHistoryPage(false);
    if (!isValidHttpUrl(urlDomain ?? urlValue)) {
      setUrlError("Please enter a valid URL");
      return;
    }
    setSearchLoading(true);
    const payload = {
      address: urlDomain,
      language_name: "English",
      location_name: locationName ?? selectedCountry?.name,
      location_code: locationCode ?? selectedCountry?.id,
    };
    try {
      const { data, status } = await organicPaidCompetitiveData(payload);
      if (status === 200) {
        if (data?.data?.is_limit_over === true) {
          setShowPricingSection(true);
          setExitLimit(true);
        } else {
          setExitLimit(false);
          setShowPricingSection(false);
        }

        const countryCode = allCountriesList?.find(
          (country) => country?.id == (locationCode ?? selectedCountry?.id)
        );
        setSearchData({
          url: urlDomain,
          domain: selectDomain,
          country: {
            id: locationCode ?? selectedCountry?.id,
            name: locationName ?? selectedCountry?.name,
            ...(countryCode?.country_code
              ? {
                country_code: countryCode?.country_code,
              }
              : {}),
          },
          competitiveData: data?.data,
        });
        localStorage.setItem("domain_url", urlDomain);
        localStorage.setItem("location_data", locationCode ?? selectedCountry?.id);
        localStorage.setItem("comp_res_id", data?.data?.competitive_research_id ?? '');
        localStorage.removeItem("new_domain");
        setLaunchBtnDataFetched(true);
      }
      setSearchLoading(false);
    } catch (error) {
      setSearchLoading(false);
      if (error?.response?.data?.hasLimitOver === true) {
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

  useEffect(() => {
    if (searchData?.competitiveData) {
      if (
        !searchData?.competitiveData?.is_database &&
        !searchData?.competitiveData?.is_limit_over
      ) {
        getOtherData();
      }
    }

    return () => { };
  }, []);
  useEffect(() => {
    if (launchBtnDataFetched) {
      setLaunchBtnDataFetched(false);
      if (searchData?.competitiveData) {
        if (
          !searchData?.competitiveData?.is_database &&
          !searchData?.competitiveData?.is_limit_over
        ) {
          getOtherData();
        }
      }
    }

    return () => { };
  }, [launchBtnDataFetched]);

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
  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList();
      if (status === 200) {
        setCountry(data?.data?.countries);
      }
    } catch (error) {
      //
    }
  };
  useEffect(() => {
    getAllCountries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (searchData?.url) {
      setUrlValue(searchData?.url);
    }
    if (searchData?.country) {
      setSelectedCountry(searchData?.country);
    }
    if (searchData?.domain) {
      setSelectDomain(searchData?.domain);
    }
    if (searchData?.competitiveData?.is_limit_over) {
      setShowPricingSection(true);
    } else {
      setShowPricingSection(false);
    }

    return () => { };
  }, [searchData]);

  const newCountryDropDown = () => {
    return (
      <div>
        <div className="country-dropdown-CR">
          <SearchSelect
            options={country || []}
            getOptionLabel={(opt) => opt?.name}
            getOptionValue={(opt) => opt?.name}
            onChange={(obj) => {
              setSelectedCountry(obj);
              localStorage.setItem("location_data", obj);
            }}
            menuPortalTarget={document.body}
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
                {/* <span>{selectedCountry?.name}</span> */}
              </div>
            )}
          // components={{
          //   SingleValue: ({ data }) => (
          //     <ReactCountryFlag
          //       countryCode={data?.country_code}
          //       svg
          //       title={data?.country_code}
          //       style={{ width: "25px", height: "25px" }}
          //     />
          //   ),
          // }}
          />
        </div>
        {countryError && <small className="text-danger">{countryError}</small>}
      </div>
    );
  };

  const [competitorTotalLimit, setCompetitorTotalLimit] = useState(null);

  useEffect(() => {
    const userSubDetails = userInfo?.user_sub_details;
    if (Array.isArray(userSubDetails)) {
      isArrayValid(userSubDetails)?.some((item) => {
        if (item?.subscription_json) {
          const subscription = JSON.parse(item?.subscription_json);
          const list = subscription?.subscription_feature;
          if (list && list?.length > 0 && Array.isArray(list)) {
            for (const feature of list) {
              for (const item2 of feature?.feature_items) {
                if (item2?.default_label === "competitor_analysis") {
                  return setCompetitorTotalLimit(item2?.value);
                }
              }
            }
          }
        }
        return false;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo]);

  const count = userInfo?.comp_analysis_count ?? 0;
  const cappedCount = Math.min(count, 100);
  const competitorValue =
    competitorTotalLimit > 0 ? (cappedCount * 100) / competitorTotalLimit : 0;
  const getCrExcelTableData = () => {
    const getDataFromActiveTab = {
      keywords: modifyExportCrKeywordsDashboard,
      backlink: modifyExportCrBacklinksDashboard,
      competitors: modifyExportCrCompetitorsDashboard,
      pages: modifyExportCrPagesDashboard,
      subdomains: modifyExportCrSubDomainsDashboard,
    };
    return getDataFromActiveTab[activeTab];
  };
  const getCrExportTableData = () => {
    const getDataFromActiveTab = {
      keywords: searchData?.competitiveData?.organic_keywords_data ?? [],
      backlink: backlinkData?.backlinks ?? [],
      competitors:
        searchData?.competitiveData?.competitors_domain_chart_data ?? [],
      pages: searchData?.competitiveData?.page_summary_data ?? [],
      subdomains: searchData?.competitiveData?.subdomains_data ?? [],
    };
    return getDataFromActiveTab[activeTab] ?? [];
  };
  return (
    <div className="CR-dashboard-container" id="urlId">
      <div className="new-tab-design-container">
        <div className="search-bar-section">
          <div className="breadcrumb">
            <div
              className="cursor-pointer"
              onClick={() => {
                setCurrentPage("mainPage");
                setShowUserDomainHistoryPage(false);
                setSelectedCountry({
                  id: 2356,
                  name: "India",
                  country_code: "IN",
                });
                setUrlValue("");
                setSearchData({
                  url: "",
                  domain: selectDomain,
                  country: {
                    id: 2356,
                    name: "India",
                    country_code: "IN",
                  },
                  competitiveData: null,
                });
              }}
            >
              Competitive Research
            </div>{" "}
            {urlValue || searchData?.url ? (
              <i className="ri-arrow-right-s-line text-xl text-black"></i>
            ) : (
              ""
            )}
            <div className="flex gap-1">
              <Link
                to={urlValue ?? searchData?.url}
                className="link"
                target="_blank"
              >
                {urlValue ?? searchData?.url}{" "}
                {urlValue || searchData?.url ? <MdOutlineArrowOutward /> : ""}
              </Link>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {/* <div
              className="research-limit-block cursor-pointer"
              onClick={() => {
                setShowUserDomainHistoryPage(true);
              }}
            >
              View domain history
            </div> */}

            <TooltipCR
              values={
                "Competitive research can be generated based on the limits of your current subscription plan. However, if you're lucky and the domain already exists in our database, you'll receive the report for free!"
              }
              triggerElement={
                <div className="research-limit-block">
                  <i className="ri-speed-up-fill"></i>Competitive limits{" "}
                  {userInfo?.comp_analysis_count ?? 0}/
                  {competitorTotalLimit ? competitorTotalLimit : 0}
                  <div
                    className="limit-line-progress"
                    style={{ width: `${Math.round(competitorValue)}%` }}
                  ></div>
                </div>
              }
            // icons={<i className="ri-information-line text-2xl "></i>}
            />
          </div>
          <div className="input-group-container">
            {/* left: Input Group */}
            <div className="input-group-top ">
              <div
                className="domain-search-wrapper"
                onBlur={() => setInputFocused(false)}
              >
                <div className="input-container">
                  <input
                    ref={inputRef}
                    className="form-control"
                    value={urlValue ?? ""}
                    onChange={handleUrlChange}
                    onKeyDown={handleUrlKeyDown}
                    onFocus={() => setInputFocused(true)}
                    type="text"
                    placeholder="Enter the address of your competitor"
                    name="url"
                    autoComplete="off"
                  />
                  {urlValue && (
                    <button
                      onClick={() => setUrlValue("")}
                      className="clear-btn"
                    >
                      <RxCross2 />
                    </button>
                  )}
                </div>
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
                                // handleUrlChange({
                                //   target: {
                                //     value: item.address,
                                //   },
                                // });
                                // if (inputRef.current) {
                                //   inputRef.current.blur();
                                // }
                                // setInputFocused(false);
                                // const countryCode = country?.find(
                                //   (country) =>
                                //     country?.id == item?.location_code
                                // );

                                // setSelectedCountry({
                                //   id: item?.location_code,
                                //   name: item?.location_name,
                                //   ...(countryCode?.country_code
                                //     ? {
                                //       country_code: countryCode?.country_code,
                                //     }
                                //     : {}),
                                // });
                                setInputFocused(false);
                                handleResearchAgainsubmit(
                                  item?.address.startsWith("http://") ||
                                    item?.address.startsWith("https://")
                                    ? item?.address
                                    : `https://${item?.address}`,
                                  item?.location_name,
                                  item?.location_code
                                );
                              }}
                            >
                              {item.address} ({item?.location_name})
                            </span>
                            <button
                              className="view-all-btn"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                setInputFocused(false);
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
              {newCountryDropDown()}
              <div className="competitive-research-btn-action">
                <button
                  className="btn btn-primary gap-2"
                  type="button"
                  onClick={handlesubmit}
                  disabled={searchLoading || !urlValue}
                >
                  {searchLoading ? (
                    <Spinner className="me-1" size="sm" />
                  ) : (
                    <i className="ri-search-line text-base me-1"></i>
                  )}
                  <span>Launch</span>
                  <img src={rocketIcon} alt="" />
                </button>
              </div>
            </div>

            {/* Right: Static Info */}
            {!showUserDomainHistoryPage && (
              <div className="right-info">
                <CRPdfDownload
                  searchLoading={searchLoading}
                  activeTab={activeTab}
                  searchData={searchData}
                  csvdata={getCrExportTableData()}
                  exportFunction={getCrExcelTableData()}
                  page_name={`${activeTab + "_table_data"} `}
                  backlinkDataLoading={backlinkDataLoading}
                  showPricingSection={showPricingSection}
                />
                <div className="info-badge">
                  <ReactCountryFlag
                    countryCode={selectedCountry?.country_code}
                    svg
                    title={selectedCountry?.country_code}
                    style={{
                      width: "25px",
                      height: "25px",
                    }}
                  />
                </div>
                <div className="info-badge">{selectedCurrency?.label}</div>
                <div className="info-badge">
                  {/* <MdDateRange />  */}
                  <img
                    src={calenderIcon}
                    alt="calenderIcon"
                    className="chart-icon"
                    style={{ width: "20px", height: "20px" }}
                  />
                  <span>
                    {searchData?.competitiveData?.updated_at
                      ? new Date(
                        searchData?.competitiveData?.updated_at || new Date()
                      ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "2-digit",
                      })
                      : ""}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showUserDomainHistoryPage ? (
        <div className="w-full">
          <DomainHistoryTable
            tableData={userDomainHistory ?? []}
            onClickResearchAgain={(urlDomain, locationName, locationCode) => {
              handleResearchAgainsubmit(urlDomain, locationName, locationCode);
            }}
          />
        </div>
      ) : searchLoading ? (
        <>
          <div style={{ padding: "1rem" }}>
            {/* Top Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            >
              {Array(4)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="shimmer-wrapper"
                    style={{
                      height: "80px",
                    }}
                  >
                    <div className="shimmer" />
                  </div>
                ))}
            </div>

            {/* Line Chart Area */}
            <div
              className="shimmer-wrapper"
              style={{ height: "280px", width: "100%" }}
            >
              <div className="shimmer" />
            </div>
          </div>
          <TableShimmer />
        </>
      ) : showPricingSection ? (
        <CrPricingSection
          show={showPricingSection}
          onClose={() => setShowPricingSection(false)}
          researchTab={researchTab}
          countryOptions={country}
          searchData={searchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
        />
      ) : (
        <CRDetailPage
          researchTab={researchTab}
          countryOptions={country}
          searchData={searchData}
          setSearchData={setSearchData}
          otherData={otherData}
          otherDataLoading={otherDataLoading}
          setUrlValue={setUrlValue}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          backlinkData={backlinkData}
          setBacklinkData={setBacklinkData}
          backlinkDataLoading={backlinkDataLoading}
          setBacklinkDataLoading={setBacklinkDataLoading}
        />
      )}
    </div>
  );
};

export default DashboardPage;
