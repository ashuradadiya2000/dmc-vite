import Chart from "react-apexcharts";
import TooltipCR from "../Common/TooltipCR";
const JointBarChart = ({ icon, title }) => {
  const chartOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "#fff",
    },
    legend: { show: false },
    plotOptions: {
      bar: {
        columnWidth: "100%",
        borderRadius: 5,
        distributed: false,
        borderRadiusApplication: "end", // 'around', 'end'
        borderRadiusWhenStacked: "last", // 'all', 'last'
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "12px",
        colors: ["#000"],
        fontWeight: "bold",
      },
      formatter: (val) => `${val}%`,
      offsetY: -10,
    },
    xaxis: {
      categories: ["Other", "1-10", "11-50"],
      labels: {
        style: {
          fontSize: "12px",
          fontWeight: "bold",
          colors: ["#000"],
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        formatter: (value) => `${value}%`,
        style: {
          fontSize: "12px",
          fontWeight: "semibold",
          colors: ["#000"],
        },
      },
      min: 0,
      max: 100,
      tickAmount: 2, // 0%, 50%, 100%
    },
    grid: {
      borderColor: "#E5E5E5",
      strokeDashArray: 4,
    },
    colors: ["rgba(126, 87, 194, 0.8)"], // Purple gradient
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        gradientToColors: ["rgba(126, 87, 194, 0.2)"],
        stops: [0, 100],
      },
    },
    tooltip: { enabled: false },
  };

  const chartSeries = [
    {
      name: "Percentage",
      data: [13.2, 89.3, 51.2],
    },
  ];
  const chartOptionsWrapper = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "#fff",
    },
    legend: { show: false },
    plotOptions: {
      bar: {
        columnWidth: "100%",
        borderRadius: 5,
        distributed: false,
        borderRadiusApplication: "end", // 'around', 'end'
        borderRadiusWhenStacked: "last", // 'all', 'last'
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "12px",
        colors: ["#000"],
        fontWeight: "bold",
      },
      formatter: (val) => `${val}%`,
      offsetY: -10,
    },
    xaxis: {
      categories: [],
      labels: {
        style: {
          fontSize: "12px",
          fontWeight: "bold",
          colors: ["#000"],
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
      dataLabels: {
        total: {
          enabled: false, // ✅ Hides numbers on the bar
        },
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => `${value}%`,
        style: {
          fontSize: "12px",
          fontWeight: "semibold",
          colors: ["#000"],
        },
      },
      min: 0,
      max: 100,
      tickAmount: 2, // 0%, 50%, 100%
    },
    grid: {
      borderColor: "#E5E5E5",
      strokeDashArray: 4,
      yaxis: {
        lines: {
          show: true, // Show grid lines only at y-axis labels
        },
      },
    },
    colors: ["rgba(126, 87, 194, 0.8)"], // Purple gradient
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        gradientToColors: ["rgba(126, 87, 194, 0.2)"],
        stops: [0, 100],
      },
    },
    tooltip: { enabled: false },
  };

  const chartSeriesWrapper = [
    {
      name: "Percentage",
      data: [],
    },
  ];

  return (
    <div className="organic-keywords-container">
      <div className="organic-keywords-header">
        <div className="header-left">
          <img
            src={icon}
            alt="icon"
            className="chart-icon"
            style={{ width: "35px", height: "35px" }}
          />

          <span className="title">{title}</span>
          <div className="ml-2">
            <TooltipCR
              values="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              icons={<i className="ri-information-line text-2xl "></i>}
            />
          </div>
        </div>
      </div>
      <div className="joint-bar-chart-container">
        <div className="chart-wrapper">
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="bar"
            height={300}
            width={"100%"}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <div className="medium">Position on Google SERP</div>
      </div>
    </div>
  );
};

export default JointBarChart;
