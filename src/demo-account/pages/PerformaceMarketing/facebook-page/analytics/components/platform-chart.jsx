import React, { useEffect, useState } from "react";
import SearchSelect from "../../../../../../components/select";
import { formatCash, isArrayValid } from "../../../../../../helper";
import ReactApexChart from "react-apexcharts";

// src/staticData.js
const staticCampaignsGraph = {
  pf: {
    All: {
      instagram: {
        Click: 5200,
        Cost_per_Link_Click: 4.98,
        Cpc: 4.72,
        Ctr: 0.73,
        Impressions: 719700,
        Link_Click_Ctr: 0.69,
        Link_Clicks: 5000,
        Reach: 595200,
        Spend: 24700,
      },
    },
    desktop: {
      instagram: {
        Click: 1500, 
        Cost_per_Link_Click: 5.50, 
        Cpc: 3.50, 
        Ctr: 0.75, 
        Impressions: 12000,
        Link_Click_Ctr: 0.60, 
        Link_Clicks: 8000, 
        Reach: 90000, 
        Spend: 4500,
      },
    },
    mobile_app: {
      instagram: {
        Click: 2000, 
        Cost_per_Link_Click: 3.00,
        Cpc: 2.50, 
        Ctr: 0.85,
        Impressions: 15000, 
        Link_Click_Ctr: 0.75, 
        Link_Clicks: 12000, 
        Reach: 11000, 
        Spend: 3000, 
      },
    },
    mobile_web: {
      instagram: {
        Click: 250,
        Cost_per_Link_Click: 4.00, 
        Cpc: 2.80, 
        Ctr: 0.90, 
        Impressions: 1800, 
        Link_Click_Ctr: 0.80, 
        Link_Clicks: 150,
        Reach: 1200,
        Spend: 400, 
      },
    },
  },
};

