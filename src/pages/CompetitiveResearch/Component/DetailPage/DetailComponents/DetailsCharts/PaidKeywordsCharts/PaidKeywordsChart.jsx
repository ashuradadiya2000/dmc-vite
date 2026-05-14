import Chart from "react-apexcharts";

const PaidKeywordsChart = () => {
  const options = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "30%",
        // borderRadius: 5,
        // borderRadiusApplication: "end", // 'around', 'end'
        // borderRadiusWhenStacked: "last", // 'all', 'last'
      },
    },
    colors: ["#2E2AFF", "#E49522"], // Blue for positive, Orange for negative
    dataLabels: { enabled: false },
    grid: { show: false }, // Remove all grid lines
    xaxis: {
      categories: ["Feb 1", "Feb 3", "Feb 5", "Feb 7", "Feb 9", "Feb 11", "Feb 13", "Feb 15"],
      labels: {
        style: { fontSize: "12px", fontWeight: "bold", colors: "#3f4553" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        formatter: (value) => Math.abs(value),
        style: { fontSize: "12px", fontWeight: "medium", colors: "#3f4553" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
      crosshairs: {
        position: "back", // Keeps the zero-axis line
        stroke: { color: "#000", width: 1 }, // Black line at 0-axis
      },
    },
    annotations: {
      yaxis: [
        {
          y: 0,
          borderColor: "#C6C6C6", // Color of the 0-axis line
          strokeDashArray: 0, // Solid line
          width: "100%",
        },
      ],
    },
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      markers: { width: 12, height: 12 },
      labels: { colors: "#000" },
    },
  };


  const series = [
    { name: "New Keyword", data: [50, 45, 48, 52, 30, 44, 53, 38] },
    { name: "Lost Keyword", data: [-20, -22, -25, -23, -18, -20, -25, -21] },
  ];

  return (
    <div className="stacked-bar-chart-container">
      <Chart options={options} series={series} type="bar" height={300} />
    </div>
  );
};

export default PaidKeywordsChart;
