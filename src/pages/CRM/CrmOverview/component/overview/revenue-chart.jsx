import ReactApexChart from "react-apexcharts";
import { calculateSum, formatCash, formatMoney } from "../../../../../helper";
import { useState } from "react";
import SearchSelect from "../../../../../components/select";

const RevenueChart = () => {
  const [selectDateRange, setSelectDateRange] = useState({ value: "past6months", label: "Last 6 Months" });
  const [chartData, setChartData] = useState([]);

  const DateTimeData = [
    { value: "last3month", label: "Last 3 Months" },
    { value: "last6month", label: "Last 6 Months" },
    { value: "last9month", label: "Last 9 Months" },
    { value: "last12month", label: "Last 12 Months" }
  ]
  const chartDataList = {
    series: [
      {
        name: "Total Revenue",
        data: [15000, 14000, 10000, 7000, 7000, 12829, 13000, 10000], // example
      },
      {
        name: "Target Revenue",
        data: [12000, 12000, 11000, 9000, 9000, 9000, 10000, 10000],
      },
    ],
    options: {
      chart: {
        type: "line",
        height: 350,
        toolbar: { show: false },
        zoom: {
          enabled: false
        },
      },
      grid: {
        show: true,
        padding: { top: 0, bottom: -10 },
      },
      stroke: {
        width: 2,
        curve: "straight",
      },
      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug"],
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
        forceNiceScale: true,
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: false,
        },
      },
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter: (val) => `$${val?.toLocaleString()}`,
        },
      },
      colors: ["#2A5F4F", "#F4A261"],
      legend: {
        show: false,
        position: "top",
        horizontalAlign: "right",
      },
    },
  };

  // useEffect(() => {
  //   if (data) {
  //     const dataList = data?.sort((a, b) => new Date(b?.date) - new Date(a?.date));
  //     const sliceMap = {
  //       '3M': 3,
  //       '6M': 6,
  //       '12M': 12,
  //       '24M': 24,
  //     };
  //     const monthsToSlice = sliceMap[status?.key] || dataList?.length;
  //     setChartData(dataList?.slice(0, monthsToSlice));
  //   }
  // }, [data, status]);

  return (
    <div className='revenue-chart'>
      <div className='chart-title-block'>
        <h5>Revenue Over Time</h5>
        <SearchSelect
          options={DateTimeData || []}
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value}
          value={selectDateRange}
          placeholder="Select time"
          onChange={(el) => setSelectDateRange(el)}
          formatOptionLabel={(chartdata) => (
            <div className="item-name">
              {chartdata?.label}
            </div>
          )}
          maxMenuHeight={185}
          className="chart-time-range"
        />
      </div>
      <div style={{
        display: 'flex',
        gap: '2rem',
        marginBottom: '1rem',
        fontFamily: 'sans-serif'
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#005f73' }}></span>
          <div>
            <div>Total Revenue</div>
            <strong>$ {formatMoney(calculateSum(chartDataList?.series[0]?.data?.map(el => el)))}</strong>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f4a261' }}></span>
          <div>
            <div>Targeted Revenue</div>
            <strong>$ {formatMoney(calculateSum(chartDataList?.series[1]?.data?.map(el => el)))}</strong>
          </div>
        </div>
      </div>
      <ReactApexChart options={chartDataList?.options} series={chartDataList?.series} type="line" height={510} />
    </div>
  )
}

export default RevenueChart