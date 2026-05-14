import moment from 'moment';
import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const TopChartList = ({ chartData, positionsValue }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
          <span className="label-value">{`% in Top ${positionsValue[1]}`} : {payload[0]?.value}</span>
        </div>
      );
    }
    return null;
  };
  return (
    <>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart
          data={chartData?.topPosChart}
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
          <YAxis label={{ value: `% in Top ${positionsValue[1]}`, angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey={`in_top_${positionsValue[1]}`} stroke="#9d3fd5" strokeWidth={1} fill="url(#rose)" />
        </AreaChart>
      </ResponsiveContainer>
    </>
  )
}

export default TopChartList
