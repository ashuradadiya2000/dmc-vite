import { useEffect, useState } from "react";
import moment from "moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../helper/useMediaQuery";

const CommonDateRangePicker = ({ callback, position, startDate, endDate, sectionKey }) => {
  const isMobile = useMediaQuery(768);
  const todays = new Date();
  const defaultStart = moment().subtract(7, "days").toDate();
  const defaultEnd = moment().subtract(1, "day").toDate();
  const [selectedBtn, setSelectedBtn] = useState(4);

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

  const [customDate, setCustomDate] = useState(false);

  useEffect(() => {
    if (startDate || endDate) {
      const updatedDates = [startDate ?? defaultStart, endDate ?? defaultEnd];
      setDates(updatedDates);
      setDefaultDates(updatedDates);
    }
  }, [startDate, endDate]);

  const handleApply = () => {
    const formattedDates = dates.map((d) => typeof d === "string" ? d : moment(d?.format?.() ?? d).format("YYYY-MM-DD"));
    const [start, end] = formattedDates.length === 1 ? [formattedDates[0], formattedDates[0]] : formattedDates;
    callback(start, end);
    setDefaultDates(dates.length === 1 ? [dates[0], dates[0]] : dates);
    document.body.click();
  };

  const CustomInput = ({ onFocus }) => {
    const formattedValue = defaultDates
      ?.map((d) => moment(d?.format?.() ?? d).format("DD/MM/YYYY"))
      .join(" - ");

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

  var presetList = [
    (sectionKey?.parent_key === "google_ads" && { value: 'all_time', label: "All time" }),
    (sectionKey?.parent_key === "meta_ads" && { value: 'maximum', label: "Maximum" }),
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
    if (preset === "all_time") {
      let start = dt().subtract(10, "years").startOf('month').toLocaleString();
      setDates([new Date(start), new Date()]);
      return;
    }

    if (preset === "maximum") {
      let end = dt(new Date()).subtract(37, 'months').toLocaleString();
      setDates([new Date(end), new Date()]);
      return;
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
              ele &&
              <button
                className={`presetlist-btn ${selectedBtn === i ? "active" : ""}`}
                key={i}
                onClick={(event) => {
                  onSelectPreset(event, ele?.value);
                  setSelectedBtn(i);
                }}
              >
                {ele?.label}
              </button>
            );
          })}
          {/* <div className="compare-date mt-2">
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
      </>
    );
  };
  return (
    <div className="daterangepicker-block report-datepicker">
      <DatePicker
        value={dates}
        onChange={(ranges) => {
          if (ranges) {
            setSelectedBtn(null);
            setDates(ranges);
          }
        }}
        render={<CustomInput />}
        plugins={[<PresetsPlugin />]}
        range={!customDate}
        multiple={customDate}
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
          <div className="footer_action_buttons ms-auto">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => document.body.click()}
            >
              Cancel
            </button>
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

export default CommonDateRangePicker;

