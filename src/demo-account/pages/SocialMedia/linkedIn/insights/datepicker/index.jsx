import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../../../helper/useMediaQuery";

const LinkedInDateRangePicker = ({ callback }) => {
  const isMobile = useMediaQuery(768);
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const currentDate = new Date();
  const last14MonthsDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 14, currentDate.getDate());
  const [customDate, setCustomDate] = useState(false);
  const defultDate = moment().subtract(30, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dates, setDates] = useState([new Date(addPastDate), new Date(todays)]);
  const [dateStatus, setDateStatus] = useState({ value: 'last_30d', label: "Last 30 days" });
  const [selectCustomDate, setSelectCustomDate] = useState(false);

  const presetList = [
    { value: 'last_15d', label: "Last 15 days" },
    { value: 'last_30d', label: "Last 30 days" },
    { value: 'last_90d', label: "Last 90 days" },
    { value: 'last_365d', label: "Last 365 days" },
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

  const subtractAndSetDates = (days) => {
    let start = moment().subtract(days, "days").toLocaleString();
    const diffDays = moment(start).add(1, 'days').diff(moment(start), 'days');
    const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
    setDates([new Date(addPastDate), new Date(todays)]);
  };
  function onSelectPreset(event, preset) {
    event.stopPropagation();
    setDateStatus(preset);
    setCustomDate(false);
    if (preset?.value === "last_15d") {
      subtractAndSetDates(15);
      return;
    }
    if (preset?.value === "last_30d") {
      subtractAndSetDates(30);
      return;
    }
    if (preset?.value === "last_90d") {
      subtractAndSetDates(90);
      return;
    }
    if (preset?.value === "last_365d") {
      subtractAndSetDates(365);
      return;
    }
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
    if (selectCustomDate) {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0]);
      } else {
        callback(datesList[0], datesList[1]);
      }
    } else {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0]);
      } else {
        callback(datesList[0], datesList[1]);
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
        minDate={last14MonthsDate}
        maxDate={new Date(todays)}
        value={dates}
        // format="YYYY-MM-DD"
        // format="MM/DD/YYYY"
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

export default LinkedInDateRangePicker;


