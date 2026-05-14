import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../helper/useMediaQuery";

const BacklinkDatePicker = ({ callback }) => {
  const isMobile = useMediaQuery(768);
  const currentDate = new Date();
  const last37MonthsDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 37, currentDate.getDate());
  const [customDate, setCustomDate] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [dates, setDates] = useState([new Date(defultDate), new Date(end)]);
  const [dateStatus, setDateStatus] = useState({ value: 'last_7d', label: "Last 7 days" });
  const [selectCustomDate, setSelectCustomDate] = useState(false);

  const presetList = [
    { value: 'maximum', label: "Maximum" },
    { value: 'last_7d', label: "Last 7 days" },
    { value: 'last_28d', label: "Last 28 days" },
    { value: 'last_90d', label: "Last 90 days" },
    { value: 'this_week_sun_today', label: "This week" },
    { value: 'this_month', label: "This month" },
    { value: 'last_week_sun_sat', label: "Last week" },
    { value: 'last_month', label: "Last month" }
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
    if (preset?.value === "maximum") {
      let end = dt(new Date()).subtract(37, 'months').toLocaleString();
      setDates([new Date(end), new Date()]);
      return;
    }
    if (preset?.value === "last_7d") {
      let start = dt().subtract(7, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
    if (preset?.value === "last_28d") {
      let start = dt().subtract(28, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
    if (preset?.value === "last_90d") {
      let start = dt().subtract(90, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset?.value === "this_week_sun_today") {
      let start = dt().startOf("week").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }
    if (preset?.value === "this_month") {
      let start = dt().startOf('month').toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "last_week_sun_sat") {
      let start = dt().startOf("week").subtract(7, 'days').toLocaleString();
      let end = dt().endOf("week").subtract(7, 'days').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset?.value === "last_month") {
      let start = dt().subtract(1, "months").startOf('month').toLocaleString();
      let end = dt().subtract(1, "months").endOf('month').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
    if (selectCustomDate) {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], true, dateStatus?.value, selectCustomDate, dateStatus?.label);
      } else {
        callback(datesList[0], datesList[1], true, dateStatus?.value, selectCustomDate, dateStatus?.label);
      }
    } else {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], "", dateStatus?.value, selectCustomDate, dateStatus?.label);
      } else {
        callback(datesList[0], datesList[1], "", dateStatus?.value, selectCustomDate, dateStatus?.label);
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
        minDate={last37MonthsDate}
        maxDate={new Date()}
        value={dates}
        // format="YYYY-MM-DD"
        format="MM/DD/YYYY"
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

export default BacklinkDatePicker;


