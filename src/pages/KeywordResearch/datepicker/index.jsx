import { useState } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";

const KeywordPlannerDateRangePicker = ({ callback }) => {
  const currentDate = new Date();
  const last48MonthsDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 48, currentDate.getDate());
  const defultDate = moment().subtract(12, "months").toLocaleString();
  const end = moment().subtract(1, "months").toLocaleString();
  const [dates, setDates] = useState([new Date(defultDate), new Date(end)]);
  const [customDate, setCustomDate] = useState(false);
  const [selectCustomDate, setSelectCustomDate] = useState(false);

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
        <i className  ="ri-arrow-down-s-line"></i>
      </div>
    )
  }
  const thisMonth = moment().subtract(1, "months").endOf("month").toDate();
  return (
    <div className="daterangepicker-block m-0">
      <DatePicker
        sort
        multiple={customDate}
        range={!customDate}
        monthYearSeparator="/"
        calendarPosition="bottom-left"
        render={!customDate && <CustomInput />}
        minDate={last48MonthsDate}
        maxDate={thisMonth}
        value={dates}
        disableYearPicker
        onlyMonthPicker
        format="MM/DD/YYYY"
        showOtherDays={false}
        weekStartDayIndex={1}
        highlightToday={false}
        onChange={(ranges, value, e) => {
          if (ranges) {
            setSelectCustomDate(true);
          }
          setDates(ranges);
        }}
      >
        <div className="footer_area_actions">
          <div className="footer_action_buttons ms-auto">
            <button className="btn btn-secondary btn-sm" onClick={() => { document.body.click() }}>Cancel</button>
            <button disabled={!dates?.length} className="btn btn-primary btn-sm" onClick={handleApply} >
              Apply
            </button>
          </div>
        </div>
      </DatePicker>
    </div>
  );
};

export default KeywordPlannerDateRangePicker;


