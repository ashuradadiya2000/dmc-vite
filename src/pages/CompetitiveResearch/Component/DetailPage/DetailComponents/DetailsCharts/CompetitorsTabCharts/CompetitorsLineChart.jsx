import ReactApexChart from "react-apexcharts";
const CompetitorsLineChart = ({ allDataList, colorMapping }) => {
  const chartDataList = {
    options: {
      chart: {
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      grid: {
        borderColor: "#cacaca",
        strokeDashArray: 4,
      },
      stroke: {
        show: true,
        width: ["2", "2", "2"],
        curve: "smooth",
      },
      dataLabels: {
        enabled: false,
      },
      plotOptions: {
        bar: {
          columnWidth: "48px",
          borderRadius: 4,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "all",
        },
      },
      legend: {
        show: true,
        position: "bottom",
        horizontalAlign: "left",
        floating: false,
        offsetY: 10,
        offsetX: 0,
      },
      xaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },

        categories: allDataList.categories,
      },
      yaxis: {
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        labels: {
          formatter: function (value, key) {
            return value;
          },
        },
        scrollbar: {
          enabled: true,
        },
        min: 0, // Ensure the axis starts at 0
        max: 200,
        tickAmount: 4,
      },
      colors: colorMapping,
      fill: {
        opacity: 1,
      },
      
      annotations: {
        xaxis: [
          {
            x: "May",
            borderColor: "#FF4560", // Red dashed line
            strokeDashArray: 4,
          },
        ],
      },

    },
  };
  return (
    <div className="">
      <ReactApexChart
        options={chartDataList?.options}
        series={allDataList.series}
        height={300}
        width={"100%"}
      />
    </div>
  );
};

export default CompetitorsLineChart;
