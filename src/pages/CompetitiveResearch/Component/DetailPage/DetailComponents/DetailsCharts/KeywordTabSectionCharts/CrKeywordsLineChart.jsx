import ReactApexChart from "react-apexcharts";
const CrKeywordsLineChart = ({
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
  otherProps ={}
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
      dataLabels: {
        enabled: false,
        ...(allDataList.dataLabels ?? {}),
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
        // min: 0,
        // max: 12,
        // tickAmount: 12,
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
      tooltip: {
        ...(allDataList.tooltip ?? {}),
      },
      ...otherProps,
    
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

export default CrKeywordsLineChart;
