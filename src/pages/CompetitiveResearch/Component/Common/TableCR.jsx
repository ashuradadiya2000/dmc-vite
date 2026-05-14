import TooltipCR from "./TooltipCR";
import { checkIfPaid } from "../utils/common";
import CustomTable from "../../../../components/table";

const TableCR = ({
  icon,
  title,
  data,
  columns,
  activeTab,
  viewDetailsFunc = () => {},
  tooltipText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  showViewDetailsBtn = true,
  showTooltip = true,
  showIcon = true,
}) => {
  return (
    <div className="organic-keywords-table-container">
      <div className="organic-keywords-table-header-container">
        <div className="organic-keywords-header">
          <div className="header-left">
            {showIcon && (
              <img
                src={icon}
                alt="icon"
                className="chart-icon"
                style={{ width: "35px", height: "35px" }}
              />
            )}

            <span className="title">{title}</span>
            {showTooltip && (
              <div className="ml-2">
                <TooltipCR
                  values={tooltipText}
                  icons={<i className="ri-information-line text-2xl "></i>}
                />
              </div>
            )}
          </div>
          {showViewDetailsBtn && (
            <button
              className={` ${
                checkIfPaid(activeTab)
                  ? "primary-small-btn-custom "
                  : "primary-small-btn-outline"
              } rounded-lg `}
              type="button"
              onClick={viewDetailsFunc}
            >
              View Details
            </button>
          )}
        </div>
      </div>
      <div className="dashboard-table-wrapper">
        <div className=" cr-table">
          <CustomTable
            bootstrap4
            keyField="id"
            data={data || []}
            columns={columns}
          />
        </div>
      </div>
    </div>
  );
};

export default TableCR;
