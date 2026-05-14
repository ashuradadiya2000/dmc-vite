import ReactApexChart from "react-apexcharts";
import { formatCash } from "../../../../../../../helper";

const CrKeywordsLineBarChart = ({ allDataList, colorMapping }) => {

  const options = {
    chart: {
      height: 350,
      stacked: true,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            position: "bottom",
            offsetX: -10,
            offsetY: 0,
          },
          plotOptions: {
            bar: {
              columnWidth: "20px",
              borderRadius: 2,
            },
          },
        },
      },
    ],

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50px",
        borderRadius: 5,
        borderRadiusApplication: "end", // 'around', 'end'
        borderRadiusWhenStacked: "last",
      },
    },
    xaxis: {
      categories: allDataList?.categories,
    },
    yaxis: {
      forceNiceScale: true,
      labels: {
        formatter: (value) => formatCash(value),
      },
    },
    legend: {
      show: false,
    },
    fill: {
      opacity: 1,
    },
    colors: colorMapping,
    markers: {
      size: 6,
      colors: ["#5AD681"],
      strokeColors: "#fff",
      strokeWidth: 2,
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      borderColor: "#e7e7e7",
      row: {
        colors: ["transparent", "transparent"],
        opacity: 0.5,
      },
    },
  };

  return (
    <>
      <ReactApexChart
        options={options}
        series={allDataList?.series}
        type="bar"
        height={350}
      />
    </>
  );
};

export default CrKeywordsLineBarChart;
