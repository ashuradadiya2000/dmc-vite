import { useEffect, useState } from 'react';
import { SAVE_DATE_INFO, SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';
import { getAvailableDate } from '../../../services/keyword-ranking';
import { useLocation, useParams } from 'react-router-dom';
import SearchSelect from '../../../components/select';
import DateRangePicker from '../../../components/datepicker';
import { useQuery } from 'react-query';
import { errorToast, SearchEngineList } from '../../../helper';

const LocationDatePicker = ({ countryList, onChangeCountry, onChangeDates, summaryDate, setAvailableDateList = () => { }, reacheckDate, selectedProject, aiChatbot }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const search = new URLSearchParams(location.search);
  const [availableDate, setAvailableDate] = useState([]);
  const { start, end, selected, custom } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);

  const onChange = (item) => {
    if (item) {
      const { country_id, location_id, search_engine } = item;
      if (!aiChatbot) {
        onChangeCountry(country_id, location_id, search_engine, start, end)
      }
    }
    dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: item } });
  }

  const onChangeDate = (start, end, custom) => {
    if (custom) {
      if (!aiChatbot) {
        onChangeDates(start, end, custom)
      }
      dispatch({ type: SAVE_DATE_INFO, payload: { custom: true, customlist: start, selected: true } });
    } else {
      if (!aiChatbot) {
        onChangeDates(start, end)
      }
      dispatch({ type: SAVE_DATE_INFO, payload: { start, end, selected: true } });
    }
  }

  const keywordAvailableDate = async (country_id, location_id, search_engine) => {
    try {
      if (country_id && location_id && search_engine) {
        const formdata = new FormData();
        formdata.append('country_id', country_id);
        formdata.append('location_id', location_id);
        formdata.append('search_engine', search_engine);
        const { data, status } = await getAvailableDate(selectedProject?.id ? selectedProject?.id : atob(id), formdata);
        if (status === 200) {
          setAvailableDate(data?.data);
          if (reacheckDate) {
            setAvailableDateList(data?.data);
          }
          if (selected && !custom && !aiChatbot) {
            onChangeCountry(country_id, location_id, search_engine, start, end)
          }
          if (!selected) {
            const dates = data?.data?.slice(-2) ?? [];
            if (Array.isArray(dates) && dates?.length == 1) {
              dispatch({ type: SAVE_DATE_INFO, payload: { start: dates[0], end: dates[0] } });
              if (!aiChatbot) {
                onChangeCountry(country_id, location_id, search_engine, dates[0], dates[0])
              }
            }
            if (Array.isArray(dates) && dates?.length == 2) {
              dispatch({ type: SAVE_DATE_INFO, payload: { start: dates[0], end: dates[1] } });
              if (!aiChatbot) {
                onChangeCountry(country_id, location_id, search_engine, dates[0], dates[1])
              }
            }
          }
          if (data?.data?.length == 0) {
            const today = new Date();
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            if (!aiChatbot) {
              onChangeCountry(country_id, location_id, search_engine, yesterday, new Date())
            }
          }
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useQuery(["keywordAvailableDate", selectedLocation], () => {
    const { country_id, location_id, search_engine } = selectedLocation;
    return keywordAvailableDate(country_id, location_id, search_engine)
  }, {
    refetchOnWindowFocus: false,
    // enabled:false
  })

  useEffect(() => {
    if (search.get('checkavailabledate') === '1' && selectedLocation) {
      setTimeout(() => {
        const { country_id, location_id, search_engine } = selectedLocation;
        keywordAvailableDate(country_id, location_id, search_engine);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, selectedLocation]);

  return (
    <>
      <div className='location-dropdown'>
        <SearchSelect
          className="border-round"
          options={countryList || []}
          getOptionLabel={(opt) => opt?.uniqueId}
          getOptionValue={(opt) => opt?.uniqueId}
          onChange={(item) => {
            onChange(item)
          }}
          formatOptionLabel={(option) => <SearchEngineList data={option} />}
          value={selectedLocation ?? ''}
          placeholder="Select Country"
        />
      </div>
      <DateRangePicker
        availableDate={availableDate}
        summaryDate={summaryDate}
        callback={(start, end, custom) => {
          onChangeDate(start, end, custom);
        }}
      />
    </>
  )
}

export default LocationDatePicker
