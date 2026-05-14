import TooltipCR from "../Common/TooltipCR";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { getPercentage } from "../utils/common";
const BrandedNonBrandedChart = ({
  icon,
  title,
  brandedNonBrandedData,
  tooltipText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  showViewDetailsBtn = true,
}) => {
 
  const series = [
    {
      name: "Branded",
      value: brandedNonBrandedData?.branded,
    },
    {
      name: "Non-Branded",
      value: brandedNonBrandedData?.nonBranded,
    },
  ];
  const colors = ["#7E7CEA", "#FFAE4C"];
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <span className="label-value">{`${payload[0]?.name} : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };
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
          {showViewDetailsBtn && (
            <div className="ml-2">
              <TooltipCR
                values={tooltipText}
                icons={<i className="ri-information-line text-2xl "></i>}
              />
            </div>
          )}
        </div>
      </div>
      <div className="cr-chart-container">
        <div className="cr-chart-and-details-wrapper">
          <div className="">
            <ResponsiveContainer width={250} height={250}>
              <PieChart>
                <Pie
                  data={series}
                  innerRadius={35}
                  fill="#F3F3F3"
                  paddingAngle={2}
                  dataKey="value"
                  // cornerRadius={10}
                >
                  {series?.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors?.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="cr-details">
            <div className="cr-item">
              <div className="flex gap-2 items-center">
                <span className="cr-dot cr-branded"></span>
                <span className="cr-label">Branded:</span>
              </div>
              <div className="flex gap-2 items-center justify-between">
                <span className="cr-percentage">
                  {brandedNonBrandedData?.branded
                    ? getPercentage(
                        brandedNonBrandedData?.branded,
                        brandedNonBrandedData?.branded +
                          brandedNonBrandedData?.nonBranded,
                        0
                      ) + "%"
                    : "0%"}
                </span>
                <span className="cr-keywords">
                  by {brandedNonBrandedData?.branded ?? ""} keywords
                </span>
              </div>
            </div>
            <div className="cr-item ">
              <div className="flex gap-2 items-center">
                <span className="cr-dot cr-non-branded"></span>
                <span className="cr-label">Non-Branded:</span>
              </div>
              <div className="flex gap-2 items-center justify-between">
                <span className="cr-percentage">
                  {brandedNonBrandedData?.nonBranded
                    ? getPercentage(
                        brandedNonBrandedData?.nonBranded,
                        brandedNonBrandedData?.branded +
                          brandedNonBrandedData?.nonBranded,
                        0
                      ) + "%"
                    : "0%"}
                </span>
                <span className="cr-keywords">
                  by {brandedNonBrandedData?.nonBranded ?? ""} keywords
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandedNonBrandedChart;
