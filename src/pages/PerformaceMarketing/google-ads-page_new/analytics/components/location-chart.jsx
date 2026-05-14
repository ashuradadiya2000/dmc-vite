import { useEffect, useState } from 'react';
import { formatCash, handleMultiSelectChange, isArrayValid } from '../../../../../helper';
import { GetLocation } from '../../../../../services/google-ads';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../../../components/select';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
const LocationData = ({ selectChartStatus, selectCustomDate, customerId, managerId, googleToken }) => {
  const [campaignChart, setCampaignChart] = useState(null);
  const [loading, setLoading] = useState(false);
  const g_ads_customer_id = localStorage.getItem('g_ads_customer_id');

  const [line, setLine] = useState([{
    label: 'Conversion',
    value: 'conversions'
  }]);

  useEffect(() => {
    if (managerId && customerId) {
      ChartCampaignsList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, g_ads_customer_id])

  const ChartCampaignsList = async () => {
    setCampaignChart([]);
    try {
      setLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetLocation(payload);
      if (status === 200) {
        if (data?.length > 0) {
          setCampaignChart(data);
          ManageListStatus(data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  const ManageListStatus = (list) => {
    const filterdList = [];
    for (const item of list) {
      if (item?.impressions > 0 || item?.clicks > 0 || item?.conversions > 0 || item?.conversions_value > 0 || item?.cost > 0 || item?.cost_per_conversion > 0 || item?.avg_cpc > 0 || item?.ctr > 0 || item?.roas > 0 || item?.interactions > 0 || item?.interaction_rate > 0) {
        filterdList?.push(item)
      }
    }
    const topList = filterdList?.sort((a, b) => (b?.impressions - a?.impressions || b?.clicks - a?.clicks || b?.conversions - a?.conversions || b?.conversions_value - a?.conversions_value || b?.cost - a?.cost || b?.cost_per_conversion - a?.cost_per_conversion || b?.avg_cpc - a?.avg_cpc || b?.ctr - a?.ctr || b?.roas - a?.roas || b?.interactions - a?.interactions || b?.interaction_rate - a.interaction_rate))
    setCampaignChart(topList && topList?.slice(0, 10));
  }
  
  const chartdata = [
    { value: 'impressions', label: "Impressions" },
    { value: 'clicks', label: "Clicks" },
    { value: 'conversions', label: "Conversion" },
    { value: 'conversions_value', label: "Conversion Val." },
    { value: 'cost', label: "Cost" },
    { value: 'cost_per_conversion', label: "Cost Conversion" },
    { value: 'avg_cpc', label: "Avg. CPC" },
    { value: 'ctr', label: "CTR" },
    { value: 'roas', label: "Roas" },
    { value: 'interactions', label: "Interactions" },
    { value: 'interaction_rate', label: "Interactions Rate" }
  ]

  const chartDate = {
    series: chartdata?.map(({ label, value }) => ({
      name: label,
      type: 'column',
      data: isArrayValid(campaignChart)?.map((ele) => ele?.[value]),
      show: line?.find((item) => item?.value === value) ? true : false,
    })),
    options: {
      chart: {
        type: 'column',
        height: 400,
        width: '100%',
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
        enabled: false,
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
        tickPlacement: 'between',
        categories: isArrayValid(campaignChart)?.map((ele) => ele?.location_name?.replaceAll(',', ', ')?.split(' ')),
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
        scrollbar: {
          enabled: true
        },
      },
      fill: {
        opacity: 1
      },
      tooltip: {
        y: {
          formatter: function (value) {
            return formatCash(value);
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
        // isSearchable={false}
        />
      </div>
      {loading ? <div className="google-loading"><Spinner animation="border" variant="secondary" /></div> : <>
        <div id="chart" className='chart-list-wrapper'>
          <ReactApexChart options={chartDate?.options} series={chartDate?.series?.filter((ele) => ele?.show)} height={400} />
        </div>
      </>}
    </div>
  )
}

export default LocationData