const PlatFormChartData = () => {
  const [chartData, setChartData] = useState({});
  const [selectPlatformList, setSelectPlatformList] = useState(null);
  const [selectDevices, setSelectDevices] = useState({});
  const devicesList = Object.entries(chartData)?.map(([name, values]) => {
    return {
      value: name,
      label: name?.replaceAll("_", " "),
    };
  });
  useEffect(() => {
    setChartData(staticCampaignsGraph.pf)
  }, []);
  useEffect(() => {
    const devicesList = Object.entries(chartData).map(([name, values]) => ({
      value: name,
      label: name.replaceAll("_", " "),
    }));

    if (devicesList.length > 0) {
      setSelectDevices(devicesList[0]);
    }
  }, [chartData]);

  const currentList = Object.entries(chartData).map(([name, values]) => ({
    name,
    items: values,
  }));

  const platformDataList = currentList.map((obj) => ({
    ...obj,
    items: Object.entries(obj.items).map(([name, values]) => ({
      name,
      ...values,
    })),
  }));

  useEffect(() => {
    const selectedPlatform = platformDataList.find(
      (item) => item.name === selectDevices.value
    );
    if (selectedPlatform) {
      setSelectPlatformList(selectedPlatform);
    }
  }, [selectDevices]);

  const statusList = platformDataList[0]?.items[0]
    ? Object.keys(platformDataList[0]?.items[0])
        .map((key) => {
          if (key !== "name") {
            return {
              value: key,
              label: key.replaceAll("_", " "),
            };
          }
        })
        .filter((item) => item !== undefined)
    : [];

  const [selectValue1, setSelectValue1] = useState({ label: "", value: "" });
  const [selectValue2, setSelectValue2] = useState({ label: "", value: "" });

  useEffect(() => {
    if (statusList.length > 0) {
      setSelectValue1(statusList[0]);
      setSelectValue2(statusList[1]);
    }
  }, [chartData]);

  const chartDataList = {
    series: [
      {
        name: selectValue1.label,
        data: selectPlatformList?.items?.map(
          (ele) => ele[selectValue1.value] ?? 0
        ),
      },
      {
        name: selectValue2.label,
        data: selectPlatformList?.items?.map(
          (ele) => ele[selectValue2.value] ?? 0
        ),
      },
    ],
    options: {
      chart: {
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      plotOptions: {
        bar: {
          columnWidth: "18px",
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
        },
      },
      stroke: {
        width: 4,
        colors: ["transparent"],
      },

      xaxis: {
        tickPlacement: "between",
        categories: isArrayValid(selectPlatformList?.items)?.map((ele) =>
          ele?.name?.replaceAll("_", " ")
        ),
        labels: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
      },
      yaxis: [
        {
          seriesName: selectValue1 && selectValue1?.label,
          axisBorder: {
            show: true,
            color: "#5bd982",
          },
          min: 0,
          labels: {
            style: {
              colors: "#5bd982",
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
        {
          seriesName: selectValue2 && selectValue2?.label,
          opposite: true,
          axisBorder: {
            show: true,
            color: "#1cb7b4",
          },
          min: 0,
          labels: {
            style: {
              colors: "#1cb7b4",
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            },
          },
        },
      ],
      dataLabels: {
        enabled: false,
      },
      grid: {
        yaxis: {
          lines: {
            show: false,
          },
        },
      },
      legend: {
        show: false,
      },
      fill: {
        opacity: 1,
      },
      tooltip: {
        shared: false,
        x: {
          formatter: function (val) {
            return val;
          },
        },
        y: {
          formatter: function (value) {
            return formatCash(value);
          },
        },
      },
      colors: ["#5bd982", "#1cb7b4"],
      responsive: [
        {
          breakpoint: 992,
          options: {
            chart: {
              height: 200,
            },
            xaxis: {
              labels: {
                formatter: function (value) {
                  return value;
                },
              },
              tickAmount: 2,
            },
            yaxis: {
              labels: {
                formatter: function (value) {
                  return formatCash(value);
                },
              },
            },
            plotOptions: {
              bar: {
                borderRadius: 5,
                borderRadiusApplication: "end",
                borderRadiusWhenStacked: "last",
                horizontal: false,
                columnWidth: "12px",
              },
            },
          },
        },
      ],
    },
  };
  const renderDevicesImage = (value) => {
    if (value === "desktop") {
      return (
        <img
          src={require(`../../../../../../assets/images/desktop-device.png`)}
          alt=""
        />
      );
    } else if (value === "mobile_app") {
      return (
        <img
          src={require(`../../../../../../assets/images/mobile-device.png`)}
          alt=""
        />
      );
    }
    return null;
  };

  return (
    <>
      {selectPlatformList?.items?.length > 0 ? (
        <div className="meta-progressbar-block">
          <div className="row g-3">
            <div className="col-sm-4">
              <div className="select-network-dropdown text-capitalize">
                <SearchSelect
                  options={statusList || []}
                  getOptionLabel={(opt) => opt.label}
                  getOptionValue={(opt) => opt.value}
                  value={selectValue1}
                  placeholder="Select Status"
                  onChange={(val) => setSelectValue1(val)}
                  formatOptionLabel={(statusList) => (
                    <div className="item-name">
                      {statusList?.label && (
                        <span
                          className="status-box"
                          style={{ "--bg-color": "#5bd982" }}
                        ></span>
                      )}
                      <span className="title-name">{statusList?.label}</span>
                    </div>
                  )}
                  maxMenuHeight={185}
                />
              </div>
            </div>
            <div className="col-sm-4">
              <div className="select-network-dropdown text-capitalize">
                <SearchSelect
                  options={statusList || []}
                  getOptionLabel={(opt) => opt.label}
                  getOptionValue={(opt) => opt.value}
                  value={selectValue2}
                  placeholder="Select Status"
                  onChange={(val) => setSelectValue2(val)}
                  formatOptionLabel={(statusList) => (
                    <div className="item-name">
                      {statusList?.label && (
                        <span
                          className="status-box"
                          style={{ "--bg-color": "#1cb7b4" }}
                        ></span>
                      )}
                      <span className="title-name">{statusList?.label}</span>
                    </div>
                  )}
                  maxMenuHeight={185}
                />
              </div>
            </div>
            <div className="col-sm-4">
              <div className="select-network-dropdown device-dropdown text-capitalize">
                <SearchSelect
                  options={devicesList || []}
                  getOptionLabel={(opt) => opt.label}
                  getOptionValue={(opt) => opt.value}
                  value={selectDevices}
                  placeholder="Select Status"
                  onChange={(val) => setSelectDevices(val)}
                  formatOptionLabel={(devicesList) => (
                    <div
                      className={`item-name ${
                        devicesList?.value === selectDevices?.value
                          ? "active"
                          : ""
                      }`}
                    >
                      <span>{devicesList?.label}</span>
                      {renderDevicesImage(devicesList?.value)}
                    </div>
                  )}
                  isSearchable={false}
                  maxMenuHeight={185}
                />
              </div>
            </div>
          </div>
          <ReactApexChart
            options={chartDataList?.options}
            series={chartDataList?.series}
            type="bar"
            height={330}
          />
        </div>
      ) : (
        <div className="page-loading">
          <h6>No results found</h6>
        </div>
      )}
    </>
  );
};

export default PlatFormChartData;
