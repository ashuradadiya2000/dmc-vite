import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import moment from "moment";
import ToggleButtonGroups from "../../../../../components/ToggleButtonGroup";

// Static data for the summary chart
const staticData = {
  "1,1": {
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
  "2,3":{
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
  "4,5":{
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
  "6,10": {
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
  "11,30": {
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
  "31,100": {
    week: [
      { label: "2024-10-01", data: 100 },
      { label: "2024-10-02", data: 120 },
      { label: "2024-10-03", data: 150 },
      { label: "2024-10-04", data: 130 },
      { label: "2024-10-05", data: 170 },
      { label: "2024-10-06", data: 200 },
      { label: "2024-10-07", data: 190 },
    ],
    month: [
      { label: "2024-09-01", data: 80 },
      { label: "2024-09-02", data: 110 },
      { label: "2024-09-03", data: 140 },
      { label: "2024-09-04", data: 120 },
      { label: "2024-09-05", data: 160 },
      { label: "2024-09-06", data: 190 },
      { label: "2024-09-07", data: 180 },
      { label: "2024-09-08", data: 200 },
      { label: "2024-09-09", data: 210 },
      { label: "2024-09-10", data: 220 },
      { label: "2024-09-11", data: 230 },
      { label: "2024-09-12", data: 240 },
      { label: "2024-09-13", data: 250 },
      { label: "2024-09-14", data: 260 },
      { label: "2024-09-15", data: 270 },
      { label: "2024-09-16", data: 280 },
      { label: "2024-09-17", data: 290 },
      { label: "2024-09-18", data: 300 },
      { label: "2024-09-19", data: 310 },
      { label: "2024-09-20", data: 320 },
      { label: "2024-09-21", data: 330 },
      { label: "2024-09-22", data: 340 },
      { label: "2024-09-23", data: 350 },
      { label: "2024-09-24", data: 360 },
      { label: "2024-09-25", data: 370 },
      { label: "2024-09-26", data: 380 },
      { label: "2024-09-27", data: 390 },
      { label: "2024-09-28", data: 400 },
      { label: "2024-09-29", data: 410 },
      { label: "2024-09-30", data: 420 },
      { label: "2024-10-01", data: 430 },
      { label: "2024-10-02", data: 440 },
      { label: "2024-10-03", data: 450 },
      { label: "2024-10-04", data: 460 },
      { label: "2024-10-05", data: 470 },
      { label: "2024-10-06", data: 480 },
      { label: "2024-10-07", data: 490 },
    ],
    year: [
      { label: "2023-10-01", data: 60 },
      { label: "2023-11-01", data: 70 },
      { label: "2023-12-01", data: 80 },
      { label: "2024-01-01", data: 90 },
      { label: "2024-02-01", data: 100 },
      { label: "2024-03-01", data: 110 },
      { label: "2024-04-01", data: 120 },
      { label: "2024-05-01", data: 130 },
      { label: "2024-06-01", data: 140 },
      { label: "2024-07-01", data: 150 },
      { label: "2024-08-01", data: 160 },
      { label: "2024-09-01", data: 170 },
      { label: "2024-10-01", data: 180 },
    ],
  },
};

const SummaryChart = () => {
  const [chartData, setChartData] = useState(staticData['1,1'].week); // Default to Top 1 week data
  const [current, setCurrent] = useState('1,1');
  const [timeRange, setTimeRange] = useState("week");

  useEffect(() => {
    // Update chart data based on selected top position and time range
    setChartData(staticData[current][timeRange]);
  }, [current, timeRange]);

  const topPositions = [
    { label: "Top 1", value: '1,1', checked: true },
    { label: "Top 2 - 3", value: '2,3' },
    { label: "Top 4 - 5", value: '4,5' },
    { label: "Top 6 - 10", value: '6,10' },
    { label: "Top 11 - 30", value: '11,30' },
    { label: "Top 31 - 100", value: '31,100' },
  ];

  const topPositionsTimes = [
    { label: "7D", value: "week", checked: true },
    { label: "1M", value: "month" },
    { label: "1Y", value: "year" },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
          <span className="label-value">
            {`Count: ${payload[0]?.value}`}
          </span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card">
          <div className="card-body">
            <div className="top-btn-header">
              <ToggleButtonGroups
                type="radio"
                name="top-position"
                className="top-btn"
                defaultValue={'1,1'}
                list={topPositions}
                value={current}
                onChange={(val) => setCurrent(val)} // Set current selection
              />
              <ToggleButtonGroups
                type="radio"
                name="top-position-time"
                className="three-btn-group ms-auto"
                defaultValue="week"
                list={topPositionsTimes}
                value={timeRange}
                onChange={setTimeRange} // Set time range
              />
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  tickLine={false}
                  dataKey="label"
                  tickFormatter={(ax) => moment(ax).format("DD MMM")}
                />
                <YAxis width={35} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <defs>
                  <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#45025e" stopOpacity="0.4" />
                    <stop offset="95%" stopColor="#45025e" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="data"
                  strokeWidth={1}
                  stroke="#9d3fd5"
                  fill="url(#rose)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryChart;