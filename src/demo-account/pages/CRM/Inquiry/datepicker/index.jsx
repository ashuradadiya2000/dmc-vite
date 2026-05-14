import { useRef, useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../../helper/useMediaQuery";

const AnalyticsDateRangePicker = ({ callback }) => {
  const ref = useRef(null);
  const isMobile = useMediaQuery(768);
  const dt = moment;
  const [customDate, setCustomDate] = useState(false);
  let start = dt().subtract(90, "days").toLocaleString();
  let end = dt().subtract(1, "day").toLocaleString();
  const [dates, setDates] = useState([new Date(start), new Date()]);
  const [dateStatus, setDateStatus] = useState({ value: 'THIS_WEEK', label: "This week" });
  const [selectCustomDate, setSelectCustomDate] = useState(false);

  const presetList = [
    { value: 'TODAY', label: "Today" },
    { value: 'YESTERDAY', label: "Yesterday" },
    { value: 'THIS_WEEK', label: "This week" },
    { value: 'LAST_WEEK', label: "Last week" },
    { value: 'LAST_7_DAYS', label: "Last 7 days" },
    { value: 'LAST_14_DAYS', label: "Last 14 days" },
    { value: 'LAST_28_DAYS', label: "Last 28 days" },
    { value: 'LAST_60_DAYS', label: "Last 60 days" },
    { value: 'LAST_90_DAYS', label: "Last 90 days" },  // Added 90 days preset
    { value: 'LAST_12_MONTH', label: "Last 12 months" },
  ];

  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setSelectCustomDate(e.target.checked);
    setDates([]);
    setDateStatus([]);
    setSelectedBtn(null);
  };

  const [selectedBtn, setSelectedBtn] = useState(8);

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
                ref.current.closeCalendar();
                ref.current.openCalendar();
              }}
            >
              {ele?.label}
            </button>
          );
        })}
        <div className="compare-date mt-2">
          <div className="form-switch custom-switch">
            <input
              className="form-check-input"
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

    if (preset?.value === "TODAY") {
      const t = dt().toLocaleString();
      setDates([new Date(t), new Date(t)]);
      return;
    }

    if (preset?.value === "YESTERDAY") {
      const y = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(y), new Date(y)]);
      return;
    }

    if (preset?.value === "THIS_WEEK") {
      let start = dt().startOf("week").toLocaleString();
      let end = new Date();
      setDates([new Date(start), end]);
      return;
    }

    if (preset?.value === "LAST_WEEK") {
      let start = dt().subtract(1, 'weeks').startOf('isoWeek').toLocaleString();
      let end = dt().subtract(1, 'weeks').endOf('isoWeek').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset?.value === "LAST_7_DAYS") {
      let start = dt().subtract(6, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_14_DAYS") {
      let start = dt().subtract(13, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_28_DAYS") {
      let start = dt().subtract(27, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_60_DAYS") {
      let start = dt().subtract(59, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_90_DAYS") {  // Handling the new 'Last 90 Days' preset
      let start = dt().subtract(89, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_12_MONTH") {
      let start = dt().subtract(12, "months").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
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
        callback(datesList[0], datesList[1], "", dateStatus?.value, selectCustomDate);
      }
    }
    document.body.click();
  };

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
    );
  }

  return (
    <div className="daterangepicker-block">
      <DatePicker
        ref={ref}
        sort
        multiple={customDate}
        range={!customDate}
        numberOfMonths={isMobile ? 1 : 2}
        monthYearSeparator="/"
        plugins={[<PresetsPlugin />]}
        calendarPosition="bottom-left"
        render={!customDate && <CustomInput />}
        maxDate={new Date()}
        value={dates}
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
          <div className="footer_action_buttons ms-auto">
            <button className="btn btn-secondary btn-sm" onClick={() => {
              document.body.click();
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

export default AnalyticsDateRangePicker;
