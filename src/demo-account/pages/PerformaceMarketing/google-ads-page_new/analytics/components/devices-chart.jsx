import React, { useEffect, useState } from 'react';
import { formatCash, formatMoney, handleMultiSelectChange, isArrayValid } from '../../../../../../helper';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../../../../components/select';
import ReactApexChart from 'react-apexcharts';
import { GetDevices } from '../../data';
const DevicesData = () => {
  const [campaignChart, setCampaignChart] = useState(null);
  const [loading, setLoading] = useState(false);

  const [line, setLine] = useState([
    { value: 'conversion_value', label: "Conversion Val." },
    { value: 'interactions', label: "Interactions" },
    { value: 'conversions', label: "Conversion" },
    { value: 'cost', label: "Cost" },
    { value: 'avg_cpc', label: "Avg. CPC" }
  ]);

  useEffect(() => {
    ManageListStatus(GetDevices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ManageListStatus = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (
        item?.impressions > 0 ||
        item?.clicks > 0 ||
        item?.conversions > 0 ||
        item?.conversions_value > 0 ||
        item?.cost > 0 ||
        item?.cost_per_conversion > 0 ||
        item?.avg_cpc > 0 ||
        item?.ctr > 0 ||
        item?.roas > 0 ||
        item?.interactions > 0 ||
        item?.interaction_rate > 0
      ) {
        filterdList.push(item);
      }
    }

    if (filterdList.length > 0) {
      const topList = filterdList.sort((a, b) => b?.impressions - a?.impressions || b?.clicks - a?.clicks || b?.conversions - a?.conversions || b?.conversions_value - a?.conversions_value || b?.cost - a?.cost || b?.cost_per_conversion - a?.cost_per_conversion || b?.avg_cpc - a?.avg_cpc || b?.ctr - a?.ctr || b?.roas - a?.roas || b?.interactions - a?.interactions || b?.interaction_rate - a?.interaction_rate).slice(0, 10);
      setCampaignChart(topList);
    } else {
      setCampaignChart([]);
    }
  }

  const chartdata = [
    { value: 'impressions', label: "Impressions" },
    { value: 'clicks', label: "Clicks" },
    { value: 'conversions', label: "Conversion" },
    { value: 'conversion_value', label: "Conversion Val." },
    { value: 'cost', label: "Cost" },
    { value: 'cost_per_conversion', label: "Cost Conversion" },
    { value: 'avg_cpc', label: "Avg. CPC" },
    { value: 'ctr', label: "CTR" },
    { value: 'roas', label: "Roas" },
    { value: 'interactions', label: "Interactions" },
    { value: 'interaction_rate', label: "Interactions Rate" }
  ]


  const chartDate = {
    series: [
      {
        name: 'Conversion',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.conversions ?? 0),
        show: line?.find((item) => item?.value === 'conversions') ? true : false
      },
      {
        name: 'Impressions',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.impressions ?? 0),
        show: line?.find((item) => item?.value === 'impressions') ? true : false
      }, {
        name: 'Clicks',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.clicks ?? 0),
        show: line?.find((item) => item?.value === 'clicks') ? true : false
      },
      {
        name: 'Conversion Val.',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.conversion_value ?? 0),
        show: line?.find((item) => item?.value === 'conversion_value') ? true : false
      }, {
        name: 'Cost',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.cost ?? 0),
        show: line?.find((item) => item?.value === 'cost') ? true : false
      }, {
        name: 'Cost Conversion',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.cost_per_conversion ?? 0),
        show: line?.find((item) => item?.value === 'cost_per_conversion') ? true : false
      }, {
        name: 'Avg. CPC',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.avg_cpc ?? 0),
        show: line?.find((item) => item?.value === 'avg_cpc') ? true : false
      }, {
        name: 'CTR',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.ctr ?? 0),
        show: line?.find((item) => item?.value === 'ctr') ? true : false
      }, {
        name: 'Roas',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.roas ?? 0),
        show: line?.find((item) => item?.value === 'roas') ? true : false
      }, {
        name: 'Interactions',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.interactions ?? 0),
        show: line?.find((item) => item?.value === 'interactions') ? true : false
      }, {
        name: 'Interactions Rate',
        type: 'column',
        data: isArrayValid(campaignChart)?.map((ele) => ele?.interaction_rate ?? 0),
        show: line?.find((item) => item?.value === 'interaction_rate') ? true : false
      }
    ],
    options: {
      chart: {
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        },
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
        borderColor: '#cacaca',
        strokeDashArray: 3,
        xaxis: {
          lines: {
            opacity: 1,
            show: true
          }
        },
        show: true,
        padding: { top: 0, bottom: -10 },
      },
      legend: {
        show: false
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 1,
        colors: ['transparent']
      },
      xaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        categories: isArrayValid(campaignChart)?.map((ele) => ele?.device),
        tickPlacement: 'between',
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          formatter: function (value) {
            return formatCash(value);
          }
        },
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatMoney(value);
          }
        }
      },
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      responsive: [
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 250
            },
            plotOptions: {
              bar: {
                borderRadius: 3,
                columnWidth: '10px',
              },
            },
          },
        }
      ]
    },
  };

  const handleChange = (selected) => {
    handleMultiSelectChange(line, selected, setLine);
  };

  return (
    <div className='card-body'>
      <div className='select-chart-dropdown'>
        <SearchSelect
          options={chartdata || []}
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value}
          value={line}
          isMulti
          placeholder="Select Status"
          onChange={handleChange}
          formatOptionLabel={(chartdata) => (
            <div className="item-name">
              {chartdata?.label}
            </div>
          )}
          closeMenuOnSelect={false}
        />
      </div>
      {loading ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
        <div id="chart" className='chart-list-wrapper'>
          <ReactApexChart options={chartDate?.options} series={chartDate?.series?.filter((ele) => ele?.show)} height={350} />
        </div>
      </>}
    </div>
  )
}

export default DevicesData
