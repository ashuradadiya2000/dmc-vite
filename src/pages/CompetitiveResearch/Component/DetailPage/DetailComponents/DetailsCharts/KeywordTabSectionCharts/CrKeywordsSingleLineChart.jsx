import ReactApexChart from "react-apexcharts";
const CrKeywordsSingleLineChart = ({
  allDataList,
  colorMapping,
  xtickInfo = {
    min: 0,
    max: 12,
    tickAmount: 12,
  },
  ytickInfo = {
    // min: 0, // Ensure the axis starts at 0
    // max: 200,
    // tickAmount: 4,
  },
}) => {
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
      markers: {
        size: [0, 5], // Hide all markers except the one with annotation
        discrete: [
          {
            seriesIndex: 0,
            dataPointIndex: 4, // Adjust this index based on where the annotation is
            size: 6, // Marker size at annotation point
            fillColor: "#fff",
            strokeColor: "#3022AC",
          },
        ],
      },

      annotations: {
        xaxis: [
          {
            x: "May",
            borderColor: "#FF4560", // Red dashed line
            strokeDashArray: 4,
            label: {
              borderColor: "#FF4560",
              style: {
                color: "#fff",
                background: "#FF4560",
              },
              //   text: "Threshold",
            },
          },
        ],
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
            ...(allDataList.xAxis ?? {}),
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
        // min: 0, // Ensure the axis starts at 0
        // max: 200,
        // tickAmount: 4,
        ...ytickInfo,
        ...(allDataList.yaxis ?? {}),

      },
      colors: colorMapping,
      fill: {
        opacity: 1,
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

export default CrKeywordsSingleLineChart;
