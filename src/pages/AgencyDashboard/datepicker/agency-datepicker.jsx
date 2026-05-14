import { useEffect, useRef, useState } from "react";
import moment from "moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../helper/useMediaQuery";
import { CalenderIcon } from "../../../components/icons/icons";

const presetList = [
  { value: "TODAY", label: "Today" },
  { value: "YESTERDAY", label: "Yesterday" },
  // { value: "THIS_WEEK", label: "This week" },
  { value: "THIS_MONTH", label: "This month" },
  { value: "LAST_30_DAYS", label: "Last 30 days" },
  { value: "LAST_MONTH", label: "Last month" },
];

const AgencyNewDateRangePicker = ({ allPicker, callback, value, dateRange, customSelectDate, className, }) => {
  const ref = useRef(null);
  const isMobile = useMediaQuery(768);

  // ✅ Defaults (This month)
  const defaultStart = moment().startOf("month").toDate();
  const defaultEnd = moment().toDate();

  // ✅ States
  const [dates, setDates] = useState(
    value ? [new Date(value.start), new Date(value.end)] : [defaultStart, defaultEnd]
  );
  const [selectCustomDate, setSelectCustomDate] = useState(!!customSelectDate);
  const [selectedBtn, setSelectedBtn] = useState(
    presetList.findIndex((p) => p.value === "THIS_MONTH")
  );
  const [dateStatus, setDateStatus] = useState(
    dateRange || { value: "THIS_MONTH", label: "This month" }
  );

  // ✅ Sync from props
  useEffect(() => {
    if (value?.start && value?.end) {
      setDates([new Date(value.start), new Date(value.end)]);
    }
  }, [value]);

  useEffect(() => {
    setSelectCustomDate(!!customSelectDate);
  }, [customSelectDate]);

  useEffect(() => {
    if (dateRange && !selectCustomDate) {
      setDateStatus(dateRange);

      const index = presetList.findIndex((p) => p.value === dateRange.value);
      if (index !== -1) {
        setSelectedBtn(index);
      } else {
        setSelectedBtn(null);
      }
    }

    // ✅ if custom, always clear preset
    if (selectCustomDate) {
      setSelectedBtn(null);
      setDateStatus(null);
    }
  }, [dateRange, selectCustomDate]);

  // ✅ Preset click
  function onSelectPreset(event, preset) {
    event.stopPropagation();
    setDateStatus(preset);
    setSelectCustomDate(false);

    let start, end;

    switch (preset.value) {
      case "TODAY":
        start = end = moment().toDate();
        break;
      case "YESTERDAY":
        start = end = moment().subtract(1, "day").toDate();
        break;
      case "THIS_WEEK":
        start = moment().startOf("isoWeek").toDate();
        end = moment().endOf("isoWeek").toDate();
        break;
      case "LAST_30_DAYS":
        start = moment().subtract(29, "days").toDate();
        end = moment().toDate();
        break;
      case "THIS_MONTH":
        start = moment().startOf("month").toDate();
        end = moment().toDate();
        break;
      case "LAST_MONTH":
        start = moment().subtract(1, "months").startOf("month").toDate();
        end = moment().subtract(1, "months").endOf("month").toDate();
        break;
      default:
        return;
    }

    setDates([start, end]);
  }

  // ✅ Custom switch
  const handleApplySwitch = (e) => {
    e.stopPropagation();
    const checked = e.target.checked;
    setSelectCustomDate(checked);

    if (checked) {
      setSelectedBtn(null);
      setDates([]);
      setDateStatus(null);
    } else {
      const last30 = presetList.find((p) => p.value === "THIS_MONTH");
      setSelectedBtn(presetList.indexOf(last30));
      setDateStatus(last30);
      setDates([defaultStart, defaultEnd]);
    }
  };

  // ✅ Apply button
  const handleApply = () => {
    const datesList = dates?.map((d) => d?.format?.() ?? d);

    const [start, end] = datesList;

    callback(start, end || start, "", dateStatus, selectCustomDate);
    document.body.click();
  };

  // ✅ Preset plugin
  const PresetsPlugin = () => (
    <div className="calendar_control">
      {presetList.map((ele, i) => (
        <button
          key={ele.value}
          className={`presetlist-btn ${selectedBtn === i ? "active" : ""}`}
          onClick={(event) => {
            onSelectPreset(event, ele);
            setSelectedBtn(i);
            ref.current.closeCalendar();
            ref.current.openCalendar();
          }}
        >
          {ele.label}
        </button>
      ))}

      <div className="compare-date mt-2">
        <div className="form-switch custom-switch">
          <input
            id="check"
            type="checkbox"
            role="switch"
            className="form-check-input"
            checked={selectCustomDate}
            onChange={handleApplySwitch}
          />
          <label className="form-check-label ps-2" htmlFor="check">
            Custom Dates
          </label>
        </div>
      </div>
    </div>
  );

  // ✅ Custom input renderer
  function CustomInput({ onFocus, onChange, value }) {
    return (
      <div className="datepicker-input">
        {allPicker ? <>
          {selectedBtn === 2 && <label className="form-control rmdp-input" htmlFor="main-date-input" onClick={onFocus}>{moment(defaultStart, "MMM YYYY").format("MMM YYYY")}</label>}
          <input
            id="main-date-input"
            type="text"
            className="form-control rmdp-input"
            onFocus={onFocus}
            value={value || ""}
            onChange={onChange}
            readOnly
            placeholder="Select Date"
            hidden={selectedBtn === 2}
          />
        </> :
          <>
            <input
              id="date-input"
              type="text"
              className="form-control rmdp-input date-card"
              onFocus={onFocus}
              value={value || ""}
              onChange={onChange}
              readOnly
              hidden
            />
            <label className="date-card" htmlFor="date-input" onClick={onFocus}><CalenderIcon /></label>
          </>
        }
      </div>
    );
  }

  return (
    <div className={`daterangepicker-block ${className || ""}`}>
      {allPicker && (
        <div className="date-status">
          {selectCustomDate ? "Custom" : dateStatus?.label}
        </div>
      )}
      <DatePicker
        ref={ref}
        sort
        range
        numberOfMonths={isMobile ? 1 : 2}
        monthYearSeparator="/"
        plugins={[<PresetsPlugin key="presets" />]}
        calendarPosition="bottom-right"
        render={<CustomInput />}
        maxDate={new Date()}
        value={dates}
        showOtherDays={false}
        weekStartDayIndex={1}
        highlightToday={false}
        onChange={(ranges) => {
          if (ranges) {
            setSelectCustomDate(true);
            setSelectedBtn(null);
          }
          setDates(ranges);
        }}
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

export default AgencyNewDateRangePicker;
