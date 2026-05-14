import React, { useEffect, useState } from 'react';
import { formatCash, isArrayValid } from '../../../../../../helper';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import ReactApexChart from 'react-apexcharts';
import OverViewStatusData from './overview-chart-status';
import AgeChart from './age-chart';
import staticData from '../../json/overview-chart-data.json'; // Import static data

const OverViewData = ({accountId, loadingGraph, campaignsGraph, selectChartStatus, dateList }) => {
  const [campaignChart, setCampaignChart] = useState([]);
  const [campaignChartData, setCampaignChartData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Set static data instead of calling the API
    ManageListStatus(staticData);
    GroupList(staticData);
  }, [dateList, accountId]);

  const GroupList = (list) => {
    const filterdList = list.filter(item => (
      item?.clicks > 0 || item?.cost_per_link_clicks > 0 || item?.cpc > 0 ||
      item?.cpm > 0 || item?.cpp > 0 || item?.ctr > 0 || item?.impressions > 0 ||
      item?.link_clicks > 0 || item?.reach > 0 || item?.spend > 0
    ));
    const sortArray = filterdList.sort((a, b) => new Date(a?.date_start) - new Date(b?.date_start));
    setCampaignChart(sortArray);
  }

  const calculateSum = (list, property) => {
    return list.reduce((acc, cur) => acc + (cur[property] ?? 0), 0);
  };

  const ManageListStatus = (list) => {
    const ctrSum = calculateSum(list, 'ctr') / list.length;
    const obj = {
      account_currency: list[0]?.account_currency,
      clicks: calculateSum(list, 'clicks'),
      cost_per_link_clicks: calculateSum(list, 'cost_per_link_clicks'),
      cpc: calculateSum(list, 'cpc'),
      cpp: calculateSum(list, 'cpp'),
      ctr: ctrSum,
      impressions: calculateSum(list, 'impressions'),
      link_clicks: calculateSum(list, 'link_clicks'),
      reach: calculateSum(list, 'reach'),
      spend: calculateSum(list, 'spend'),
    };
    setCampaignChartData([obj]);
  }

  const [line1, setLine1] = useState({ label: 'CTR', value: 'ctr' });
  const [line2, setLine2] = useState({ label: 'Link Clicks', value: 'link_clicks' });
  const [line3, setLine3] = useState({ label: 'Impressions', value: 'impressions' });
  const [line4, setLine4] = useState({ label: 'Spend', value: 'spend' });

  const maxCTR = 100; // Maximum value for CTR (percentages typically range from 0 to 100)
  const maxLinkClicks = Math.max(...campaignChart.map(ele => ele.link_clicks));
  const maxImpressions = Math.max(...campaignChart.map(ele => ele.impressions));
  const maxSpend = Math.max(...campaignChart.map(ele => ele.spend));
  
  const chartDate = {
    series: [
      {
        name: line1.label ?? "CTR",
        type: 'line', // Assuming CTR is displayed as a line
        data: isArrayValid(campaignChart)?.map((ele) => ele[line1.value] ?? 0),
      },
      {
        name: line2.label ?? 'Link Clicks',
        type: 'column', // Assuming Link Clicks are displayed as a column
        data: isArrayValid(campaignChart)?.map((ele) => ele[line2.value] ?? 0),
      },
      {
        name: line3.label ?? 'Impressions',
        type: 'column', // Assuming Impressions are displayed as a column
        data: isArrayValid(campaignChart)?.map((ele) => ele[line3.value] ?? 0),
      },
      {
        name: line4.label ?? 'Spend',
        type: 'column', // Assuming Spend is displayed as a column
        data: isArrayValid(campaignChart)?.map((ele) => ele[line4.value] ?? 0),
      }
    ],
    options: {
      chart: {
        height: 420,
        type: 'bar',
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      stroke: {
        show: true,
        width: ['2', '4', '4', '4'],
        colors: ['#0015a7', 'transparent', 'transparent', 'transparent'],
      },
      plotOptions: {
        bar: { columnWidth: '18px', horizontal: false, borderRadius: 6 },
      },
      markers: {
        size: 5,
        hover: { size: 6 },
      },
      grid: { padding: { bottom: 0 } },
      fill: { opacity: 1 },
      xaxis: {
        categories: isArrayValid(campaignChart)?.map((ele) => moment(ele?.date_start).format('MMM YYYY')),
        labels: { show: true },
        axisTicks: { show: true },
        tickPlacement: campaignChart.length > 1 ? 'between' : 'on',
        tickAmount: 4,
      },
      yaxis: [
        {
          title: { text: 'CTR (%)', style: { color: '#0015a7' } },
          axisBorder: { show: true, color: '#0015a7' },
          labels: {
            style: { colors: '#0015a7' },
            formatter: (value) => {
              return value.toFixed(1) + '%'; // Format CTR as percentage
            },
          },
          min: 0,
          max: maxCTR, // Set maximum for CTR
        },
        {
          title: { text: 'Link Clicks', style: { color: '#385af9' } },
          axisBorder: { show: true, color: '#385af9' },
          labels: {
            style: { colors: '#385af9' },
            formatter: (value) => formatCash(value), // Format Link Clicks as cash
          },
          min: 0,
          max: maxLinkClicks + (maxLinkClicks * 0.1), // Adding 10% buffer
          opposite: true, // Position this Y-axis on the right
        },
        {
          title: { text: 'Impressions', style: { color: '#10aef1' } },
          axisBorder: { show: true, color: '#10aef1' },
          labels: {
            style: { colors: '#10aef1' },
            formatter: (value) => formatCash(value), // Format Impressions as cash
          },
          min: 0,
          max: maxImpressions + (maxImpressions * 0.1), // Adding 10% buffer
        },
        {
          title: { text: 'Spend', style: { color: '#93bde1' } },
          axisBorder: { show: true, color: '#93bde1' },
          labels: {
            style: { colors: '#93bde1' },
            formatter: (value) => formatCash(value), // Format Spend as cash
          },
          min: 0,
          max: maxSpend + (maxSpend * 0.1), // Adding 10% buffer
          opposite: true, // Position this Y-axis on the right
        },
      ],
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter: (value, { seriesIndex }) => {
            // Format tooltip based on series
            if (seriesIndex === 0) { // CTR
              return `${value.toFixed(1)}%`; // Format CTR as percentage
            } else {
              return formatCash(value); // Format Link Clicks, Impressions, and Spend as cash
            }
          },
        },
      },
      colors: ['#0015a7', '#385af9', '#10aef1', '#93bde1'],
    },
  };
  

  return (
    <>
      <OverViewStatusData
        campaignChartData={campaignChartData}
        line1={line1}
        setLine1={setLine1}
        line2={line2}
        setLine2={setLine2}
        line3={line3}
        setLine3={setLine3}
        line4={line4}
        setLine4={setLine4}
        loading={loading}
      />
      <div className='row g-3 mb-3'>
        <div className='col-xl-8'>
          <div className='mb-0 card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>ACCOUNT OVERVIEW</h6>
            </div>
            <div className='card-body p-3'>
              {campaignChart?.length > 0 ? (
                <div id="chart" className='chart-list-wrapper'>
                  <ReactApexChart options={chartDate?.options} series={chartDate?.series} height={400} />
                </div>
              ) : (
                <div className='page-loading'><h6>No results found</h6></div>
              )}
            </div>
          </div>
        </div>
        <div className='col-xl-4'>
          <div className='mb-0 card'>
            <div className='title-text text-capitalize'>
              <h6 className='mb-0 text-uppercase'>Audience Demographics</h6>
            </div>
            <div className='card-body p-3'>
              <AgeChart campaignsGraph={campaignsGraph} loadingData={loadingGraph} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OverViewData;
