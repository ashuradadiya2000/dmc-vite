import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import TooltipCR from "../Common/TooltipCR";
import {  formatSnakeToCapitalize } from "../utils/common";
import { FaArrowDown } from "react-icons/fa6";
// import "./HorizontalStackedChart.css"; // Import styles

const HorizontalStackedChart = ({
  icon,
  title,
  chartData,
  showViewDetailsBtn = true,
}) => {
  const [selectValue, setSelectValue] = useState("branded");
  const [chartDataUpdated, setChartDataUpdated] = useState([]);
  const [viewMore, setViewMore] = useState(!showViewDetailsBtn ? true : false);
  const [stackedData, setStackedData] = useState({
    categoriesData: [],
    seriesData: [],
  });
  const [stackedDataMapped, setStackedDataMapped] = useState({
    categoriesData: [],
    seriesData: [],
  });
  useEffect(() => {
    const categoriesData =
      Object.keys(chartData??{})?.map(formatSnakeToCapitalize) ?? [];

    const seriesData = Object.values(chartData??{}) ?? [];
    setStackedData({
      categoriesData,
      seriesData,
    });
  }, [chartData]);
  const updateStackedMappedData = () => {
    setStackedDataMapped({
      categoriesData: viewMore
        ? stackedData.categoriesData
        : stackedData.categoriesData?.slice(0, 4),
      seriesData: viewMore
        ? stackedData.seriesData
        : stackedData.seriesData?.slice(0, 4),
    });
  };
  useEffect(() => {
    updateStackedMappedData();
  }, [viewMore, stackedData]);

  const chartOptions = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    colors: ["#3022AC", "#FFCC25"], // Blue (Valid) & Yellow (Invalid)
    // plotOptions: {
    //   bar: {
    //     horizontal: true,
    //     barHeight: "50%", // Adjust for thinner bars
    //     borderRadius: 10,
    //     borderRadiusApplication: 'end', // 'around', 'end'
    //     borderRadiusWhenStacked: 'last', // 'all', 'last'

    //   },
    // },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 2,
        barHeight: "50%",
        borderRadiusApplication: "around", // 'around', 'end'
        borderRadiusWhenStacked: "all", // 'all', 'last'
        //   dataLabels: {
        //     total: {
        //       enabled: true,
        //       style: {
        //         fontSize: '13px',
        //         fontWeight: 900
        //       }
        //     }
        //   }
      },
    },
    dataLabels: {
      enabled: true,
      //  position: 'top', // Try 'top' for horizontal bars to position at start
      // textAnchor: 'end',
      //  textAnchor: 'middle', // Align to left
    },
    grid: {
      // borderColor: "#E5E5E5",
      xaxis: {
        lines: {
          show: true, // hide vertical grid
        },
      },
      yaxis: {
        lines: {
          show: false, // show horizontal dashed lines
        },
      },
      strokeDashArray: 4, // make lines dashed
    },
    // legend: {
    //   position: "top",
    //   horizontalAlign: "right",
    //   markers: { width: 12, height: 12, radius: 12 },
    // },
    // legend: {
    //   position: "top", // Adjust position as needed (e.g., "bottom", "right")
    //   horizontalAlign: "right", // Align to left
    //   fontSize: "16px", // Match the font size
    //   fontWeight: 500,
    //   markers: {
    //     width: 12, // Adjust size to match the dot size
    //     height: 12,
    //     radius: 100, // Makes it a circle
    //     shape: "circle",
    //   },
    //   itemMargin: {
    //     horizontal: 10, // Space between legend items
    //     vertical: 10,
    //   },
    //   labels: {
    //     colors: "#4A4A4A", // Dark gray text
    //     useSeriesColors: false, // Ensures consistent text color
    //   },
    // },

    // xaxis: {
    //   categories: ["Breadcrumbs", "FAQ", "Review Snippet", "Sitelink Checkbox"],
    //   labels: {
    //     style: { colors: "#888", fontSize: "12px" },
    //   },
    // },
    xaxis: {
      categories: stackedDataMapped?.categoriesData ?? [
        "Breadcrumbs",
        "FAQ",
        "Review Snippet",
        "Sitelink Checkbox",
      ],
      labels: {
        textAnchor: "start", // Align to left

        style: {
          colors: "#888",
          fontSize: "12px",
          textTransform: "capitalize",
        },
      },
      min: 0, // Ensure the axis starts at 0
      max: 150,
      tickAmount: 6, // Controls the number of intervals (150 / 25 = 6)
    },

    yaxis: {
      //   labels: { style: { fontSize: "14px" } },
    },
    // tooltip: {
    //   custom: function ({ series, seriesIndex, dataPointIndex, w }) {
    //     const category = w.globals.labels[dataPointIndex]; // Category name
    //     const value = series[seriesIndex][dataPointIndex]; // Data value

    //     return `
    //       <div class="horizontal-bar-custom-tooltip">
    //         <strong>${category}</strong><br/>
    //         <span class="horizontal-bar-tooltip-label">Keyword:</span>
    //         <span class="horizontal-bar-tooltip-value">${value} <span class="horizontal-bar-arrow-up">↑</span></span>
    //         <div class="horizontal-bar-tooltip-arrow"></div>
    //       </div>
    //     `;
    //   },
    // },
    tooltip: {
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const category = w.globals.labels[dataPointIndex]; // Category name
        const value = series[seriesIndex][dataPointIndex]; // Data value
        const seriesName = w.globals.seriesNames[seriesIndex]; // Get "Valid" or "Invalid"
        // <span class="horizontal-bar-tooltip-label">${seriesName}:</span>
        // <span class="horizontal-bar-tooltip-value">${value} <span class="horizontal-bar-arrow-up">↑</span></span>
        return `
            <div class="horizontal-bar-custom-tooltip">
              <strong>${category}</strong><br/>
              <span class="horizontal-bar-tooltip-value" style={{color:"#3022AC"}}>${value} <span 
            </div>
          `;
      },
    },

    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: {
            bar: { barHeight: "40%" },
          },
          xaxis: {
            labels: { rotate: -45 },
          },
        },
      },
    ],
  };

  const chartSeries = [
    { name: "", data: stackedDataMapped?.seriesData ?? [105, 20, 10, 0] }, // Yellow
    // { name: "Invalid", data: [105, 20, 10, 0] }, // Yellow
  ];

  return (
    <div className="organic-keywords-container ">
      <div className="cr-improvments-in-website">
        <div className="header-left">
          {icon && (
            <img
              src={icon}
              alt="icon"
              className="chart-icon"
              style={{ width: "35px", height: "35px" }}
            />
          )}

          <span className="title">{title}</span>
          {showViewDetailsBtn && (
            <div className="ml-2">
              <TooltipCR
                values="SERP Features are special results like featured snippets, knowledge panels, or local packs that appear above or alongside standard search results. Our tools help identify which SERP features your competitors are winning and where your opportunities lie to capture similar placements."
                icons={<i className="ri-information-line text-2xl "></i>}
              />
            </div>
          )}
        </div>
        {/* <BrandedList
          value={selectValue ?? ""}
          onChange={(obj) => {
            setSelectValue(obj);
          }}
        /> */}
      </div>
      <div className="horizontal-bar-chart-container">
        {viewMore ? (
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="bar"
            width="100%"
          />
        ) : (
          <Chart
            options={chartOptions}
            series={chartSeries}
            type="bar"
            width="100%"
            height={"300px"}
            // height={"100%"}
          />
        )}
      </div>
      <div className="flex justify-center">
        {showViewDetailsBtn && (
          <button
            className={`primary-small-btn-outline rounded-xl `}
            type="button"
            // onClick={viewDetailsFunc}
            onClick={() => {
              updateStackedMappedData();
              setViewMore((prev) => !prev);
            }}
          >
            View {viewMore ? "less" : "more"} SERP features{" "}
            <FaArrowDown className={`${viewMore ? "rotate180" : ""}`} />
          </button>
        )}
      </div>
    </div>
  );
};

export default HorizontalStackedChart;
