import Chart from "react-apexcharts";

const SingleStackedBarChart = ({ chartSeries }) => {
  const series = chartSeries ?? [
    {
      name: "Informational",
      data: [336],
    },
    {
      name: "Local",
      data: [135],
    },
    {
      name: "Navigational",
      data: [155],
    },
    {
      name: "Commercial",
      data: [155],
    },
  ];

  const options = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "100%", // Adjust bar height
      },
    },
    tooltip: {
      enabled: true,
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        return `
            <div style="background: white; padding: 10px; border-radius: 5px; box-shadow: 0px 0px 5px rgba(0,0,0,0.2);">
              <span style="color: ${w.globals.colors[seriesIndex]}">● ${w.config.series[seriesIndex].name}</span>:<strong > ${series[seriesIndex][dataPointIndex]}</strong>
            </div>
          `;
      },
    },
    colors: ["#59A14F", "#E15759", "#5C45E0", "#F06F2F"], // Custom colors
    xaxis: {
      categories: [""], // Single row
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
      dataLabels: {
        total: {
          enabled: false, // ✅ Hides numbers on the bar
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    yaxis: { show: false },
    // grid: { show: false },
    legend: { show: false },
    grid: {
      show: false,
      padding: {
        left: -10, // Shift bars left
        right: 0,
      },
    },
  };

  return (
    // <div style={{position:"relative" }}>
    <Chart
      options={options}
      series={series}
      type="bar"
      width={"100%"}
      height="60"
    />
    // </div>
  );
};

export default SingleStackedBarChart;
