import { useEffect, useState } from 'react'
import { IncomeIcons, LostRevenueIcon, NewLostRevenueIcons, NewRevenueIcon, RecurringRevenueIcon, } from '../../../components/icons/icons'
import { formatMoney, formatPercentage, isArrayValid, LoadingMessage } from '../../../helper';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ProgressBar } from 'react-bootstrap';
import AgencyNewDateRangePicker from '../datepicker/agency-datepicker';
import { RevenueStatus } from '../defultdata';

export const RevenueOverview = ({ data, handleOnClick, loading, dateList, dateRange, customDate, handleModalShow, setSelectedDate }) => {
  const [cardData, setCardData] = useState("");
  const [chartData, setChartData] = useState([]);

  const colors = {
    monthlyRecRevenue: '#009950',
    newRevenue: '#8F29E7',
    lostRevenue: '#E10404',
  };

  useEffect(() => {
    if (data) {
      const currentList = data && Object.entries(data)?.map(([label, value]) => {
        return {
          label,
          value: parseInt(value) ?? 0,
          color: colors[label]
        };
      });
      const filterdList = [];
      for (const item of currentList) {
        if (item?.value > 0) {
          filterdList?.push(item)
        }
      }
      setChartData(filterdList)
      setCardData({
        totalRevenue: (parseInt(data?.monthlyRecRevenue ?? 0)) + (parseInt(data?.newRevenue ?? 0)),
        ...data
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const fullName = RevenueStatus?.find(el => el?.value === payload[0]?.payload?.label)
      return (
        <div className="default-tooltip">
          <span className="label-value" style={{ "--color": payload[0]?.payload?.fill }}>
            {`${fullName?.label} :`} <strong>{formatMoney(payload[0]?.value)}</strong>
          </span>
        </div>
      );
    }
    return null;
  };

  const RevenueItem = [
    {
      key: "recurring",
      mainKey: "monthlyRecRevenue",
      title: "Monthly Recurring Revenue",
      value: cardData?.monthlyRecRevenue,
      icon: <RecurringRevenueIcon />,
      bgColor: "#E8FFF2",
      color: "#009950",
    },
    {
      key: "onboard",
      mainKey: "newRevenue",
      title: "New Revenue",
      value: cardData?.newRevenue,
      icon: <NewRevenueIcon />,
      bgColor: "#F4E8FF",
      color: "#8F29E7",
    },
    {
      key: "paused",
      mainKey: "lostRevenue",
      title: "Lost Revenue",
      value: cardData?.lostRevenue,
      icon: <LostRevenueIcon />,
      bgColor: "#FFEEEE",
      color: "#E10404",
    },
  ];
  return (
    <>
      <div className='card card-body revenue-card-block'>
        <div className='title-block'>
          <div className='icons'><IncomeIcons /></div><span className='icons-title'>Revenue</span>
          <AgencyNewDateRangePicker
            className="ms-auto"
            value={dateList}
            dateRange={dateRange}
            customSelectDate={customDate}
            callback={(start, end) => {
              setSelectedDate(prev => ({
                ...prev,
                revenue_overview: { start, end }
              }));
              handleOnClick({ start, end }, 'revenue_overview')
            }}
          />
        </div>
        {loading ? <LoadingMessage /> : <>
          <div className='chart-total-revenue'>
            {cardData?.totalRevenue > 0 ? <ResponsiveContainer width={130} height={130}>
              <PieChart>
                <Pie
                  data={chartData || []}
                  innerRadius={28}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={chartData?.length === 1 ? 0 : 1}
                  cornerRadius={chartData?.length === 1 ? 0 : 5}
                >
                  {(chartData || [])?.map((entry, index) => {
                    return (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    )
                  })}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer> : ''}
            <div className="total-revenue-info">
              <p>Total Revenue</p>
              <h3>₹{cardData?.totalRevenue ? formatMoney(cardData?.totalRevenue) : 0}</h3>
            </div>
          </div>
          <div className='revenue-items-list'>
            {isArrayValid(RevenueItem)?.map((item, index) => {
              return (
                <div className='revenue-item' onClick={() => handleModalShow('revenue_overview', item?.key)} key={index} style={{ "--bgcolor": item?.bgColor, "--color": item?.color, "--iconcolor": item?.color + '17' }}>
                  <div className='revenue-icon'>{item?.icon}</div>
                  <div>
                    <div className='revenue-title-text'>{item?.title}</div>
                    <h4>₹{item?.value ? formatMoney(item?.value) : 0}</h4>
                  </div>
                </div>
              )
            })}
          </div>
        </>}
      </div>
    </>
  )
}

export const NewVsLostRevenueProgress = ({ data, handleOnClick, loading, dateList, dateRange, customDate, handleModalShow, setSelectedDate }) => {
  const newRevenue = data?.newRevenue ?? 0;
  const lostRevenue = data?.lostRevenue ?? 0;
  const revenueSum = newRevenue + lostRevenue;

  const progressData = [
    {
      key: "onboard",
      label: "New Revenue",
      progress: revenueSum > 0 ? (newRevenue * 100) / revenueSum : 0,
      color: "#8F29E7",
    },
    {
      key: "paused",
      label: "Lost Revenue",
      progress: revenueSum > 0 ? (lostRevenue * 100) / revenueSum : 0,
      color: "#E10404",
    },
  ];

  return (
    <div className='card card-body new-lost-revenue-progress'>
      <div className='title-block'>
        <div className='icons'><NewLostRevenueIcons /></div><span className='icons-title'>New vs Lost Revenue</span>
        <AgencyNewDateRangePicker
          className="ms-auto"
          value={dateList}
          dateRange={dateRange}
          customSelectDate={customDate}
          callback={(start, end) => {
            setSelectedDate(prev => ({
              ...prev,
              revenue_new_lost: { start, end }
            }));
            handleOnClick({ start, end }, 'revenue_new_lost')
          }}
        />
      </div>
      {loading ? <LoadingMessage /> : <>
        <div className="agency-progress-bar">
          <div className='progress-block'>
            <ProgressBar>
              {isArrayValid(progressData)?.map((item, index) => {
                const isFirstComplete = progressData[0]?.progress === 100;
                const progress = Number(item?.progress);
                return (
                  item?.progress ? <ProgressBar onClick={() => handleModalShow('revenue_new_lost', item?.key)} now={formatPercentage(progress)} className={!isFirstComplete && item?.progress !== 100 ? 'is-shape' : ''} key={index} style={{ "--bgcolor": item?.color }} label={`${formatPercentage(progress)}%`} /> : ''
                )
              })}
            </ProgressBar>
          </div>
          <div className="progressbar-legend">
            {isArrayValid(progressData)?.map((item, index) => (
              <div key={index} className="progressbar-legend-series" style={{ '--bg-color': item?.color }}>
                <span className="progressbar-legend-marker"></span>
                <span className="progressbar-legend-text" onClick={() => handleModalShow('revenue_new_lost', item?.key)}>{item?.label}</span>
                <span className="progressbar-legend-value">{formatPercentage(item?.progress)}%</span>
              </div>
            ))}
          </div>
        </div>
      </>}
    </div>
  )
}

