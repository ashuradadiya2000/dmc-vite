import { useEffect, useState } from "react";
import moment from "moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../helper/useMediaQuery";

const RankingDateRangePicker = ({ callback, position, startDate, endDate, compare_by }) => {
  const isMobile = useMediaQuery(768);
  const todays = new Date();
  // todays.setDate(todays.getDate() - 1);
  const defaultStart = moment().subtract(7, "days").toDate();
  const defaultEnd = moment().subtract(1, "day").toDate();
  const [dateError, setDateError] = useState(false);
  const [selectedBtn, setSelectedBtn] = useState(4);
  const customDateStatus = compare_by === true ? true : false
  const [customDate, setCustomDate] = useState(customDateStatus);

  const cleanDate = (d, fallback) => {
    if (!d) return fallback;
    if (typeof d === "string") return new Date(d);
    if (d instanceof Date) return d;
    if (d?.isValid?.()) return d.toDate?.() ?? d;
    return fallback;
  };

  const [dates, setDates] = useState([
    cleanDate(startDate, defaultStart),
    cleanDate(endDate, defaultEnd),
  ]);

  const [defaultDates, setDefaultDates] = useState([
    cleanDate(startDate, defaultStart),
    cleanDate(endDate, defaultEnd),
  ]);

  useEffect(() => {
    if ((startDate || endDate) && !customDate) {
      const updatedDates = [startDate ?? defaultStart, endDate ?? defaultEnd];
      setDates(updatedDates);
      setDefaultDates(updatedDates);
    }
  }, [startDate, endDate]);

  const handleApply = () => {
    const formattedDates = dates?.map((d) => typeof d === "string" ? d : moment(d?.format?.() ?? d).format("YYYY-MM-DD"));
    if (customDate) {
      callback(formattedDates, null, true);
      setDefaultDates(formattedDates);
    } else {
      const [start, end] = formattedDates.length === 1 ? [formattedDates[0], formattedDates[0]] : formattedDates;
      callback(start, end);
      setDefaultDates(dates.length === 1 ? [dates[0], dates[0]] : dates);
    }
    document.body.click();
  };
  const CustomInput = ({ onFocus }) => {
    const formattedValue = defaultDates?.map((d) => moment(d?.format?.() ?? d).format("DD/MM/YYYY")).join(" - ");

    return (
      <div className="datepicker-input">
        <input
          type="text"
          className="form-control rmdp-input"
          onFocus={onFocus}
          value={formattedValue}
          placeholder="Select Date"
          readOnly
        />
      </div>
    );
  };
  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setCustomDate(e.target.checked);
    if (e.target.checked === false) {
      setSelectedBtn(4);
      let start = moment().subtract(7, "days").toLocaleString();
      let end = moment().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      setDefaultDates([new Date(start), new Date(end)]);
    } else {
      setDates([]);
      setDefaultDates([]);
    }
  }

  var presetList = [
    { value: "today", label: "Today" },
    { value: "yesterday", label: "Yesterday" },
    { value: "lastweek", label: "Last week" },
    { value: "last_month", label: "Last month" },
    { value: "past_7d", label: "Past 7 days" },
    { value: "last_30d", label: "Past 30 days" },
  ];

  const subtractAndSetDates = (days) => {
    let start = moment().subtract(days, "days").toLocaleString();
    const diffDays = moment(start).add(1, 'days').diff(moment(start), 'days');
    const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
    setDates([new Date(addPastDate), new Date(todays)]);
  };

  function onSelectPreset(event, preset) {
    const dt = moment;
    event.stopPropagation();
    setCustomDate(false);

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
    if (preset === "last_month") {
      let start = dt().subtract(1, "months").startOf('month').toLocaleString();
      let end = dt().subtract(1, "months").endOf('month').toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
    if (preset === "past_7d") {
      let start = dt().subtract(7, "days").toLocaleString();
      let end = dt().subtract(1, "day").toLocaleString();
      setDates([new Date(start), new Date(end)]);
      return;
    }
    if (preset === "last_30d") {
      subtractAndSetDates(30);
      return;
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
                }}
                disabled={customDate}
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
                checked={customDate ? true : false}
                id="check"
                onChange={handleApplySwitch}
              />
              <label className="form-check-label ps-2" htmlFor="check">Compare by dates</label>
            </div>
          </div>
          {customDate && <div className="date-label" style={{ color: "#dc3545" }}>You can maximum select Two date</div>}
        </div>
      </>
    );
  };

  const handleDateChange = (newDates) => {
    if (!Array.isArray(newDates)) return;
    const parsedDates = newDates.map(d =>
      moment(typeof d === "string" ? d : d?.format?.() ?? d)
    );
    if (parsedDates.length === 2) {
      const [start, end] = parsedDates;
      const diff = end.diff(start, 'days');

      if (diff > 29) {
        setDateError(true);
        return;
      } else {
        setDateError(false);
        setDates(newDates);
      }
    } else {
      setDates(newDates);
    }
  };
  const handleCancel = () => {
    document.body.click();
    if (dateError) {
      if (startDate || endDate) {
        const updatedDates = [startDate ?? defaultStart, endDate ?? defaultEnd];
        setDates(updatedDates);
        setDefaultDates(updatedDates);
      }
      setDateError(false);
    }
  }

  return (
    <div className="daterangepicker-block report-datepicker">
      <DatePicker
        value={dates}
        onChange={(ranges) => {
          if (ranges) {
            setSelectedBtn(null);
            const valid = ranges?.map((item) => item?.format());
            if (customDate) {
              if (valid?.length > 2) {
                return false
              } else {
                setDates(ranges);
              }
            } else {
              handleDateChange(ranges);
            }
          }
        }}
        render={<CustomInput />}
        // render={!customDate && <CustomInput />}
        plugins={[<PresetsPlugin />]}
        range={!customDate}
        multiple={customDate}
        format="YYYY-MM-DD"
        sort
        numberOfMonths={isMobile ? 1 : 2}
        monthYearSeparator="/"
        calendarPosition={position ? "bottom-right" : "bottom-left"}
        maxDate={new Date()}
        showOtherDays={false}
        weekStartDayIndex={1}
        highlightToday={false}
        portal
        zIndex={9999}
        className="daterangepicker-block report-datepicker"
      >
        <div className="footer_area_actions">
          {dateError && <div className="text-danger">You can only select a range of up to 30 days</div>}
          <div className="footer_action_buttons ms-auto">
            <button className="btn btn-secondary btn-sm" onClick={handleCancel}> Cancel </button>
            <button className="btn btn-primary btn-sm" disabled={!dates?.length || dateError} onClick={handleApply} >
              Apply
            </button>
          </div>
        </div>
      </DatePicker>
    </div>
  );
};

export default RankingDateRangePicker;