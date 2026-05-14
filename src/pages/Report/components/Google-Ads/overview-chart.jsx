import { formatCash, formatMoney, isArrayValid, periodDataList } from '../../../../helper';
import getSymbolFromCurrency from 'currency-symbol-map';
import moment from 'moment';
import ReactApexChart from 'react-apexcharts';
import { PlaneGreenIcons, PlaneRedIcons } from '../../../../components/icons/icons';
import { isVisible } from '../../data';
import useMediaQuery from '../../../../helper/useMediaQuery';

const OverviewChartData = ({ data, currentItem, selectChartStatus }) => {
  const googleCurrency = data?.gAdsCurrency ? data?.gAdsCurrency : '';
  const tabsList = currentItem?.tabs?.length > 0 ? currentItem?.tabs : [];
  const isMobile = useMediaQuery(768);

  const chartsData = data?.gAdsOvrData && Object.entries(data?.gAdsOvrData)?.map(([date_label, values]) => {
    return {
      date_label,
      ...values
    };
  });

  const colors = ['#1a73e8', '#d93025', '#f9ab00', '#1e8e3e'];

  const chartDataList = {
    series: isArrayValid(tabsList)?.map((line, index) => ({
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
      stroke: { width: [2, 2, 2, 2] },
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
        labels: {
          // rotate: 0,
          show: true
        },
        tickPlacement: 'between',
        axisTicks: { show: true },
        tickAmount: 5,
      },
      yaxis: isArrayValid(tabsList)?.map((line, index) => {
        const isVisibleTab = isVisible(currentItem?.tabs, line?.value);
        const isPercentage = index === 2;

        return {
          seriesName: line?.label,
          show: (index >= 2 && !isMobile) || isVisibleTab,
          opposite: index >= 2,
          min: 0,
          axisTicks: { show: true },
          axisBorder: {
            show: true,
            color: colors[index] || '#000', // fallback color
          },
          labels: {
            style: { colors: colors[index] || '#000' },
            formatter: (value) =>
              formatCash(isPercentage ? value?.toFixed(2) : Math.round(value)),
          },
        };
      }),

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

  const selectPeriodDate = periodDataList?.find(el => el?.value === currentItem?.time_period);

  const LineCountItem = ({ line, color, googleCurrency, data }) => {
    if (!line) return null;

    const { label, value } = line;

    // Get current & previous values with fallback to impressions
    const current = data?.gAdsOvrTotal?.[value] ?? data?.gAdsOvrTotal?.impressions ?? 0;
    const previous = data?.gAdsOvrPreTotal?.[value] ?? data?.gAdsOvrPreTotal?.impressions ?? 0;

    // Helper: format currency
    const formatCurrency = (num) =>
      `${getSymbolFromCurrency(googleCurrency)}${formatMoney(num.toFixed(2))}`;

    // Helper: format based on type
    const formatValue = (num) => {
      if (num == null) return 0;
      if (value === "ctr") return `${num.toFixed(2)}%`;
      if (["cpc", "cost", "cost_per_conv"].includes(value)) return formatCurrency(num);
      if (value === "clicks") return num;
      return formatCash(num.toFixed(2));
    };

    return (
      <div
        className={`count-item${value ? "" : " is_defult"}`}
        style={{ "--bgcolor": value ? color : "#ffffff" }}
      >
        <div className="chart-item-title">{label}</div>

        {/* Previous Period */}
        <h6 className="mb-3">
          {formatValue(previous)}
          <small>
            {moment(selectPeriodDate?.preStartDate).format("DD/MM/YY")} -{" "}
            {moment(selectPeriodDate?.preEndDate).format("DD/MM/YY")}
          </small>
        </h6>

        {/* Current Period */}
        <h6>
          {formatValue(current)}
          <DifferenceCount
            currentValue={current}
            compareValue={previous}
            selectValue={label}
          />
          <small>
            {moment(selectPeriodDate?.startDate).format("DD/MM/YY")} -{" "}
            {moment(selectPeriodDate?.endDate).format("DD/MM/YY")}
          </small>
        </h6>
      </div>
    );
  };


  const cardBoxData = isArrayValid(tabsList)?.map((line, index) => ({
    line,
    color: colors[index],
    index: index + 1,
  }));

  return (
    <div className='card-body'>
      {googleCurrency ?
        chartsData?.length > 0 ? <>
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
          <div id="chart" className='chart-list-wrapper'>
            <ReactApexChart
              options={chartDataList?.options}
              series={chartDataList?.series?.filter((ele) => ele?.show)}
              height={400}
            />
          </div>
        </>
          : <div className='page-loading'><h6>No Data Found</h6></div> : <div className='no-connected-project'>This project is not connect with Google ADS.</div>}
    </div>
  )
}

export default OverviewChartData
