import { useEffect, useState } from "react";
import SearchSelect from "../../../../../components/select";

import ReactCountryFlag from "react-country-flag";
import searchWithBar from "../../../../../assets/images/competitive-research/icons/DetailPage/search-with-bars.svg";
import TrafficDistributionChart from "./DetailsCharts/TrafficDistributionTabCharts/TrafficDistributionChart";
import { postOrganicMapData } from "../../../../../services/competitive-research";
import { toast } from "react-toastify";
import { Spinner } from "react-bootstrap";
import { errorToast } from "../../../../../helper";
const CountrySelection = ({
  countryOptions,
  getMapData = () => {},
  mapDataLoading,
  setMapData,
}) => {
  const [countryDropDownList, setCountryDropDownList] =
    useState(countryOptions);
  const [selectedCountries, setSelectedCountries] = useState(
    Array(5).fill(null)
  );
  useEffect(() => {
    setCountryDropDownList(countryOptions);
    return () => {};
  }, [countryOptions]);

  const handleChange = (index, selectedCountry) => {
    const updatedCountries = [...selectedCountries];
    updatedCountries[index] = selectedCountry;
    setSelectedCountries(updatedCountries);

    // Safely get names of selected countries, ignoring nulls
    const selectedNames = updatedCountries
      .filter((item) => item !== null)
      .map((item) => item.name);

    // Remove selected countries from the dropdown list
    const updatedList = countryOptions.filter(
      (option) => !selectedNames.includes(option.name)
    );

    setCountryDropDownList(updatedList);
  };

  const checkIfAllPresent = selectedCountries.some((item, index) => item);

  return (
    <div className="country-selection-container">
      <h4 className="cr-keywords-title mt-2">
        Select up to 5 countries to compare
      </h4>
      <div className="country-dropdowns">
        {selectedCountries?.map((selectedCountry, index) => (
          <SearchSelect
            key={index}
            options={countryDropDownList || []}
            getOptionLabel={(opt) => opt?.name}
            getOptionValue={(opt) => opt?.name}
            onChange={(obj) => handleChange(index, obj)}
            menuPortalTarget={document.body}
            formatOptionLabel={(country) => (
              <div className="project-item">
                <ReactCountryFlag
                  countryCode={country?.country_code}
                  svg
                  title={country?.country_code}
                  style={{ width: "25px", height: "25px" }}
                />
                <span>{country?.name}</span>
              </div>
            )}
            value={selectedCountry ?? ""}
            placeholder={
              <div className="project-item">
                <div className="dummy-flag-placeholder"></div>
                <span>Country {index + 1}</span>
              </div>
            }
          />
        ))}
      </div>
      <div className="cr-filter-buttons">
        <button
          className="cr-clear-button no-wrap"
          onClick={() => {
            setSelectedCountries(Array(5).fill(null));
            setMapData(null)
          }}
        >
          Clear
        </button>
        <button
          className="cr-apply-button no-wrap"
          onClick={() =>
            getMapData(
              selectedCountries
                ?.filter((item, index) => item)
                .map((item) => ({ id: item?.id, name: item?.name }))
            )
          }
          disabled={checkIfAllPresent && !mapDataLoading ? false : true}
        >
          {mapDataLoading ? (
            <Spinner className="ms-2" size="sm" />
          ) : (
            <img src={searchWithBar} className="w-5" alt=""/>
          )}
          Show Results
        </button>
      </div>
    </div>
  );
};

const CrTrafficDistribution = ({ countryOptions, searchData }) => {
  const [mapDataLoading, setMapDataLoading] = useState(false);
  const [mapData, setMapData] = useState(null);
  const getMapData = async (selectedCountries) => {
    setMapDataLoading(true);

    const payload = {
      comp_res_id: searchData?.competitiveData?.competitive_research_id,
      address: searchData?.url,
      countries: selectedCountries ?? [],
      language_name: "English",
    };
    try {
      const { data, status } = await postOrganicMapData(payload);
      if (status === 200) {
        setMapData(data?.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error("API error:", error);
      errorToast(error);
    } finally {
      setMapDataLoading(false);
    }
  };
  return (
    <div className="cr-traffic-distribution">
      <CountrySelection
        countryOptions={countryOptions}
        getMapData={getMapData}
        mapDataLoading={mapDataLoading}
        setMapData={setMapData}
      />
      <TrafficDistributionChart
        searchData={searchData}
        mapData={mapData}
        countryOptions={countryOptions}
      />
    </div>
  );
};

export default CrTrafficDistribution;
