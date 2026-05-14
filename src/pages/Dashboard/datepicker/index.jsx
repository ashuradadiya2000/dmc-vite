import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../helper/useMediaQuery";

const HistoryDateRangePicker = ({ callback }) => {
  const isMobile = useMediaQuery(768);
  const [customDate, setCustomDate] = useState(false);
  const defultDate = new Date();
  const [dates, setDates] = useState([new Date(defultDate), new Date()]);

  const presetList = [
    { value: 'TODAY', label: "Today" },
    { value: 'YESTERDAY', label: "Yesterday" },
    { value: 'THIS_WEEK_SUN_TODAY', label: "This week (Sun - Today)" },
    { value: 'LAST_7_DAYS', label: "Last 7 days" },
    { value: 'LAST_14_DAYS', label: "Last 14 days" },
    { value: 'THIS_MONTH', label: "This month" },
    { value: 'LAST_30_DAYS', label: "Last 30 days" },
    { value: 'LAST_MONTH', label: "Last month" }
  ]
  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setCustomDate(e.target.checked);
    setDates([]);
    setSelectedBtn(null);
  }
  const [selectedBtn, setSelectedBtn] = useState();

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
              }}
            >
              {ele?.label}
            </button>
          );
        })}
        {/* <div className="compare-date">
          <div className="form-switch custom-switch">
            <input className="form-check-input" 
              type="checkbox"
              role="switch"
              checked={customDate ? true : false}
              id="check"
              onChange={handleApplySwitch}
            />
            <label className="form-check-label ps-2" htmlFor="check">Compare by dates</label>
          </div>
        </div> */}
      </div>
    );
  };

  function onSelectPreset(event, preset) {
    const dt = moment;
    event.stopPropagation();
    // setDateStatus(preset);
    setCustomDate(false);
    if (preset?.value === "ALL_TIME") {
      let start = dt().subtract(10, "years").startOf('month').toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }
    if (preset?.value === "TODAY") {
      const td = dt().format("YYYY-MM-DD");
      const t = dt().toLocaleString();
      setDates([new Date(t), new Date(t)]);
      return;
    }

    if (preset?.value === "YESTERDAY") {
      const yd = dt().subtract(1, "day").format("YYYY-MM-DD");
      const y = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(y), new Date(y)]);
      return;
    }

    if (preset?.value === "THIS_WEEK_SUN_TODAY") {
      let start = dt().startOf("week").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_7_DAYS") {
      let start = dt().subtract(7, "days").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_14_DAYS") {
      let start = dt().subtract(14, "days").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "THIS_MONTH") {
      let start = dt().startOf('month').toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_30_DAYS") {
      let start = dt().subtract(30, "days").toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset?.value === "LAST_MONTH") {
      let start = dt().subtract(1, "months").startOf('month').toLocaleString();
      let end = dt().subtract(1, "months").endOf('month').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
    if (customDate) {
      callback(datesList, null, true)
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
    <div className="daterangepicker-block user-login-datepicker">
      <DatePicker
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
        format="YYYY-MM-DD"
        showOtherDays={false}
        weekStartDayIndex={1}
        highlightToday={false}
        onChange={(ranges, value, e) => {
          if (ranges) {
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
              className="btn btn-primary btn-sm"
              disabled={!dates?.length}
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

export default HistoryDateRangePicker;


