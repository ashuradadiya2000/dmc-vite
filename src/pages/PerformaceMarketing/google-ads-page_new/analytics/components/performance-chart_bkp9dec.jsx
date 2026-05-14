import { useEffect, useState } from 'react';
import { formatCash, formatMoney, isArrayValid } from '../../../../../helper';
import SearchSelect from '../../../../../components/select';
import getSymbolFromCurrency from 'currency-symbol-map';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import useMediaQuery from '../../../../../helper/useMediaQuery';
import { PlaneGreenIcons, PlaneRedIcons } from '../../../../../components/icons';
const PerformanceData = ({ selectChartStatus, loadingData, campaignDataList, compareCampaignData }) => {
  const [campaignChart, setCampaignChart] = useState([]);
  const [campaignChartData, setCampaignChartData] = useState([]);
  const googleCurrency = localStorage.getItem('g_ads_currency');

  useEffect(() => {
    if (campaignDataList) {
      ManageListStatus(campaignDataList);
      GroupList(campaignDataList);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [campaignDataList])

  const GroupList = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.impressions > 0 || item?.clicks > 0 || item?.conversions > 0 || item?.conversions_value > 0 || item?.cost > 0 || item?.cost_per_conversion > 0 || item?.avg_cpc > 0 || item?.ctr > 0 || item?.roas > 0 || item?.interactions > 0 || item?.interaction_rate > 0) {
        filterdList?.push(item)
      }
    }
    if (selectChartStatus === "ALL_TIME") {
      setCampaignChart(filterdList);
    } else {
      if (filterdList && filterdList?.length > 0) {
        const arr = JSON.parse(JSON.stringify(filterdList))
        const groups = {}
        const countArr = []
        for (const item of arr) {
          const filterArr = arr?.filter((ele) => ele?.date == item?.date)
          groups[item?.date] = filterArr;
        }
        var index = 0
        for (const key in groups) {
          if (Object.hasOwnProperty.call(groups, key)) {
            const element = groups[key];
            let obj = {
              date_label: element[0]?.date,
              impressions: element?.reduce((acc, cur) => acc + (cur?.impressions ?? 0), 0),
              clicks: element?.reduce((acc, cur) => acc + (cur?.clicks ?? 0), 0),
              conv: element?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0),
              conv_value: element?.reduce((acc, cur) => acc + (cur?.conv_value ?? 0), 0),
              cost: element?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0),
              cost_per_conv: element?.reduce((acc, cur) => acc + (cur?.cost_per_conv ?? 0), 0),
              cpm: element?.reduce((acc, cur) => acc + (cur?.cpm ?? 0), 0),
              cpc: element?.reduce((acc, cur) => acc + (cur?.cpc ?? 0), 0),
              ctr: element?.reduce((acc, cur) => acc + (cur?.ctr ?? 0), 0),
              conv_rate: element?.reduce((acc, cur) => acc + (cur?.conv_rate ?? 0), 0),
              interactions: element?.reduce((acc, cur) => acc + (cur?.interactions ?? 0), 0),
              interaction_rate: element?.reduce((acc, cur) => acc + (cur?.interaction_rate ?? 0), 0),
            };
            countArr.push(obj)
          }
          index++
        }
        const sortArray = countArr?.sort(function (a, b) {
          var dateA = a?.date_label;
          var dateB = b?.date_label;
          if (dateA < dateB) {
            return -1;
          } else if (dateA == dateB) {
            return 0;
          } else {
            return 1;
          }
        });
        setCampaignChart(sortArray);
      }
    }
  }

  const ManageListStatus = (list) => {
    const temparr = []
    const cost = list?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0);
    const conv = list?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0);
    const cost_per_conv = cost / conv;
    const obj = {
      impressions: list?.reduce((acc, cur) => acc + (cur?.impressions ?? 0), 0),
      clicks: list?.reduce((acc, cur) => acc + (cur?.clicks ?? 0), 0),
      conv: list?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0),
      conv_value: list?.reduce((acc, cur) => acc + (cur?.conv_value ?? 0), 0),
      cost: list?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0),
      cost_per_conv: cost_per_conv,
      cpm: list?.reduce((acc, cur) => acc + (cur?.cpm ?? 0), 0),
      cpc: list?.reduce((acc, cur) => acc + (cur?.cpc ?? 0), 0),
      ctr: list?.reduce((acc, cur) => acc + (cur?.ctr ?? 0), 0),
      conv_rate: list?.reduce((acc, cur) => acc + (cur?.conv_rate ?? 0), 0),
      interactions: list?.reduce((acc, cur) => acc + (cur?.interactions ?? 0), 0),
      interaction_rate: list?.reduce((acc, cur) => acc + (cur?.interaction_rate ?? 0), 0),
    }
    temparr.push(obj);
    setCampaignChartData(temparr);
  }

  const [line1, setLine1] = useState({
    label: 'Impressions',
    value: 'impressions',
  });
  const [line2, setLine2] = useState({
    label: 'Clicks',
    value: 'clicks'
  });
  const [line3, setLine3] = useState({
    label: 'Conversion',
    value: 'conv'
  });
  const [line4, setLine4] = useState({
    label: 'Cost',
    value: 'cost'
  });

  const chartdata = [
    { value: 'impressions', label: "Impressions" },
    { value: 'clicks', label: "Clicks" },
    { value: 'conv', label: "Conversion" },
    { value: 'conv_value', label: "Conversion Val." },
    { value: 'cost', label: "Cost" },
    { value: 'cost_per_conv', label: "Cost/Conv." },
    { value: 'cpm', label: "CPM" },
    { value: 'cpc', label: "CPC" },
    { value: 'ctr', label: "CTR" },
    { value: 'conv_rate', label: "Conversation Rate" },
    { value: 'interactions', label: "Interactions" },
    { value: 'interaction_rate', label: "Interactions Rate" }
  ]

  const handleChartRemove = (tab) => {
    if (tab === 1) {
      if (line1?.value) {
        setLine1({
          value: '',
          label: 'Impressions',
        })
      } else {
        setLine1({
          value: 'impressions',
          label: 'Impressions',
        })
      }
    } else if (tab === 2) {
      if (line2?.value) {
        setLine2({
          value: '',
          label: 'Clicks',
        })
      } else {
        setLine2({
          value: 'clicks',
          label: 'Clicks'
        })
      }
    } else if (tab === 3) {
      if (line3?.value) {
        setLine3({
          value: '',
          label: 'Conversion'
        })
      } else {
        setLine3({
          value: 'conv',
          label: 'Conversion'
        })
      }
    } else if (tab === 4) {
      if (line4?.value) {
        setLine4({
          value: '',
          label: 'Cost'
        })
      } else {
        setLine4({
          value: 'cost',
          label: 'Cost'
        })
      }
    }
  }

  const isMobile = useMediaQuery(768);

  const chartDataList = {
    series: [
      {
        name: line1?.label ?? "Impressions",
        type: line1?.label === "Impressions" || line1?.label === "Clicks" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line1?.value] ?? 0),
      }, {
        name: line2?.label ?? 'Clicks',
        type: line2?.label === "Impressions" || line2?.label === "Clicks" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line2?.value] ?? 0),
      }, {
        name: line3?.label ?? 'Conversion',
        type: line3?.label == "Impressions" || line3?.label == "Clicks" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line3?.value] ?? 0),
      }, {
        name: line4?.label ?? 'Cost',
        type: line4?.label == "Impressions" || line4?.label == "Clicks" ? 'line' : 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele[line4?.value] ?? 0),
      }
    ],
    options: {
      chart: {
        height: 420,
        type: 'bar',
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
      },
      markers: {
        size: 5,
        hover: {
          size: 6,
        },
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: [2, 2, 2, 2],
      },
      plotOptions: {
        bar: {
          columnWidth: '15px',
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last"
        },
      },
      grid: {
        yaxis: {
          lines: {
            show: false
          }
        }
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(Math.round(value));
          }
        },
      },
      xaxis: {
        // type: 'datetime',
        categories: isArrayValid(campaignChart)?.map((el) => {
          if (selectChartStatus === "ALL_TIME") {
            return moment(el?.start_date).format('DD MMM YYYY')
          } else {
            return moment(el?.date_label).format('DD MMM YYYY')
          }
        }),
        labels: {
          rotate: 0,
          show: true,
        },
        tickPlacement: 'between',
        axisTicks: {
          show: true,
        },
        tickAmount: 5,
      },
      yaxis: [

        {
          seriesName: line4?.label ?? 'Cost',
          opposite: true,
          show: !isMobile,
          min: 0,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#1e8e3e'
          },
          labels: {
            style: {
              colors: '#1e8e3e',
            },
            formatter: function (value) {
              return formatCash(Math.round(value));
            }
          },
        },
        {
          seriesName: line3?.label ?? 'Conversion',
          opposite: true,
          show: !isMobile,
          min: 0,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#f9ab00'
          },
          labels: {
            style: {
              colors: '#f9ab00',
            },
            formatter: function (value) {
              return formatCash(value?.toFixed(2));
            }
          },
        },
        {
          seriesName: line2?.label ?? 'Clicks',
          // opposite: true,
          show: !isMobile,
          min: 0,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#d93025'
          },
          labels: {
            style: {
              colors: '#d93025',
            },
            formatter: function (value) {
              return formatCash(Math.round(value));
            }
          },
        },
        {
          seriesName: line1?.label ?? "Impressions",
          // opposite: false,
          min: 0,
          axisTicks: {
            show: true,
          },
          axisBorder: {
            show: true,
            color: '#1a73e8'
          },
          labels: {
            style: {
              colors: '#1a73e8',
            },
            formatter: function (value) {
              return formatCash(Math.round(value));
            }
          },
        },
      ],
      legend: {
        show: false
      },
      colors: ['#1a73e8', '#d93025', '#f9ab00', '#1e8e3e'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 200,
            },
            plotOptions: {
              bar: {
                borderRadius: 2,
                columnWidth: '7px',
              },
            },
          },
        }
      ]
    },
  };

  const DifferenceCount = ({ currentValue, compareValue, selectValue }) => {
    const difference = currentValue - compareValue;
    const icon = difference > 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />;

    return (
      difference !== 0 && <sup className={`overview-difference ${difference > 0 ? 'text-green' : 'text-red'}`}>
        {difference ? icon : ''}{difference ? Math.abs(difference)?.toFixed(2) : ''}{difference ? selectValue === 'CTR' && '%' : ''}
      </sup>
    );
  };

  return (
    <div className='card-body'>
      <div className='card-title-block gads-overview'>
        <div className='chart-count-item'>
          <div className={line1?.value ? 'count-item' : 'count-item is_defult'}
            style={line1?.value ? { "--bgcolor": `#1a73e8` } : { "--bgcolor": `#ffffff` }}
            onClick={() => handleChartRemove(1)}
          >
            <div className='select-chartdropdown' onClick={(e) => e.stopPropagation()}>
              <SearchSelect
                options={chartdata || []}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={line1}
                placeholder="Select Status"
                onChange={(val) => {
                  setLine1(val)
                }}
                formatOptionLabel={(chartdata) => (
                  <div className="item-name">
                    {chartdata?.label}
                  </div>
                )}
                // isSearchable={false}
                maxMenuHeight={185}
              />
            </div>
            <h6>
              {line1?.label == "CTR" ? <>{campaignChartData?.[0]?.[line1.value]?.toFixed(2)}%</> : line1?.label == "Clicks" ? <>{campaignChartData?.[0]?.[line1.value]}</> : line1?.label == "CPC" || line1?.label == "Cost" || line1?.label == "Cost/Conv." ? <>{getSymbolFromCurrency(googleCurrency)}{formatMoney(campaignChartData?.[0]?.[line1.value]?.toFixed(2))}</> :
                <>{formatCash(campaignChartData?.[0]?.[line1.value]?.toFixed(2) ?? campaignChartData?.[0]?.impressions?.toFixed(2))}</>}
              <DifferenceCount
                currentValue={campaignChartData?.[0]?.[line1.value] ?? campaignChartData?.[0]?.impressions}
                compareValue={compareCampaignData?.[line1.value] ?? compareCampaignData?.impressions}
                selectValue={line1?.label}
              />
            </h6>

          </div>
          <div
            className={line2?.value ? 'count-item' : 'count-item is_defult'}
            style={line2?.value ? { "--bgcolor": `#d93025` } : { "--bgcolor": `#ffffff` }}
            onClick={() => handleChartRemove(2)}
          >
            <div className='select-chartdropdown' onClick={(e) => e.stopPropagation()}>
              <SearchSelect
                options={chartdata || ""}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={line2}
                placeholder="Select Status"
                onChange={(val) => {
                  setLine2(val)
                }}
                formatOptionLabel={chartdata => (
                  <div className="item-name">
                    <span>{chartdata?.label}</span>
                  </div>
                )}
                // isSearchable={false}
                maxMenuHeight={185}
              />
            </div>
            <h6>
              {line2?.label == "CTR" ? <>{campaignChartData?.[0]?.[line2.value]?.toFixed(2)}%</> : line2?.label == "Clicks" ? <>{campaignChartData?.[0]?.[line2.value] ?? campaignChartData?.[0]?.clicks}</> : line2?.label == "CPC" || line2?.label == "Cost" || line2?.label == "Cost/Conv." ? <>{getSymbolFromCurrency(googleCurrency)}{formatMoney(campaignChartData?.[0]?.[line2.value]?.toFixed(2))}</> : <>{formatCash(campaignChartData?.[0]?.[line2.value]?.toFixed(2))}</>}
              <DifferenceCount
                currentValue={campaignChartData?.[0]?.[line2.value] ?? campaignChartData?.[0]?.clicks}
                compareValue={compareCampaignData?.[line2.value] ?? compareCampaignData?.clicks}
                selectValue={line2?.label}
              />
            </h6>
          </div>
          <div
            className={line3?.value ? 'count-item' : 'count-item is_defult'}
            style={line3?.value ? { "--bgcolor": `#f9ab00` } : { "--bgcolor": `#ffffff` }}
            onClick={() => handleChartRemove(3)}
          >
            <div className='select-chartdropdown' onClick={(e) => e.stopPropagation()}>
              <SearchSelect
                options={chartdata || ""}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={line3}
                placeholder="Select Status"
                onChange={(val) => {
                  setLine3(val)
                }}
                formatOptionLabel={chartdata => (
                  <div className="item-name">
                    <span>{chartdata?.label}</span>
                  </div>
                )}
                // isSearchable={false}
                maxMenuHeight={185}
              />
            </div>
            <h6>
              {line3?.label == "CTR" ? <>{campaignChartData?.[0]?.[line3.value]?.toFixed(2)}%</> : line3?.label == "Clicks" ? <>{campaignChartData?.[0]?.[line3.value]}</> : line3?.label == "CPC" || line3?.label == "Cost" || line3?.label == "Cost/Conv." ? <>{getSymbolFromCurrency(googleCurrency)}{formatMoney(campaignChartData?.[0]?.[line3.value]?.toFixed(2))}</> : <>{formatCash(campaignChartData?.[0]?.[line3.value]?.toFixed(2) ?? campaignChartData?.[0]?.conv?.toFixed(2))}</>}
              <DifferenceCount
                currentValue={campaignChartData?.[0]?.[line3.value] ?? campaignChartData?.[0]?.conv}
                compareValue={compareCampaignData?.[line3.value] ?? compareCampaignData?.conv}
                selectValue={line3?.label}
              />
            </h6>
          </div>
          <div
            className={line4?.value ? 'count-item' : 'count-item is_defult'}
            style={line4?.value ? { "--bgcolor": `#1e8e3e` } : { "--bgcolor": `#ffffff` }}
            onClick={() => handleChartRemove(4)}
          >
            <div className='select-chartdropdown' onClick={(e) => e.stopPropagation()}>
              <SearchSelect
                options={chartdata || ""}
                getOptionLabel={(opt) => opt.label}
                getOptionValue={(opt) => opt.value}
                value={line4}
                placeholder="Select Status"
                onChange={(val) => {
                  setLine4(val)
                }}
                formatOptionLabel={chartdata => (
                  <div className="item-name">
                    <span>{chartdata?.label}</span>
                  </div>
                )}
                // isSearchable={false}
                maxMenuHeight={185}
              />
            </div>
            <h6>
              {line4?.label == "CTR" ? <>{campaignChartData?.[0]?.[line4.value]?.toFixed(2)}%</> : line4?.label == "Clicks" ? <>{campaignChartData?.[0]?.[line4.value]}</> : line4?.label == "CPC" || line4?.label == "Cost" || line4?.label == "Cost/Conv." ? <>{getSymbolFromCurrency(googleCurrency)}{formatMoney(campaignChartData?.[0]?.[line4.value]?.toFixed(2) ?? campaignChartData?.[0]?.cost?.toFixed(2))}</> : <>{formatCash(campaignChartData?.[0]?.[line4.value]?.toFixed(2) ?? campaignChartData?.[0]?.cost?.toFixed(2))}</>}
              <DifferenceCount
                currentValue={campaignChartData?.[0]?.[line4.value] ?? campaignChartData?.[0]?.cost}
                compareValue={compareCampaignData?.[line4.value] ?? compareCampaignData?.cost}
                selectValue={line4?.label}
              />
            </h6>
          </div>
        </div>
      </div>
      {loadingData ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
        {campaignDataList?.length > 0 ?
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart
              options={chartDataList?.options}
              series={chartDataList?.series}
              // ?.filter((ele) => ele?.show)
              height={400}
            />
          </div>
          : <div className='page-loading'><h6>No Data Found</h6></div>}
      </>}
    </div>
  )
}

export default PerformanceData
