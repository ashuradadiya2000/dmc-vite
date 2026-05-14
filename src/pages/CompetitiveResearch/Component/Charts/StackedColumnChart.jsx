import Chart from "react-apexcharts";
import TooltipCR from "../Common/TooltipCR";
import { formatCash } from "../../../../helper";
const StackedColumnChart = ({
  icon,
  title,
  chartData,
  showHeader = true,
  showTraffic = false,
  otherDataLoading,
  showTooltip=true,
}) => {
  const categoriesData =
    chartData?.map((item, index) => {
      return item?.domain;
    }) ?? [];
  const seriesData =
    chartData?.map((item, index) => {
      return showTraffic ? item.etv : item?.keyword_total;
    }) ?? [];
  const chartOptions = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
      className: "stacked-bar-chart",
    },
    grid: {
      borderColor: "#E5E5E5",
      strokeDashArray: 6,
    },
    colors: ["#9A2BC3", "#D9D9D9"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",

        borderRadius: 10,
        borderRadiusApplication: "end", // 'around', 'end'
        borderRadiusWhenStacked: "last", // 'all', 'last
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    xaxis: {
      categories: categoriesData ?? [
        "ebay.com",
        "amazon.com",
        "myntra.com",
        "Flipkart.com",
        "Semrush.com",
        "Alys.com",
        "SEranking.com",
      ],
      labels: { style: { colors: "#888", fontSize: "12px" } },
    },
    yaxis: {
      // min: 10000, // Start at 10k
      // max: 50000, // End at 50k
      // tickAmount: 4, // Controls number of intervals (10k, 20k, 30k, 40k, 50k)
      labels: {
        formatter: formatCash, // Format labels as 10k, 20k, etc.
        style: { colors: "#888", fontSize: "12px" },
      },
    },
    tooltip: {
      formatter: formatCash,
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const category = w.globals.labels[dataPointIndex];
        const value = series[seriesIndex][dataPointIndex];
        return `
          <div class="cr-custom-tooltip">
            <strong>${category}</strong><br/>
            ${
              showTraffic ? "Traffic" : "Keyword"
            }: <span class="cr-tooltip-value">${formatCash(value)} </span>
          </div>
        `;
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: {
            bar: { columnWidth: "50%" },
          },
          xaxis: {
            labels: { rotate: -45 },
          },
        },
      },
      {
        breakpoint: 1800,
        options: {
          plotOptions: {
            bar: { columnWidth: "40%" },
          },
        },
      },
      {
        breakpoint: 3000,
        options: {
          plotOptions: {
            bar: { columnWidth: "35%" },
          },
        },
      },
    ],
    states: {
      hover: {
        filter: {
          type: "none", // Darken effect on hover
          // value: 0.2, // Adjust intensity (higher = darker)
        },
      },
    },
  };

  const chartSeries = [
    {
      name: "",
      data: seriesData ?? [30000, 35000, 15000, 18000, 40000, 25000, 28000],
    },
    // { name: "Upper", data: [10000, 10000, 8000, 10000, 10000, 8000, 10000] },
  ];

  return (
    <div className={showHeader ? "organic-keywords-container" : ""}>
      {otherDataLoading ? (
        <div style={{ padding: "1rem" }}>
          {/* Line Chart Area */}
          <div
            className="shimmer-wrapper"
            style={{ height: "280px", width: "100%" }}
          >
            <div className="animate-pulse" />
          </div>
        </div>
      ) : (
        <>
          {/* {showHeader && ( */}
          <div className="organic-keywords-header">
            <div className="header-left">
              {showHeader && (
                <img
                  src={icon}
                  alt="icon"
                  className="chart-icon"
                  style={{ width: "35px", height: "35px" }}
                />
              )}

              <span className="title">{title}</span>
              {showHeader || showTooltip && (
                <div className="ml-2">
                  <TooltipCR
                    values="This metric highlights websites that share the most keyword overlap with you. Tools like ours let you compare keyword volume and positioning—helping you understand how aggressive your competition is in organic search."
                    icons={<i className="ri-information-line text-2xl "></i>}
                  />
                </div>
              )}
            </div>
          </div>
          {/* )} */}
          <div className="cr-bar-chart-container">
            <Chart
              options={chartOptions}
              series={chartSeries}
              type="bar"
              width="100%"
              height="350px"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StackedColumnChart;
