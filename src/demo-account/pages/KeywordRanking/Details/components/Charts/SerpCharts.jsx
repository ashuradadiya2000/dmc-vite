import React from 'react';
import { Bar, BarChart, XAxis, Tooltip, CartesianGrid, YAxis, ResponsiveContainer } from 'recharts';
import { SerpCustomImg } from '../../../../../../helper';

const SerpChartData = ({ positionschartData }) => {

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{payload[0]?.payload?.label?.replaceAll('_', ' ')}</p>
          <span className="label-value">{`Total : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };
  return (
    <>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={positionschartData?.serpChart}
          barSize={20}
          margin={{
            top: 0,
            right: 5,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="xkey" tick={<SerpCustomImg width="20"/>} />
          <YAxis label={{ value: 'SERP FEATURES', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }} />
          <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
          <Bar
            dataKey="count"
            fill="#45025e"
            background={{ fill: '#eee' }}
            radius={[20, 20, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </>
  )
}

export default SerpChartData
