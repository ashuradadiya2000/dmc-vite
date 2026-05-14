import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import useMediaQuery from "../../../../helper/useMediaQuery";

const GoogleSearchDatePicker = ({ callback, gsearchConsole }) => {
  const isMobile = useMediaQuery(768);
  const todays = new Date();
  todays.setDate(todays.getDate() - 6);
  const [customDate, setCustomDate] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(6, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const end = moment(addPastDate).subtract(-1, "day").toLocaleString();
  const [dates, setDates] = useState([new Date(end), todays]);
  const [dateStatus, setDateStatus] = useState({ value: 'LAST_7_DAYS', label: "Last 7 days" });
  const [selectCustomDate, setSelectCustomDate] = useState(false);

  const presetList = [
    { value: 'ALL_TIME', label: "All time" },
    { value: 'LAST_7_DAYS', label: "Last 7 days" },
    { value: 'LAST_28_DAYS', label: "Last 28 days" },
    { value: 'LAST_3_MONTH', label: "Last 3 months" },
    { value: 'LAST_6_MONTH', label: "Last 6 months" },
    { value: 'LAST_12_MONTH', label: "Last 12 months" },
    { value: 'LAST_16_MONTH', label: "Last 16 months" },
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
    event.stopPropagation();
    const dt = moment;
    setDateStatus(preset);
    setCustomDate(false);

    const calculateDates = (subtractValue, unit) => {
      let start = dt().subtract(subtractValue, unit).toLocaleString();
      const diffDays = moment(start).add(6, 'days').diff(moment(start), 'days');
      const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
      const end = moment(addPastDate).subtract(-1, 'day').toLocaleString();
      return [new Date(end), todays];
    };

    const presetMapping = {
      "ALL_TIME": () => {
        let start = dt().subtract(10, "years").startOf('month').toLocaleString();
        const diffDays = moment(start).add(6, 'days').diff(moment(start), 'days');
        const addPastDate = moment(start).subtract(diffDays, 'days').toLocaleString();
        const end = moment(addPastDate).subtract(-1, "day").toLocaleString();
        setDates([new Date(end), todays]);
      },
      "LAST_7_DAYS": () => setDates(calculateDates(7, 'days')),
      "LAST_28_DAYS": () => setDates(calculateDates(28, 'days')),
      "LAST_3_MONTH": () => setDates(calculateDates(3, 'months')),
      "LAST_6_MONTH": () => setDates(calculateDates(6, 'months')),
      "LAST_12_MONTH": () => setDates(calculateDates(12, 'months')),
      "LAST_16_MONTH": () => setDates(calculateDates(16, 'months'))
    };

    if (preset?.value && presetMapping[preset.value]) {
      presetMapping[preset.value]();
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
        maxDate={gsearchConsole ? todays : new Date()}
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
          <div className="note-block">GSC API now delivers data with a six-day delay. Appreciate your patience as we ride this time Wrap together!</div>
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

export default GoogleSearchDatePicker;


