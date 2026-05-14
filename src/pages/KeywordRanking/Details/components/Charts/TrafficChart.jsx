import moment from 'moment';
import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatCash } from '../../../../../helper';

const TrafficChartList = ({ chartData }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
          <span className="label-value">{`Traffic Forecast : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };
  return (
    <>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart
          data={chartData?.trafficForecastChart}
          margin={{
            top: 5,
            right: 5,
            left: 0,
            bottom: -10,
          }}
        >
          <defs>
            <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
              <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tickFormatter={(ax) => moment(ax).format("DD MMM")} />
          <YAxis tickFormatter={tick => { return formatCash(tick); }} label={{ value: 'TRAFFIC FORECAST', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="traffic_forecast" stroke="#9d3fd5" strokeWidth={1} fill="url(#rose)" />
        </AreaChart>
      </ResponsiveContainer>
    </>
  )
}

export default TrafficChartList
