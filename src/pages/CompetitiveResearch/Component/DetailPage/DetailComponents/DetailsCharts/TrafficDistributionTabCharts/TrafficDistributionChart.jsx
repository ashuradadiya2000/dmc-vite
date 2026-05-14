import { useEffect, useState } from "react";
import { Chart } from "react-google-charts";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

const TrafficProgress = ({ trafficData }) => {
  return (
    <div className="traffic-container">
      <h3>Total traffic</h3>
      {trafficData?.map((data) => (
        <div key={data.country} className="traffic-item">
          <div className="traffic-label-bar-container">
            <span>{data.country}</span>
            <span className="traffic-value">{data.value}</span>
          </div>

          <OverlayTrigger
            key="tooltip"
            overlay={
              <Tooltip className="url-tooltip custom-tooltip" id="tooltip">
                {data.percentage}%
              </Tooltip>
            }
          >
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${data.percentage}%`,
                  backgroundColor: data.color,
                }}
              />
            </div>
          </OverlayTrigger>
        </div>
      ))}
    </div>
  );
};

const TrafficDistributionChart = ({
  searchData,
  mapData = [],
  countryOptions = [],
}) => {
  const [formatedMapData, setFormatedMapData] = useState(null);
  const [formatedChartData, setFormatedChartData] = useState(null);
  const totalTrafficValue =
    searchData?.competitiveData?.organic_traffic_total &&
    Number(searchData?.competitiveData?.organic_traffic_total)?.toFixed();

  // const colors = ["#CFDFF7", "#FAEDCB", "#DBCDF0", "#C9E4DF", "#659DF0"];
  const colors = ["#023047", "#ae2012", "#f48c06", "#2ec4b6", "#333d29"];

  const data = [
    ["Country", "Traffic"],
    ["India", 300],
    ["United States", 250], // Adjusted
    ["Indonesia", 200], // Adjusted
    ["Canada", 150], // Adjusted
    ["Russia", 100], // Adjusted
  ];
  const options = {
    colorAxis: {
      // minValue: 150, // Lower bound
      // maxValue: 300, // Upper bound
      colors: colors,
    },
    datalessRegionColor: "#EAEAEA",
    defaultColor: "#F5F5F5",
    enableRegionInteractivity: true,
    legend: "none",
  };

  const trafficData = [
    { country: "India", value: 286, percentage: 40, color: "#659DF0" },
    { country: "United States", value: 286, percentage: 30, color: "#C9E4DF" },
    { country: "Indonesia", value: 286, percentage: 20, color: "#DBCDF0" },
    { country: "Canada", value: 286, percentage: 10, color: "#FAEDCB" },
    { country: "Russia", value: 286, percentage: 5, color: "#CFDFF7" },
  ];
  function getPercentage(value, total, decimalUpto = 2) {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(decimalUpto);
  }
  useEffect(() => {
    let formattedData = mapData
      ?.map((item, index) => {
        const obj = {
          country: item?.name,
          value: item?.etv && parseFloat(Number(item?.etv).toFixed()),
          percentage: getPercentage(item?.etv, totalTrafficValue),
        };
        return obj;
      })
      ?.sort((a, b) => Number(a?.value) - Number(b?.value));
    formattedData = formattedData?.map((item, index) => {
      return { ...item, color: colors[index] };
    });

    setFormatedMapData(formattedData);
    const formatedChartMapData = formattedData?.map((item) => {
      return [item?.country, item?.value];
    });
    const data = [['Country', 'Value'], ...(formatedChartMapData ?? [])];
    setFormatedChartData(data);

    return () => {};
  }, [mapData]);
  // if (!mapData ||mapData?.length === 0) {
  //   return;
  // }
  return !mapData || mapData?.length === 0 ? (
    <div className="traffic-map-container">
      <p className="title my-2 mb-4">
        Please select the countries above to generate the results
      </p>
    </div>
  ) : (
    <div className="traffic-map-container">
      <h4 className="cr-keywords-title my-2 mb-4">Traffic distribution map</h4>
      <div className="traffic-map">
        <div className="geo-chart-container">
          <Chart
            chartType="GeoChart"
            width="100%"
            height="400px"
            data={formatedChartData}
            options={options}
          />
        </div>
        <TrafficProgress trafficData={formatedMapData} />
      </div>
    </div>
  );
};

export default TrafficDistributionChart;
