import React, { useEffect, useState } from 'react';
import ToolTipCustom from '../../../../../../components/tooltip';
import { PieChart, Pie, Cell, ResponsiveContainer,Tooltip } from 'recharts';
import { formatCash, isArrayValid } from '../../../../../../helper';

const PieChartComponent = ({ icons, title, tooltipText, data, colors }) => {
  const [series, setSeries] = useState([]);
  useEffect(() => {
    if (data?.length > 0) {
      setSeries(data);
    }
  }, [data]);
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <span className="label-value">{`${payload[0]?.name} : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };
  return (
    <div className='card title-card-body'>
      <div className='table-title-wrapper'>
        <h5>
          {icons}
          {title}
          <ToolTipCustom values={tooltipText} icons={<i className="ri-information-line"></i>} />
        </h5>
        <button className='btn btn-sm btn-primary'>View more</button>
      </div>
      <div className='card-body chart-content-block'>
        <ResponsiveContainer width={250} height={250}>
          <PieChart>
            <Pie
              data={series}
              innerRadius={55}
              fill="#8884d8"
              paddingAngle={2}
              dataKey="value"
              cornerRadius={10}
            >
              {series?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors?.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className='chart-legend'>
          {isArrayValid(series)?.map((item, index) => (
            <div key={index} className='apexcharts-legend-series'>
              <div className='apexcharts-legend-marker' style={{ backgroundColor: colors[index] }} ></div>
              <div className='apexcharts-legend-text'>{item?.name}</div>
              <div className='apexcharts-legend-value'>{formatCash(item?.value)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PieChartComponent;
