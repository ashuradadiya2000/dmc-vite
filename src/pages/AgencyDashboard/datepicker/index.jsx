import { useRef, useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../helper/useMediaQuery";

const AgencyDateRangePicker = ({ callback, className, filterApplies, agencyNew }) => {
  const ref = useRef(null);
  const isMobile = useMediaQuery(768);
  const defaultStart = agencyNew ? moment("2023-01-01").startOf("day").toDate() : moment().subtract(29, "days").startOf("day").toDate();
  const defaultEnd = moment().endOf("day").toDate();
  const [dates, setDates] = useState([defaultStart, defaultEnd]);
  const [dateStatus, setDateStatus] = useState({ value: agencyNew ? "ALL_TIME" : "LAST_30_DAYS", label: agencyNew ? "All Time" : "Last 30 Days" });
  const [customDate, setCustomDate] = useState(false);
  const [selectCustomDate, setSelectCustomDate] = useState(false);
  const [selectedBtn, setSelectedBtn] = useState(agencyNew ? 0 : 6);

  const presetList = [
    { value: "ALL_TIME", label: "All Time" },
    { value: "TODAY", label: "Today" },
    { value: "YESTERDAY", label: "Yesterday" },
    { value: "THIS_WEEK", label: "This Week" },
    { value: "LAST_WEEK", label: "Last Week" },
    { value: "LAST_7_DAYS", label: "Last 7 Days" },
    { value: "LAST_14_DAYS", label: "Last 14 Days" },
    { value: "LAST_30_DAYS", label: "Last 30 Days" },
    { value: "LAST_MONTH", label: "Last Month" },
    { value: "LAST_60_DAYS", label: "Last 60 Days" },
    { value: "LAST_12_MONTHS", label: "Last 12 Months" },
  ];

  const handleApplySwitch = (e) => {
    e.stopPropagation();
    setSelectCustomDate(e.target.checked);
    setDates([]);
    setDateStatus("");
    setSelectedBtn(null);
  }

  const PresetsPlugin = () => (
    <div className="calendar_control">
      <div className="time-preset-list">
        {(agencyNew ? presetList : presetList?.filter(el => el?.value !== "ALL_TIME"))?.map((ele, i) => (
          <button
            className={`presetlist-btn ${selectedBtn === i ? "active" : ""}`}
            key={ele?.value}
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
        ))}
      </div>
      <div className="compare-date mt-2">
        <div className="form-switch custom-switch">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            checked={!!selectCustomDate}
            id="check"
            onChange={handleApplySwitch}
          />
          <label className="form-check-label ps-2" htmlFor="check">
            Custom Dates
          </label>
        </div>
      </div>
    </div>
  );

  function onSelectPreset(event, preset) {
    event.stopPropagation();
    setDateStatus(preset);
    setCustomDate(false);

    const dt = moment;
    let start, end;

    switch (preset?.value) {
      case "ALL_TIME":
        start = dt("2023-01-01").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "TODAY":
        start = dt().startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "YESTERDAY":
        start = dt().subtract(1, "day").startOf("day").toDate();
        end = dt().subtract(1, "day").endOf("day").toDate();
        break;
      case "THIS_WEEK":
        start = dt().startOf("isoWeek").toDate();
        end = dt().endOf("isoWeek").toDate();
        break;
      case "LAST_WEEK":
        start = dt().subtract(1, "weeks").startOf("isoWeek").toDate();
        end = dt().subtract(1, "weeks").endOf("isoWeek").toDate();
        break;
      case "LAST_7_DAYS":
        start = dt().subtract(6, "days").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "LAST_14_DAYS":
        start = dt().subtract(13, "days").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "LAST_30_DAYS":
        start = dt().subtract(29, "days").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "LAST_MONTH":
        start = dt().subtract(1, "months").startOf("month").toDate();
        end = dt().subtract(1, "months").endOf("month").toDate();
        break;
      case "LAST_60_DAYS":
        start = dt().subtract(59, "days").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      case "LAST_12_MONTHS":
        start = dt().subtract(12, "months").startOf("day").toDate();
        end = dt().endOf("day").toDate();
        break;
      default:
        return;
    }

    setDates([start, end]);
  }

  const handleApply = () => {
    const datesList = dates?.map((item) => item?.format?.() ?? item);
    if (selectCustomDate) {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], true, dateStatus, selectCustomDate);
      } else {
        callback(datesList[0], datesList[1], true, dateStatus, selectCustomDate);
      }
    } else {
      if (datesList?.length == 1) {
        callback(datesList[0], datesList[0], "", dateStatus, selectCustomDate);
      } else {
        callback(datesList[0], datesList[1], "", dateStatus, selectCustomDate);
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
    <div className={`daterangepicker-block ${className || ""}`}>
      <div className="date-status">{selectCustomDate == true ? 'Custom' : dateStatus?.label}</div>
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
            <button className="btn btn-secondary btn-sm" onClick={() => { document.body.click() }}>Cancel</button>
            <button disabled={!dates?.length} className="btn btn-primary btn-sm" onClick={handleApply} > Apply </button>
          </div>
        </div>
      </DatePicker>
    </div>
  );
};

export default AgencyDateRangePicker;