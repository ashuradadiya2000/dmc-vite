import Chart from "react-apexcharts";
import TooltipCR from "../../../../Common/TooltipCR";

const PaidCompetitorsTabChart = ({ icon, title }) => {
  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "25%",
        borderRadius: 15, // Rounded bars
        distributed: true,
      },
    },
    colors: [
      "#2D023D",
      "#2D023D",
      "#2D023D",
      "#2D023D",
      "#5AD681",
      "#2D023D",
      "#2D023D",
    ],
    xaxis: {
      categories: [
        "ebay.com",
        "amazon.com",
        "myntra.com",
        "Flipkart.com",
        "Semrush.com",
        "Alys.com",
        "SERanking.com",
      ],
      title: {
        text: "Number of keywords",
        style: {
          fontSize: "12px",
          fontWeight: "medium",
          color: "#666",
        },
        offsetX: 0, // Adjust this to move it closer/farther from the Y-axis
        offsetY: 0, // Adjust to fine-tune the vertical alignment
      },
      labels: {
        style: { fontSize: "12px", colors: "#666" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      title: {
        text: "Paid Search Traffic (IN)",
        style: {
          fontSize: "12px",
          fontWeight: "medium",
          color: "#666",
        },
        offsetX: 0, // Adjust this to move it closer/farther from the Y-axis
        offsetY: 0, // Adjust to fine-tune the vertical alignment
      },
      labels: {
        formatter: (value) =>
          `${value >= 1000000 ? value / 1000000 + "M" : value / 1000 + "k"}`,
        style: { fontSize: "12px", colors: "#666" },
      },
      min: 0,
      max: 1000000,
      tickAmount: 2,
    },
    grid: {
      borderColor: "#E5E5E5",
      strokeDashArray: 4,
    },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
    legend: {
      show: false,
    },
  };

  const series = [
    {
      name: "Paid Search Traffic",
      data: [600000, 900000, 300000, 250000, 800000, 400000, 500000],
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
      <Chart
        options={options}
        series={series}
        type="bar"
        width={"100%"}
        height={250}
      />
    </div>
  );
};

export default PaidCompetitorsTabChart;
