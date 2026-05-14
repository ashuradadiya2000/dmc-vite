import { useEffect, useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
// import "./style.css";
import { useSelector } from "react-redux";
import useMediaQuery from "../../helper/useMediaQuery";

const DateRangePicker = ({ availableDate, callback, summaryDate }) => {
  const isMobile = useMediaQuery(768);
  const [customDate, setCustomDate] = useState(false);
  const [disabledCustom, setDisabledCustom] = useState(false);
  const [disabledSwitch, setDisabledSwitch] = useState(false);
  const [dates, setDates] = useState([]);
  const [disabledSubmit, setDisabledSubmit] = useState(false);
  const { start, end, selected, customlist, custom } = useSelector((state) => state?.dateRange);
  const [selectedBtn, setSelectedBtn] = useState(null);

  useEffect(() => {
    if (Array.isArray(availableDate) && availableDate?.length > 0) {
      if (selected && !custom) {
        setDates([start, end])
      } else {
        if (custom) {
          setCustomDate(true)
          const list = customlist?.map((ele) => new Date(ele));
          setDates(list)
        } else {
          setCustomDate(false)
          var date = availableDate.slice(-2)?.map((el) => moment(el)?.format("YYYY-MM-DD")) ?? []
          if (date?.length == 1) {
            setDates([...date, ...date])
          } else {
            setDates(date)
          }
        }
      }
      if (summaryDate) {
        setCustomDate(summaryDate ? true : false);
        if (custom) {
          const firstDate = customlist?.[0];
          const lastDate = customlist?.slice(-1)[0];
          if (customlist?.length == 1) {
            setDates(firstDate)
          } else {
            setDates([firstDate, lastDate])
          }
        } else {
          if (start == end) {
            setDates(start)
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableDate]);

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

  const initialValue = availableDate && availableDate?.length > 0 ? availableDate?.map((item) => moment(item).format("YYYY-MM-DD")) : [];
  const initialStart = initialValue && initialValue?.length && initialValue[0];
  const initialEnd = initialValue && initialValue?.length && initialValue[initialValue?.length - 1];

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

  function CheckPresetAvailable(startDate, counts) {
    const dt = moment;
    let dates = availableDate?.map((ele) => dt(ele).format('DD-MM-YYYY'))

    let tempArr = [];
    for (let index = 0; index < counts; index++) {
      const newdt = dt(startDate, "DD-MM-YYYY").add('day', index).format('DD-MM-YYYY')
      if (dates?.includes(newdt)) {
        tempArr.push(newdt)
      }
    }

    if (tempArr?.length > 1) {
      var start = dt(tempArr[0], 'DD-MM-YYYY').toISOString()
      var end = dt(tempArr.slice(-1), 'DD-MM-YYYY').toISOString()
      setDates([start, end])
      setDisabledSubmit(false);
    } else if (tempArr?.length == 1) {
      var start = dt(tempArr[0], 'DD-MM-YYYY').toISOString()
      setDates([start, start])
      setDisabledSubmit(false);
    } else {
      setDates([]);
      setDisabledSubmit(true);
    }
  }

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
      const td = dt().format("YYYY-MM-DD");
      const t = dt().toLocaleString();
      setDates([new Date(t), new Date(t)]);
      if (!initialValue.includes(td)) {
        setDates([]);
        setDisabledSubmit(true);
        return false;
      } else {
        setDisabledSubmit(false);
      }
      return;
    }

    if (preset === "yesterday") {
      const yd = dt().subtract(1, "day").format("YYYY-MM-DD");
      if (!initialValue.includes(yd)) {
        setDates([]);
        setDisabledSubmit(true);
        return false;
      } else {
        setDisabledSubmit(false);
      }
      const y = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(y), new Date(y)]);
      return;
    }

    if (preset === "lastweek") {
      let start = dt().subtract(1, "weeks").startOf("isoWeek").format('DD-MM-YYYY');
      CheckPresetAvailable(start, 7)
      return;
    }

    if (preset === "lastmonth") {
      let startDateOfMonth = dt().subtract(1, "months").startOf("months").format('DD-MM-YYYY');
      let daysInMonth = dt().subtract(1, 'months').daysInMonth();
      CheckPresetAvailable(startDateOfMonth, daysInMonth)
      return;
    }

    if (preset === "past7days") {
      let start = dt().subtract(7, "days").format('DD-MM-YYYY');
      CheckPresetAvailable(start, 7)
      return;
    }

    if (preset === "past30days") {
      let start = dt().subtract(30, "days").format('DD-MM-YYYY');
      CheckPresetAvailable(start, 30)
      return;
    }

    if (preset === "past6months") {
      let startDate = dt().subtract(6, 'months').startOf('day').format('DD-MM-YYYY');
      let start = dt().subtract(6, 'months').startOf('day');
      let daysInLast6Month = moment().diff(start, 'days')
      CheckPresetAvailable(startDate, daysInLast6Month)
      return;
    }

    if (preset === "thisyear") {
      let startDate = dt().startOf('year').format('DD-MM-YYYY');
      let daysInLast6Month = moment().diff(startDate, 'days')
      CheckPresetAvailable(startDate, daysInLast6Month)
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
          const valid = ranges?.map((item) =>
            initialValue?.includes(item?.format())
          );
          if (valid?.every((item) => item === true)) {
            setDisabledSubmit(false);
            if (summaryDate && valid?.length > 2) {
              return false
            } else {
              setDates(ranges);
            }
          } else {
            return false;
          }
        }}
        mapDays={({ date }) => {
          var obj = {};
          const strDate = date.format();
          let disabled = {
            backgroundColor: "#ffffff",
            color: "#bebebe",
            cursor: 'no-drop'
          };
          if (initialValue?.find((day) => day === strDate)) {
            obj["className"] = "available";
          } else {
            obj["className"] = "booked";
            obj["style"] = disabled;
          }
          return {
            ...obj,
          };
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
              setDates([]);
              document.body.click()
            }}>Cancel</button>
            <button
              className="btn btn-primary btn-sm"
              disabled={disabledSubmit || !dates?.length}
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


