import React, { useEffect, useState } from 'react'
import ToolTipCustom from '../../../../../../components/tooltip';
import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from 'recharts';
import { isArrayValid } from '../../../../../../helper';
import { LargestIcons } from '../../../../../../components/icons';


const FirstConcertfulChart = () => {
  const [series, setSeries] = useState([]);
  const data = [
    { name: 'Good', value: 7000 },
    { name: 'Need Improvement', value: 5000 },
    { name: 'Poor', value: 3000 },
  ];

  useEffect(() => {
    if (data?.length > 0) {
      setSeries(data);
    }
  }, []);

  const COLORS = ['#FFEE93', '#FFC09F', '#A0CED9'];
  return (
    <div className='card title-card-body'>
      <div className='table-title-wrapper'>
        <h5><LargestIcons/>First Concertful Paint <ToolTipCustom values="First Concertful Paint" icons={<><i className="ri-information-line"></i></>} /></h5>
        <button className='btn btn-sm btn-primary'>View more</button>
      </div>
      <div className='card-body chart-content-block'>
        <ResponsiveContainer width={250} height={250}>
          <PieChart>
            <Pie
              data={series}
              innerRadius={55}
              fill="#8884d8"
              paddingAngle={4}
              dataKey="value"
              cornerRadius={10}
            >
              {series?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className='chart-legend'>
          {isArrayValid(series)?.map((item, index) => (
            <div className='apexcharts-legend-series'>
              <div className='apexcharts-legend-marker' style={{ '--color': COLORS[index] }}></div>
              <div className='apexcharts-legend-text'>{item?.name}</div>
              <div className='apexcharts-legend-value'>{item?.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FirstConcertfulChart
