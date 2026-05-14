import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";

const localizer = momentLocalizer(moment);

const today = new Date(); // Current system date

const events = [
  {
    title: "Acceron Weekly Meeting",
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0),
    meet: "On Google Meet",
  },
  {
    title: "In-Person Urja Meeting",
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 0),
  },
  {
    title: "Gbim Meeting",
    start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 0),
    end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
    meet: "On Google Meet",
  },
];

const CustomEvent = ({ event }) => (
  <div className="custom-event">
    <div className="left-title-event">
      <div className="event-title">{event?.title}</div>
      <div className="event-time">
        {moment(event?.start).format("h:mma")} - {moment(event?.end).format("h:mma")}
      </div>
    </div>
    {event?.meet && <div className="event-meet">{event?.meet}<i className="ri-arrow-right-s-line"></i></div>}
  </div>
);

const OverviewCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Week based on selectedDate
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = moment(selectedDate).startOf("week").add(i, "days");
    return {
      label: date.format("ddd"),
      date: date.toDate(),
      dayNum: date.date(),
    };
  });

  return (
    <div className="crm-overview-Calendar">
      <div className="chart-title-block">
        <h4>Calendar</h4>
      </div>
      <div className="day-tab-bar">
        {weekDays?.map((day) => (
          <div
            key={day?.label}
            className={`day-tab ${moment(selectedDate).isSame(day?.date, "day") ? "active" : ""}`}
            onClick={() => setSelectedDate(day?.date)}
          >
            <div className="day-label mb-1">{day?.label}</div>
            <div className="day-number">{day?.dayNum}</div>
          </div>
        ))}
      </div>

      <div style={{ height: "261px" }}>
        <Calendar
          localizer={localizer}
          events={events}
          defaultView="day"
          views={["day"]}
          date={selectedDate}
          onNavigate={(date) => setSelectedDate(date)}
          components={{ event: CustomEvent }}
          step={60}
          timeslots={1}
          toolbar={false}
        />
      </div>
    </div>
  );
};

export default OverviewCalendar;
