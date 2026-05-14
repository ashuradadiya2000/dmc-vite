import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import "../../../components/datepicker/style.css";
import { useSelector } from "react-redux";
import useMediaQuery from "../../../helper/useMediaQuery";

const DateRangePicker = ({ callback, summaryDate }) => {
  const isMobile = useMediaQuery(768);
  const [customDate, setCustomDate] = useState(false);
  const [disabledCustom, setDisabledCustom] = useState(false);
  const [disabledSwitch, setDisabledSwitch] = useState(false);
  const defaultDate = moment().subtract(1, "days").toDate(); // 2 days ago
  const today = new Date()
  const [dates, setDates] = useState([new Date(defaultDate), new Date(today)]);
  const { start, end } = useSelector((state) => state?.dateRange);
  const [selectedBtn, setSelectedBtn] = useState(null);

  var presetList = [
    { value: "today", label: "Today" },
    { value: "yesterday", label: "Yesterday" },
    { value: "lastweek", label: "Last week" },
    { value: "lastmonth", label: "Last month" },
    { value: "past7days", label: "Past 7 days" },
    { value: "past30days", label: "Past 30 days" },
    { value: "past6months", label: "Past 6 months" },
    { value: "thisyear", label: "This year" },
  ];

  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setCustomDate(e.target.checked);
    setDates([]);
    setSelectedBtn(null);
    if (e.target.checked) {
      setDisabledSwitch(true);
    } else {
      setDisabledSwitch(false);
    }
    if (customDate && summaryDate) {
      setCustomDate(true);
      setDates(dates);
    }
  }

  const PresetsPlugin = () => {
    return (
      <>
        <div className="calendar_control">
          {presetList?.map((ele, i) => {
            return (
              <button
                className={`presetlist-btn ${selectedBtn === i ? "active" : ""}`}
                key={i}
                onClick={(event) => {
                  onSelectPreset(event, ele?.value);
                  setSelectedBtn(i);
                  setDisabledSwitch(false);
                }}
              >
                {ele?.label}
              </button>
            );
          })}
          <div className="compare-date">
            <div className="form-switch custom-switch">
              <input className="form-check-input"
                type="checkbox"
                role="switch"
                checked={customDate ? true : false}
                id="check"
                disabled={disabledCustom}
                onChange={handleApplySwitch}
              />
              <label className="form-check-label ps-2" htmlFor="check">Compare by dates</label>
            </div>
          </div>
          {summaryDate && <div className="date-label">You can maximum select Two date</div>}
        </div>
      </>
    );
  };

  function onSelectPreset(event, preset) {
    const dt = moment;
    event.stopPropagation();
    if (summaryDate) {
      setCustomDate(true);
      setDates(dates);
    } else {
      setCustomDate(false);
    }
    if (preset === "today") {
      const t = dt().toLocaleString();
      setDates([new Date(t), new Date(t)]);
      return;
    }

    if (preset === "yesterday") {
      const y = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(y), new Date(y)]);
      return;
    }

    if (preset === "lastweek") {
      let start = dt().subtract(1, 'weeks').startOf('isoWeek').toLocaleString();
      let end = dt().subtract(1, 'weeks').endOf('isoWeek').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset === "lastmonth") {
      let start = dt().subtract(1, "months").startOf('month').toLocaleString();
      let end = dt().subtract(1, "months").endOf('month').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset === "past7days") {
      let start = dt().subtract(7, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset === "past30days") {
      let start = dt().subtract(30, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset === "past6months") {
      let start = dt().subtract(6, "months").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }

    if (preset === "thisyear") {
      let start = dt().startOf('year').toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
  }

  function selectGropuBy(e) {
    const name = e.target.value;
    if (name == "day") {
      setDisabledCustom(false);
      setCustomDate(false);
      setDates([]);
    } else {
      setDisabledCustom(true);
      setCustomDate(false);
      setDates([]);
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

  function CustomInput({ onFocus, value, onChange }) {
    return (
      <div className="datepicker-input">
        <input
          type="text"
          className="form-control rmdp-input"
          onFocus={onFocus}
          value={start && end ? `${moment(start).format('DD/MM/YYYY')} - ${moment(end).format('DD/MM/YYYY')}` : '---------- ----------'}
          onChange={onChange}
          placeholder="Select Date"
        />
      </div>
    )
  }

  return (
    <div className="daterangepicker-block">
      <DatePicker
        sort
        multiple={customDate}
        range={!customDate}
        numberOfMonths={isMobile ? 1 : 2}
        monthYearSeparator="/"
        plugins={[<PresetsPlugin />]}
        calendarPosition="bottom-left"
        // render={!customDate && <CustomInput />}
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
        <div className="footer_area_actions details-btn">
          <div className="groupby_day">
            <span>Group dates by: </span>
            <select onChange={selectGropuBy} className="form-select" disabled={disabledSwitch}>
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month">Month</option>
            </select>
          </div>
          <div className="footer_action_buttons">
            <button className="btn btn-secondary btn-sm" onClick={() => {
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

export default DateRangePicker;


