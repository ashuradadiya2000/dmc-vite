import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import ToolTipCustom from '../../../../../../components/tooltip';
import Chart from "react-apexcharts";
const BestPerformingChart = () => {
  const bestData = [
    { name: "www.abc.com/services", value: 300, color: "#94CFC1" },
    { name: "www.abc.com/services", value: 400, color: "#FFE6D1" },
    { name: "www.abc.com/services", value: 500, color: "#E59294" },
    { name: "www.demo.com/home", value: 800, color: "#C5D5E0" },
    { name: "www.demo.com/home-demo", value: 700, color: "#E0D7C5" },
  ];

  const underData = [
    { name: "www.abc.com/services", value: 600, color: "#C23A22" },
    { name: "www.abc.com/services", value: 400, color: "#FF6663" },
    { name: "www.abc.com/services", value: 300, color: "#FDAAAA" },
    { name: "www.demo.com/home", value: 700, color: "#E54C38" },
    { name: "www.demo.com/home-demo", value: 700, color: "#F8858B" },
  ];
  const RADIAN = Math.PI / 180;

  const renderCustomLabel = (props) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);

    // Ensure the path starts exactly at the outer edge of the pie
    const sx = cx + outerRadius * cos;
    const sy = cy + outerRadius * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    let ey = my; // Default label position

    // 🔹 Push label upwards if it's near the bottom
    if (ey > cy + outerRadius * 0.7) {
      ey -= 30; // Move label higher
    }

    const textAnchor = cos >= 0 ? "start" : "end";

    return (
      <g>
        <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius} startAngle={startAngle} endAngle={endAngle} fill={fill} />
        <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" strokeWidth={2} />
        <circle cx={ex} cy={ey} r={5} fill={fill} stroke="none" />
        <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 20} dy={-18} fontWeight={500} textAnchor={textAnchor} fill="#4DA4DF"> {payload?.name} </text>
        <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 20} textAnchor={textAnchor} fill="#000000">{`Click: ${value}`}</text>
        <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 20} dy={18} textAnchor={textAnchor} fill="#000000">
          {`Click Growth: ${(percent * 100).toFixed(2)}%`}
        </text>
      </g>
    );
  };



  return (
    <div className='section-block'>
      <div className='row core-web-block g-4'>
        <div className='col-md-6'>
          <div className='card title-card-body'>
            <div className='table-title-wrapper mb-2'>
              <h5>Best Performing Pages<ToolTipCustom values='Best Performing Pages' icons={<i className="ri-information-line"></i>} /> </h5>
              <button className='btn btn-sm btn-primary'>View more</button>
            </div>
            <div className='card-body p-0'>
              <ResponsiveContainer width="100%" aspect={2.3}>
                <PieChart>
                  <Pie
                    data={bestData}
                    cx="50%"
                    cy="50%"
                    innerRadius="50%"
                    outerRadius="80%"
                    paddingAngle={3}
                    cornerRadius={10}
                    dataKey="value"
                    labelLine={false}
                    label={renderCustomLabel}
                  >
                    {bestData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className='col-md-6'>
          <div className='card title-card-body'>
            <div className='table-title-wrapper mb-2'>
              <h5>Under Performing Pages<ToolTipCustom values='Under Performing Pages' icons={<i className="ri-information-line"></i>} /> </h5>
              <button className='btn btn-sm btn-primary'>View more</button>
            </div>
            <div className='card-body p-0'>
              <ResponsiveContainer width="100%" aspect={2.3}>
                <PieChart>
                  <Pie
                    data={underData}
                    cx="50%"
                    cy="50%"
                    innerRadius="50%"
                    outerRadius="80%"
                    paddingAngle={3}
                    cornerRadius={10}
                    dataKey="value"
                    labelLine={false}
                    label={renderCustomLabel}
                  >
                    {underData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BestPerformingChart
