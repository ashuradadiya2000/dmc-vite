import { useState } from 'react';
import { formatCash, formatMoney, isArrayValid } from '../../../../helper';
import getSymbolFromCurrency from 'currency-symbol-map';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import useMediaQuery from '../../../../helper/useMediaQuery';
import { PlaneGreenIcons, PlaneRedIcons } from '../../../../components/icons';
import { isVisible } from '../../data';

const OverviewChartData = ({ data, currentItem, selectChartStatus, loading }) => {
  const googleCurrency = data?.gAdsCurrency ? data?.gAdsCurrency : '';

  const chartsData = data?.gAdsOvrData && Object.entries(data?.gAdsOvrData)?.map(([date_label, values]) => {
    return {
      date_label,
      ...values
    };
  });

  //   const tabs = currentItem?.tabs || [];
  //   const [line1, setLine1] = useState(tabs[0] || null);
  //   const [line2, setLine2] = useState(tabs[1] || null);
  //   const [line3, setLine3] = useState(tabs[2] || null);
  //   const [line4, setLine4] = useState(tabs[3] || null);

  // const [lines, setLines] = useState(tabs.slice(0, 4));
  // console.log("lines",lines);


  //   const isMobile = useMediaQuery(768);

  //   const chartDataList = {
  //     series: [
  //       {
  //         name: line1?.label,
  //         type: line1?.label === "Impressions" || line1?.label === "Clicks" ? 'line' : 'column',
  //         data: isArrayValid(chartsData)?.map((ele) => ele[line1?.value] ?? 0),
  //         show: isVisible(currentItem?.tabs, line1?.value) ? true : false,
  //       }, {
  //         name: line2?.label,
  //         type: line2?.label === "Impressions" || line2?.label === "Clicks" ? 'line' : 'column',
  //         data: isArrayValid(chartsData)?.map((ele) => ele[line2?.value] ?? 0),
  //         show: isVisible(currentItem?.tabs, line2?.value) ? true : false,

  //       }, {
  //         name: line3?.label,
  //         type: line3?.label == "Impressions" || line3?.label == "Clicks" ? 'line' : 'column',
  //         data: isArrayValid(chartsData)?.map((ele) => ele[line3?.value] ?? 0),
  //         show: isVisible(currentItem?.tabs, line3?.value) ? true : false,

  //       }, {
  //         name: line4?.label,
  //         type: line4?.label == "Impressions" || line4?.label == "Clicks" ? 'line' : 'column',
  //         data: isArrayValid(chartsData)?.map((ele) => ele[line4?.value] ?? 0),
  //         show: isVisible(currentItem?.tabs, line4?.value) ? true : false,

  //       }
  //     ],
  //     options: {
  //       chart: {
  //         height: 420,
  //         type: 'bar',
  //         toolbar: {
  //           show: false
  //         },
  //         zoom: {
  //           enabled: false
  //         },
  //       },
  //       markers: {
  //         size: 5,
  //         hover: {
  //           size: 6,
  //         },
  //       },
  //       dataLabels: {
  //         enabled: false
  //       },
  //       stroke: {
  //         width: [2, 2, 2, 2],
  //       },
  //       plotOptions: {
  //         bar: {
  //           columnWidth: '15px',
  //           horizontal: false,
  //           borderRadius: 6,
  //           borderRadiusApplication: "end",
  //           borderRadiusWhenStacked: "last"
  //         },
  //       },
  //       grid: {
  //         yaxis: {
  //           lines: {
  //             show: false
  //           }
  //         }
  //       },
  //       fill: {
  //         opacity: 1
  //       },
  //       tooltip: {
  //         y: {
  //           formatter: function (value) {
  //             return formatCash(Math.round(value));
  //           }
  //         },
  //       },
  //       xaxis: {
  //         // type: 'datetime',
  //         categories: isArrayValid(chartsData)?.map((el) => {
  //           if (selectChartStatus === "ALL_TIME") {
  //             return moment(el?.start_date).format('DD MMM YYYY')
  //           } else {
  //             return moment(el?.date_label).format('DD MMM YYYY')
  //           }
  //         }),
  //         labels: {
  //           rotate: 0,
  //           show: true,
  //         },
  //         tickPlacement: 'between',
  //         axisTicks: {
  //           show: true,
  //         },
  //         tickAmount: 5,
  //       },
  //       yaxis: [
  //         ...(line4?.value ? [{
  //           seriesName: line4?.label,
  //           opposite: true,
  //           show: !isMobile || isVisible(currentItem?.tabs, line4?.value) ? true : false,
  //           min: 0,
  //           axisTicks: {
  //             show: true,
  //           },
  //           axisBorder: {
  //             show: true,
  //             color: '#1e8e3e'
  //           },
  //           labels: {
  //             style: {
  //               colors: '#1e8e3e',
  //             },
  //             formatter: function (value) {
  //               return formatCash(Math.round(value));
  //             }
  //           },
  //         }] : []),
  //         ...(line3?.value ? [{
  //           seriesName: line3?.label,
  //           opposite: true,
  //           show: !isMobile || isVisible(currentItem?.tabs, line3?.value) ? true : false,
  //           min: 0,
  //           axisTicks: {
  //             show: true,
  //           },
  //           axisBorder: {
  //             show: true,
  //             color: '#f9ab00'
  //           },
  //           labels: {
  //             style: {
  //               colors: '#f9ab00',
  //             },
  //             formatter: function (value) {
  //               return formatCash(value?.toFixed(2));
  //             }
  //           },
  //         }] : []),
  //         ...(line2?.value ? [{
  //           seriesName: line2?.label,
  //           // opposite: true,
  //           show: !isMobile || isVisible(currentItem?.tabs, line2?.value) ? true : false,
  //           min: 0,
  //           axisTicks: {
  //             show: true,
  //           },
  //           axisBorder: {
  //             show: true,
  //             color: '#d93025'
  //           },
  //           labels: {
  //             style: {
  //               colors: '#d93025',
  //             },
  //             formatter: function (value) {
  //               return formatCash(Math.round(value));
  //             }
  //           },
  //         }] : []),
  //         ...(line1?.value ? [{
  //           seriesName: line1?.label,
  //           // opposite: false,
  //           show: isVisible(currentItem?.tabs, line1?.value) ? true : false,
  //           min: 0,
  //           axisTicks: {
  //             show: true,
  //           },
  //           axisBorder: {
  //             show: true,
  //             color: '#1a73e8'
  //           },
  //           labels: {
  //             style: {
  //               colors: '#1a73e8',
  //             },
  //             formatter: function (value) {
  //               return formatCash(Math.round(value));
  //             }
  //           },
  //         }] : []),
  //       ],
  //       legend: {
  //         show: false
  //       },
  //       colors: ['#1a73e8', '#d93025', '#f9ab00', '#1e8e3e'],
  //       responsive: [
  //         {
  //           breakpoint: 767,
  //           options: {
  //             chart: {
  //               height: 200,
  //             },
  //             plotOptions: {
  //               bar: {
  //                 borderRadius: 2,
  //                 columnWidth: '7px',
  //               },
  //             },
  //           },
  //         }
  //       ]
  //     },
  //   };

  const tabs = currentItem?.tabs || [];
  const [lines, setLines] = useState(tabs.slice(0, 4));

  const colors = ['#1a73e8', '#d93025', '#f9ab00', '#1e8e3e'];

  const chartDataList = {
    series: isArrayValid(lines)?.map((line, index) => ({
      name: line?.label || `Line ${index + 1}`,
      type: ['Impressions', 'Clicks'].includes(line?.label) ? 'line' : 'column',
      data: isArrayValid(chartsData)?.map((ele) => ele[line?.value] ?? 0),
      show: isVisible(currentItem?.tabs, line?.value),
    })),
    options: {
      chart: {
        height: 420,
        type: 'bar',
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      markers: {
        size: 5,
        hover: { size: 6 },
      },
      dataLabels: { enabled: false },
      stroke: { width: Array(lines.length).fill(2) },
      plotOptions: {
        bar: {
          columnWidth: '15px',
          horizontal: false,
          borderRadius: 6,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'last',
        },
      },
      grid: {
        yaxis: {
          lines: { show: false },
        },
      },
      fill: { opacity: 1 },
      tooltip: {
        y: {
          formatter: (value) => formatCash(Math.round(value)),
        },
      },
      xaxis: {
        categories: isArrayValid(chartsData)?.map((el) =>
          selectChartStatus === 'ALL_TIME'
            ? moment(el?.start_date).format('DD MMM YYYY')
            : moment(el?.date_label).format('DD MMM YYYY')
        ),
        labels: { rotate: 0, show: true },
        tickPlacement: 'between',
        axisTicks: { show: true },
        tickAmount: 5,
      },
      yaxis: isArrayValid(lines)?.map((line, index) => ({
        seriesName: line?.label,
        show: isVisible(currentItem?.tabs, line?.value),
        opposite: index >= 2, // line3 and line4 go to opposite side
        min: 0,
        axisTicks: { show: true },
        axisBorder: {
          show: true,
          color: colors[index],
        },
        labels: {
          style: { colors: colors[index] },
          formatter: (value) =>
            index === 2 // assuming line3 is percentage-based
              ? formatCash(value?.toFixed(2))
              : formatCash(Math.round(value)),
        },
      })),
      legend: { show: false },
      colors,
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: { height: 200 },
            plotOptions: {
              bar: {
                borderRadius: 2,
                columnWidth: '7px',
              },
            },
          },
        },
      ],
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

  const LineCountItem = ({ line, color, index, googleCurrency, data }) => {
    if (!line) return null;

    const { label, value } = line;

    const getFormattedValue = () => {
      const val = data?.gAdsOvrTotal?.[value];

      if (value === "ctr") {
        return `${val?.toFixed(2)}%`;
      }

      if (["cpc", "cost", "cost_per_conv"].includes(value)) {
        return `${getSymbolFromCurrency(googleCurrency)}${formatMoney(val?.toFixed(2))}`;
      }

      if (value === "clicks") {
        return val;
      }

      return formatCash(val?.toFixed(2) ?? data?.gAdsOvrTotal?.impressions?.toFixed(2));
    };

    const getCompareValues = () => {
      const current = data?.gAdsOvrTotal?.[value] ?? data?.gAdsOvrTotal?.impressions;
      const compare = data?.gAdsOvrPreTotal?.[value] ?? data?.gAdsOvrPreTotal?.impressions;
      return { current, compare };
    };

    const { current, compare } = getCompareValues();

    return (
      <div
        className={value ? 'count-item' : 'count-item is_defult'}
        style={{ "--bgcolor": value ? color : "#ffffff" }}
      >
        <div className="chart-item-title">{label}</div>
        <h6>
          {getFormattedValue()}
          <DifferenceCount
            currentValue={current}
            compareValue={compare}
            selectValue={label}
          />
        </h6>
      </div>
    );
  };

  const cardBoxData = isArrayValid(lines)?.map((line, index) => ({
    line,
    color: colors[index],
    index: index + 1,
  }));

  return (
    <div className='card-body'>
      {loading ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
        <div className='card-title-block gads-overview'>
          <div className='chart-count-item'>
            {isArrayValid(cardBoxData)?.map(({ line, color, index }) => (
              <LineCountItem
                key={index}
                line={line}
                color={color}
                index={index}
                googleCurrency={googleCurrency}
                data={data}
              />
            ))}
          </div>
        </div>
        {chartsData?.length > 0 ?
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart
              options={chartDataList?.options}
              series={chartDataList?.series?.filter((ele) => ele?.show)}
              height={400}
            />
          </div>
          : <div className='page-loading'><h6>No Data Found</h6></div>}
      </>}
    </div>
  )
}

export default OverviewChartData
