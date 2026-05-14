import React from "react";
import { Area, AreaChart, ResponsiveContainer, XAxis, Tooltip, YAxis } from "recharts";
import moment from "moment";

// Static data for grouped positions
const staticData = [
  {
    position: "Top 1",
    total: 120,
    upDownTotal: 5,
    chart: [
      { label: "2024-10-01", data: 30 },
      { label: "2024-10-02", data: 35 },
    ],
  },
  {
    position: "Top 2-5",
    total: 100,
    upDownTotal: 3,
    chart: [
      { label: "2024-10-01", data: 20 },
      { label: "2024-10-02", data: 25 },
    ],
  },
  {
    position: "Top 6-10",
    total: 80,
    upDownTotal: -2,
    chart: [
      { label: "2024-10-01", data: 15 },
      { label: "2024-10-02", data: 20 },
    ],
  },
  {
    position: "Top 11-20",
    total: 60,
    upDownTotal: 1,
    chart: [
      { label: "2024-10-01", data: 12 },
      { label: "2024-10-02", data: 10 },
    ],
  },
  {
    position: "Top 21-40",
    total: 50,
    upDownTotal: 0,
    chart: [
      { label: "2024-10-01", data: 8 },
      { label: "2024-10-02", data: 12 },
    ],
  },
  {
    position: "Top 41-80",
    total: 30,
    upDownTotal: -5,
    chart: [
      { label: "2024-10-01", data: 5 },
      { label: "2024-10-02", data: 4 },
    ],
  },
];

const TopPositionsChart = () => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
          <span className="label-value">
          {[`Count : ${payload[0]?.value}`]}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="row g-3">
      {staticData.map((item, i) => (
        <div className="col-xl-2 col-lg-4 col-sm-6" key={i}>
          <div className="card positions-chart">
            <div className="title-block">
              <h6 className="title-text">{item?.position}</h6>
              <div className="count-block">
                <strong>{item?.total}</strong>
                {item?.upDownTotal > 0 ? (
                  <span className="text-success d-flex align-items-center">
                    <i className="ri-arrow-up-s-fill font-size-14"></i>
                    {item?.upDownTotal}
                  </span>
                ) : (
                  item?.upDownTotal !== 0 && (
                    <span className="text-danger d-flex align-items-center">
                      <i className="ri-arrow-down-s-fill font-size-14"></i>
                      {Math.abs(item?.upDownTotal)}
                    </span>
                  )
                )}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={145}>
              <AreaChart
                data={item?.chart}
                margin={{
                  top: 5,
                  right: 5,
                  left: 5,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                    <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <XAxis tickLine={false} tick={false} axisLine={false} dataKey="label" />
                {/* <YAxis tickLine={false} tick={false} /> */}
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="data" stroke="#9d3fd5" fill="url(#rose)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopPositionsChart;
