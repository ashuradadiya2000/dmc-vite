import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, Tooltip, AreaChart, Area, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { chartAxis } from '../../../../../../helper/chart.helper';
import { useParams } from 'react-router-dom';
import { Collapse, Spinner, Tab, Tabs } from 'react-bootstrap';
import { PositionChartData, SerpPositionChart } from '../../../../../../services/keyword-ranking';
import AverageChartlist from './AverageChart';
import TrafficChartList from './TrafficChart';
import TopChartList from './TopChart';
import SerpChartData from './SerpCharts';
import { formatCash, isArrayValid, SerpCustomImg } from '../../../../../../helper';
import ToolTipCustom from '../../../../../../components/tooltip';
import { toast } from 'react-toastify';
import ToggleButtonGroups from '../../../../../../components/ToggleButtonGroup';
import { chartDataList, chartSerpFeature } from '../../../data';

const PositionsCharts = () => {
  const { id } = useParams();
  const { start, end, customlist, custom } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const [positionschartData, setPositionschartData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [timeRange, setTimeRange] = useState("current");
  const [averageCount, setAverageCount] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);
  const [topLoading, setTopLoading] = useState(false);
  const [currentPositions, setCurrentPositions] = useState('1,10');
  const [activeTab, setActiveTab] = useState('average');
  const positionsValue = currentPositions?.split(",");
  const chartActive = localStorage.getItem('chart_active');
  const [open, setOpen] = useState(chartActive);

  useEffect(() => {
    chartSerpFeature?.serpChart?.forEach((ele, i) => {
      ele['xkey'] = chartAxis[ele['label']];
    });
    let obj = {
      ...chartSerpFeature,
    };
    setPositionschartData(obj);
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [chartSerpFeature]);

  useEffect(() => {
    setChartData(chartDataList);
    const obj = {
      avgChart: chartDataList?.avgPosChart?.slice(-1)[0],
      trafficChart: chartDataList?.trafficForecastChart?.slice(-1)[0],
      topChart: chartDataList?.topPosChart?.slice(-1)[0],
    }
    setAverageCount(obj);
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [chartDataList]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{payload[0]?.payload?.label.replaceAll('_', ' ')}</p>
          <span className="label-value">{`Total : ${payload[0]?.value}`}</span>
        </div>
      );
    }
    return null;
  };

  const topPositionsTimes = [
    { label: "Current", value: "current" },
    { label: "7D", value: "week" },
    { label: "1M", value: "1-month" },
    { label: "3M", value: "3-month" },
    { label: "6M", value: "6-month" },
    { label: "1Y", value: "1-year" },
    { label: "2Y", value: "2-year" }
  ];

  const topPositions = [
    { label: "Top 1", value: '1,1' },
    { label: "Top 3", value: '1,3' },
    { label: "Top 5", value: '1,5' },
    { label: "Top 10", value: '1,10' },
    { label: "Top 20", value: '1,20' },
    { label: "Top 30", value: '1,30' },
  ];

  useEffect(() => {
    if (chartActive) {
      setOpen(chartActive);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartActive]);
  const onChangeTab = (e) => {
    setActiveTab(e);
    if (open === e) {
      setOpen(null);
      localStorage.removeItem('chart_active');
    } else {
      setOpen(e);
      localStorage.setItem('chart_active', e);
    }
  }

  const onCollapseTab = (key) => {
    if (open === key) {
      setOpen(null);
      localStorage.removeItem('chart_active');
    } else {
      setOpen(key);
      localStorage.setItem('chart_active', key);
    }
  }
  return (
    <>
      <div className='chat-wrapper'>
        {activeTab !== "serpfeatures" ?
          <>
            {open &&
              <div className='time-range-block'>
                <div className='group-position-block'>
                  <ToggleButtonGroups
                    type="radio"
                    name="top-position-time"
                    className="positionstime-btn"
                    defaultValue="current"
                    list={topPositionsTimes}
                    value={timeRange}
                  // onChange={getChartTimeRange}
                  />
                </div>
                {activeTab === "top10" ?
                  <ToggleButtonGroups
                    type="radio"
                    name="top-position"
                    className="positionstime-btn"
                    defaultValue={'1,10'}
                    list={topPositions}
                    value={currentPositions}
                    checked='1,10'
                  // onChange={getChartTop10}
                  /> : ''}
              </div>
            }
          </>
          : ''}
        <Tabs
          defaultActiveKey="average"
          transition={false}
          className='chat-card'
          onSelect={onChangeTab}
        >
          <Tab eventKey="average" className='chat-data' title={
            <div className="card">
              {chartLoading ? <div className='center-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <h6>Average Positions <ToolTipCustom values="This calculates the average ranking of queries over a selected time period by dividing the sum of all rankings by the total number of queries." /></h6>
                <h4>{averageCount?.avgChart?.average_position}</h4>
                <ResponsiveContainer width="100%" height={100}>
                  <AreaChart
                    width={345}
                    height={100}
                    data={chartData?.avgPosChart}
                    margin={{
                      top: 2,
                      right: 0,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <defs>
                      <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                        <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="average_position" stroke="#9d3fd5" strokeWidth={1} fill="url(#rose)" />
                  </AreaChart>
                </ResponsiveContainer>
              </>}
            </div>
          }
          >
            <Collapse in={open == "average"} timeout={300} className='inner-card'>
              <div id="chart-collapse">
                {chartLoading ? <div className='chart-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                  <AverageChartlist
                    chartData={chartData}
                  />
                </>}
              </div>
            </Collapse>
            <button onClick={() => onCollapseTab('average')} aria-expanded={open} className='arrow-button'><i className="ri-arrow-down-s-line"></i></button>
          </Tab>
          <Tab eventKey="traffic" className='chat-data' title={
            <div className="card">
              {chartLoading ? <div className='center-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <h6>Traffic Forecast <ToolTipCustom values="Want to know how keywords can drive loads of traffic to your website? Check out Traffic Forecast for all the in-depth details!" /></h6>
                <h4>{formatCash(averageCount?.trafficChart?.traffic_forecast)}</h4>
                <ResponsiveContainer width="100%" height={100}>
                  <AreaChart
                    data={chartData?.trafficForecastChart}
                    width={345}
                    height={100}
                    margin={{
                      top: 2,
                      right: 0,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <defs>
                      <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                        <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="traffic_forecast" stroke="#9d3fd5" strokeWidth={1} fill="url(#rose)" />
                  </AreaChart>
                </ResponsiveContainer>
              </>}
            </div>
          }>
            <Collapse in={open == "traffic"} timeout={300} className='inner-card'>
              <div id="chart-collapse">
                {chartLoading ? <div className='chart-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                  <TrafficChartList
                    chartData={chartData}
                  />
                </>}
              </div>
            </Collapse>
            <button onClick={() => onCollapseTab('traffic')} aria-expanded={open} className='arrow-button'><i className="ri-arrow-down-s-line"></i></button>
          </Tab>
          <Tab eventKey="top10" className='chat-data' title={
            <div className="card">
              {chartLoading || topLoading ? <div className='center-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <h6>% in Top {positionsValue[1]} <ToolTipCustom values={`This shows the percentage of search queries that are ranking in the top ${positionsValue[1]}!`} /></h6>
                <h4>{averageCount?.topChart?.[`in_top_${positionsValue[1]}`]}</h4>
                <ResponsiveContainer width="100%" height={100}>
                  <AreaChart
                    width={345}
                    height={100}
                    data={chartData?.topPosChart}
                    margin={{
                      top: 2,
                      right: 0,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <defs>
                      <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                        <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey={`in_top_${positionsValue[1]}`} stroke="#9d3fd5" strokeWidth={1} fill="url(#rose)" />
                  </AreaChart>
                </ResponsiveContainer>
              </>}
            </div>
          }>
            <Collapse in={open == "top10"} timeout={300} className='inner-card'>
              <div id="chart-collapse">
                {chartLoading ? <div className='chart-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                  <TopChartList
                    chartData={chartData}
                    positionsValue={positionsValue}
                  />
                </>}
              </div>
            </Collapse>
            <button onClick={() => onCollapseTab('top10')} aria-expanded={open} className='arrow-button'><i className="ri-arrow-down-s-line"></i></button>
          </Tab>
          <Tab eventKey="serpfeatures" className='chat-data' title={
            <div className="card">
              {chartLoading ? <div className='center-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <h6>SERP Features <ToolTipCustom values="SERP features are special elements that appear in search engine results pages, providing users with quick and relevant information." /></h6>
                <h4>{positionschartData?.serpTotal}</h4>
                <ResponsiveContainer width="100%" height={100}>
                  <BarChart
                    width={345}
                    height={100}
                    data={positionschartData?.serpChart}
                    barSize={12}
                    margin={{
                      top: 0,
                      right: 0,
                      left: 0,
                      bottom: -5,
                    }}
                  >
                    <XAxis dataKey="xkey" tick={<SerpCustomImg width="16" />} />
                    <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                    <Bar
                      dataKey="count"
                      fill="#45025e"
                      background={{ fill: '#eee' }}
                      radius={[10, 10, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </>}
            </div>
          }>
            <Collapse in={open == "serpfeatures"} timeout={300} className='inner-card'>
              <div id="chart-collapse">
                {chartLoading ? <div className='chart-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                  <SerpChartData positionschartData={positionschartData} />
                </>}
              </div>
            </Collapse>
            <button onClick={() => onCollapseTab('serpfeatures')} aria-expanded={open} className='arrow-button'><i className="ri-arrow-down-s-line"></i></button>
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default PositionsCharts;
