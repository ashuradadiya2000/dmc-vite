import { useRef, useState, useEffect } from "react";
import moment from "moment/moment";
import DatePicker from "react-multi-date-picker";
import { ArrowDownIcon, CalenderIcon } from "../../../components/icons";

const MonthlyDatePicker = ({ allPicker, uniqueId, callback, className, value }) => {
  const ref = useRef();
  const currentMonth = moment().startOf("month").toDate();
  const maxMonth = moment().endOf("month").toDate();
  const [date, setDate] = useState(value ? moment(value, "MMM YYYY").toDate() : currentMonth);

  // ✅ whenever parent `value` changes, sync it
  useEffect(() => {
    if (value) {
      setDate(moment(value, "MMM YYYY").toDate());
    }
  }, [value]);

  const handleApply = () => {
    const selected = date?.format?.("MMM YYYY") ?? moment(date).format("MMM YYYY");
    callback(selected);
    document.body.click();
  };

  const CustomInput = ({ onFocus, value }) => {
    return allPicker ? (
      <div className="datepicker-input" id={`trigger-${uniqueId}`} onClick={onFocus}>
        <CalenderIcon />
        <span>{value ? moment(value, "MMM YYYY").format("MMM YYYY") : ""}</span>
        <ArrowDownIcon />
      </div>
    ) : (
      <div className="date-card" id={`trigger-${uniqueId}`} onClick={onFocus}>
        <i className="ri-calendar-2-fill"></i>{" "}
        {value ? moment(value, "MMM YYYY").format("MMM YYYY") : ""}
      </div>
    );
  };

  return (
    <div className={`daterangepicker-block ${className ? className : ""}`}>
      <DatePicker
        ref={ref}
        onlyMonthPicker
        monthYearSeparator="/"
        calendarPosition="bottom-right"
        render={<CustomInput />}
        maxDate={maxMonth}
        highlightToday={false}
        value={date}
        format="MMM YYYY"
        onChange={(selected) => {
          setTimeout(() => {
            var ele = document.getElementById(`trigger-${uniqueId}`);
            ele?.focus();
            ele?.click();
          }, 0);
          setDate(selected);
        }}
      >
        <div className="footer_area_actions p-2">
          <div className="footer_action_buttons ms-auto">
            <button className="btn btn-secondary btn-sm" onClick={() => document.body.click()} > Cancel </button>
            <button disabled={!date} className="btn btn-primary btn-sm" onClick={handleApply} > Apply </button>
          </div>
        </div>
      </DatePicker>
    </div>
  );
};

export default MonthlyDatePicker;
