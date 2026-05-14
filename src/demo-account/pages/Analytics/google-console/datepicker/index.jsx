import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../../helper/useMediaQuery";

const GoogleSearchDatePicker = ({ callback, gsearchConsole }) => {
  const isMobile = useMediaQuery(768);
  const todays = new Date();
  todays.setDate(todays.getDate() - 3);
  const [customDate, setCustomDate] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(3, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dates, setDates] = useState([new Date(addPastDate), todays]);
  const [dateStatus, setDateStatus] = useState({ value: 'LAST_7_DAYS', label: "Last 7 days" });
  const [selectCustomDate, setSelectCustomDate] = useState(false);

  const presetList = [
    { value: 'ALL_TIME', label: "All time" },
    { value: 'LAST_7_DAYS', label: "Last 7 days" },
    { value: 'LAST_28_DAYS', label: "Last 28 days" },
    { value: 'LAST_3_MONTH', label: "Last 3 months" },
    { value: 'LAST_6_MONTH', label: "Last 6 months" },
    { value: 'LAST_12_MONTH', label: "Last 12 months" },
    { value: 'LAST_16_MONTH', label: "Last 16 months" },
  ]

  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setSelectCustomDate(e.target.checked);
    setDates([]);
    setDateStatus([]);
    setSelectedBtn(null);
  }
  const [selectedBtn, setSelectedBtn] = useState(1);

  const PresetsPlugin = () => {
    return (
      <div className="calendar_control">
        {presetList?.map((ele, i) => {
          return (
            <button
              className={`presetlist-btn ${selectedBtn === i ? "active" : ""}`}
              key={i}
              onClick={(event) => {
                onSelectPreset(event, ele);
                setSelectedBtn(i);
                setSelectCustomDate(false);
              }}
            >
              {ele?.label}
            </button>
          );
        })}
        <div className="compare-date mt-2">
          <div className="form-switch custom-switch">
            <input className="form-check-input"
              type="checkbox"
              role="switch"
              checked={selectCustomDate ? true : false}
              id="check"
              onChange={handleApplySwitch}
            />
            <label className="form-check-label ps-2" htmlFor="check">Custom Dates</label>
          </div>
        </div>
      </div>
    );
  };

  function onSelectPreset(event, preset) {
    const dt = moment;
    event.stopPropagation();
    setDateStatus(preset);
    setCustomDate(false);
    if (preset?.value === "ALL_TIME") {
      let start = dt().subtract(10, "years").startOf('month').toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), todays]);
      return;
    }

    if (preset?.value === "LAST_7_DAYS") {
      let start = dt().subtract(7, "days").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), todays]);
      return;
    }

    if (preset?.value === "LAST_28_DAYS") {
      let start = dt().subtract(28, "days").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), todays]);
      return;
    }
    if (preset?.value === "LAST_3_MONTH") {
      let start = dt().subtract(3, "months").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), new Date(todays)]);
      return;
    }
    if (preset?.value === "LAST_6_MONTH") {
      let start = dt().subtract(6, "months").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), new Date(todays)]);
      return;
    }
    if (preset?.value === "LAST_12_MONTH") {
      let start = dt().subtract(12, "months").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), new Date(todays)]);
      return;
    }
    if (preset?.value === "LAST_16_MONTH") {
      let start = dt().subtract(16, "months").toLocaleString();
      const diffDays = moment(start).add(3, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      setDates([new Date(addPastDate), new Date(todays)]);
      return;
    }
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
    // if(customDate){
    //   callback(datesList, null, true, dateStatus?.value)
    // }
    if (selectCustomDate) {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], true, dateStatus?.value, selectCustomDate);
      } else {
        callback(datesList[0], datesList[1], true, dateStatus?.value, selectCustomDate);
      }
    } else {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], "", dateStatus?.value, selectCustomDate);
      } else {
        // const diffDays = moment(datesList[1]).add(1, 'days').diff(moment(datesList[0]), 'days');
        // const addPastDate = moment(datesList[0]).subtract(diffDays, 'days');
        // const endPastDate = moment(datesList[1]).subtract(diffDays, 'days');
        callback(datesList[0], datesList[1], "", dateStatus?.value, selectCustomDate);
      }
    }
    document.body.click()
  }
  function CustomInput({ onFocus, onChange, value }) {
    return (
      <div className="datepicker-input">
        <input
          type="text"
          className="form-control rmdp-input"
          onFocus={onFocus}
          value={value ?? `${moment(value).format('DD/MM/YYYY')}`}
          onChange={onChange}
          placeholder="Select Date"
        />
      </div>
    )
  }

  return (
    <div className="daterangepicker-block">
      <div className="date-status">{selectCustomDate == true ? 'Custom' : dateStatus?.label}</div>
      <DatePicker
        sort
        multiple={customDate}
        range={!customDate}
        numberOfMonths={isMobile ? 1 : 2}
        monthYearSeparator="/"
        plugins={[<PresetsPlugin />]}
        calendarPosition="bottom-left"
        render={!customDate && <CustomInput />}
        maxDate={gsearchConsole ? todays : new Date()}
        value={dates}
        format="YYYY-MM-DD"
        showOtherDays={false}
        weekStartDayIndex={1}
        highlightToday={false}
        onChange={(ranges, value, e) => {
          if (ranges) {
            setSelectCustomDate(true);
            setSelectedBtn(null);
          }
          setDates(ranges);
        }}
      >
        <div className="footer_area_actions">
          <div className="note-block">
            The latest 48 hours of data from the Search Console might still be en route. Thanks for your patience as we navigate the time warp together!
          </div>
          <div className="footer_action_buttons ms-auto">
            <button className="btn btn-secondary btn-sm" onClick={() => {
              // setDates([])
              document.body.click()
            }}>Cancel</button>
            <button
              disabled={!dates?.length}
              className="btn btn-primary btn-sm"
              onClick={handleApply}
            >
              Apply
            </button>
          </div>
        </div>
      </DatePicker>
    </div>
  );
};

export default GoogleSearchDatePicker;