import React from 'react'
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { DesktopIcons, MobileIcons } from '../../../../../../components/icons/icons';
import useMediaQuery from '../../../../../../helper/useMediaQuery';
import { pageInsights } from '../data';

const DeviceCharts = () => {
  const chartData = [
    {
      name: 'Desktop',
      total: pageInsights ? pageInsights?.device_data?.desktop : 0,
    },
    {
      name: 'Mobile',
      total: pageInsights ? pageInsights?.device_data?.mobile : 0,
    }
  ];

  const iconComponents = {
    'Desktop': DesktopIcons,
    'Mobile': MobileIcons,
  };

  const CustomImg = (props) => {
    const { x, y, payload } = props;
    const IconComponent = iconComponents[payload?.value];
    return IconComponent ? <IconComponent x={x - 20} y={y - 10} /> : null;
  };

  const COLORS = ['#00ACFF', '#A2C2D1', '#007BB6'];
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{payload[0]?.payload?.name}</p>
          <span className="label-value">{`Total : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };
  const isMobile = useMediaQuery(768);

  return (
    <>
      <div className='analytics-card card mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>VISITOR DEMOGRAPHICS</h6>
        </div>
        <div className='card-body p-3'>
          <div className='coreweb-legend justify-content-end mb-3'>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#00ACFF` }}></span>
              <span className='coreweb-legend-text'>Desktop</span>
            </div>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#A2C2D1` }}></span>
              <span className='coreweb-legend-text'>Mobile</span>
            </div>
          </div>
          <div className='chart-list-wrapper'>
            <ResponsiveContainer width="100%" height={isMobile ? 150 : 415}>
              <ComposedChart
                layout="vertical"
                data={chartData}
                margin={{
                  top: 0,
                  right: 5,
                  bottom: 0,
                  left: -30,
                }}
              >
                <CartesianGrid stroke="#cacaca" strokeDasharray="3 3" />
                <XAxis type="number" axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" tick={<CustomImg />} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" minPointSize={2} barSize={20} radius={[0, 20, 20, 0]}>
                  {chartData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  )
}

export default DeviceCharts
