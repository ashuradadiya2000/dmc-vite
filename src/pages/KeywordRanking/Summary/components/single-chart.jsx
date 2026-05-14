import { useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, } from "recharts";
import { useState } from "react";
import moment from "moment";
import ToggleButtonGroups from "../../../../components/ToggleButtonGroup";
import { getSummaryChart } from "../../../../services/keyword-ranking";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { LoadingMessage } from "../../../../helper";

const SummaryChart = () => {
  const [chart, setChart] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);
  const [current, setCurrent] = useState('1,1');
  const [timeRange, setTimeRange] = useState("week");
  const { id } = useParams();
  const { start, end } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const { userPermissions } = useSelector((state) => state?.user);

  useEffect(() => {
    if (start && end) {
      getSummary();
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [start, end]);

  const getSummary = async () => {
    try {
      let formdata = new FormData();
      setChartLoading(true);
      if (selectedLocation) {
        let range = current.split(',')
        formdata.append("country_id", selectedLocation?.country_id);
        formdata.append("location_id", selectedLocation?.location_id);
        formdata.append("search_engine", selectedLocation?.search_engine);
        formdata.append("dateFilter", timeRange);
        formdata.append("startRanking", range[0]);
        formdata.append("endRanking", range[1]);
        const { data, status } = await getSummaryChart(atob(id), formdata);
        if (status === 200 && data?.data) {
          setChart(data?.data?.currentChart);
        }
      }
      setChartLoading(false);
    } catch (error) {
      setChartLoading(false);
    }
  };

  const getSummaryByTopPositions = async (val) => {
    if (userPermissions.includes('keyword_ranking')) {
      setCurrent(val)
      try {
        setChartLoading(true);
        let formdata = new FormData();
        if (val && val?.length > 0) {
          let range = val.split(',')
          formdata.append("country_id", selectedLocation?.country_id);
          formdata.append("location_id", selectedLocation?.location_id);
          formdata.append("search_engine", selectedLocation?.search_engine);
          formdata.append("dateFilter", timeRange);
          formdata.append("startRanking", range[0]);
          formdata.append("endRanking", range[1]);
          const { data, status } = await getSummaryChart(atob(id), formdata);
          if (status === 200 && data?.data) {
            setChart(data?.data?.currentChart);
          }
        }
        setChartLoading(false);
      } catch (error) {
        setChartLoading(false);
      }
    }
  }
  const getSummaryByTimeRange = async (time) => {
    if (userPermissions.includes('keyword_ranking')) {
      setTimeRange(time)
      try {
        setChartLoading(true);
        let formdata = new FormData();
        if (time) {
          let range = current.split(',')
          formdata.append("country_id", selectedLocation?.country_id);
          formdata.append("location_id", selectedLocation?.location_id);
          formdata.append("search_engine", selectedLocation?.search_engine);
          formdata.append("dateFilter", time);
          formdata.append("startRanking", range[0]);
          formdata.append("endRanking", range[1]);
          const { data, status } = await getSummaryChart(atob(id), formdata);
          if (status === 200 && data?.data) {
            setChart(data?.data?.currentChart);
          }
        }
        setChartLoading(false);
      } catch (error) {
        setChartLoading(false);
      }
    }
  }
  const topPositions = [
    { label: "Top 1", value: '1,1', checked: true },
    { label: "Top 2 - 3", value: '2,3' },
    { label: "Top 4 - 5", value: '4,5' },
    { label: "Top 6 - 10", value: '6,10' },
    { label: "Top 11 - 30", value: '11,30' },
    { label: "Top 31 - 100", value: '31,100' },
  ];

  const topPositionsTimes = [
    { label: "7D", value: "week", checked: true },
    { label: "1M", value: "month" },
    { label: "1Y", value: "year" },
  ];
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
          <span className="label-value">
            {[`Count : ${payload[0]?.value}`]}</span>
        </div>
      );
    }
    return null;
  };
  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="card">
          <div className="card-body">
            <div className="top-btn-header">
              <ToggleButtonGroups
                type="radio"
                name="top-position"
                className="top-btn"
                defaultValue={'1,1'}
                list={topPositions}
                value={current}
                checked='1,1'
                onChange={getSummaryByTopPositions}
              />
              <ToggleButtonGroups
                type="radio"
                name="top-position-time"
                className="three-btn-group ms-auto"
                defaultValue="week"
                list={topPositionsTimes}
                value={timeRange}
                onChange={getSummaryByTimeRange}
              />
            </div>
            {chartLoading ? <LoadingMessage className='page-loading' /> :
              chart?.length > 0 ? <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={chart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    tickLine={false}
                    dataKey="label"
                    tickFormatter={(ax) => moment(ax).format("DD MMM")}
                  />
                  <YAxis width={35} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <defs>
                    <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                      <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="data"
                    strokeWidth={1}
                    stroke="#9d3fd5"
                    fill="url(#rose)"
                  />
                </AreaChart>
              </ResponsiveContainer> : <div className='page-loading'>No Data Found</div>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryChart;
