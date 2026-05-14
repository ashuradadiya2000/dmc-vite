import { Area, AreaChart, ResponsiveContainer, XAxis, Tooltip, YAxis } from "recharts";
import { isArrayValid } from "../../../../helper";
import moment from "moment";

const TopPositionsChart = ({ detailsEventsList }) => {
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
    <div className="row g-3">
      {detailsEventsList?.topPositions?.length > 0 ? isArrayValid(detailsEventsList?.topPositions)?.map((item, i) => {
        return (
          <div className="col-xl-2 col-lg-4 col-sm-6" key={i}>
            <div className="card positions-chart">
              <div className="title-block">
                <h6 className="title-text">{item?.position}</h6>
                <div className="count-block">
                  <strong>{item?.total}</strong>
                  {item?.upDownTotal && item?.upDownTotal > 0 ? (
                    <span className="text-success d-flex align-items-center">
                      <i className="ri-arrow-up-s-fill font-size-14"></i>
                      {item?.upDownTotal}
                    </span>
                  ) : (
                    item?.upDownTotal != 0 &&
                    <span className="text-danger d-flex align-items-center">
                      <i className="ri-arrow-down-s-fill font-size-14"></i>
                      {Math.abs(item?.upDownTotal)}
                    </span>
                  )}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={145}>
                <AreaChart
                  data={item?.chart}
                  margin={{
                    top: 5,
                    right: 5,
                    left: 5,
                    bottom: 0,
                  }}
                >
                  <defs>
                    <linearGradient id="rose" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#45025e" stopOpacity="0.4"></stop>
                      <stop offset="95%" stopColor="#45025e" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <XAxis tickLine={false} tick={false} axisLine={false} dataKey="label" width={0} />
                  <YAxis tickLine={false} tick={false} width={0} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="data" stroke="#9d3fd5" fill="url(#rose)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      }) : <div className='page-loading'>No Data Found</div>}
    </div>
  );
};

export default TopPositionsChart;
