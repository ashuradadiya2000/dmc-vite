import { Modal } from "react-bootstrap";
import { formatMoney, isArrayValid } from "../../../helper";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import KeywordRankingModal from "../keyword-ranking-modal";
import { useEffect, useState } from "react";

const RankingCard = () => {
  const [chartData, setChartData] = useState([]);
  const [keywordModal, setKeywordModal] = useState(false);

  const chartDatalist = [
    { name: 'Poor', value: 231, color: "#F92809" },
    { name: 'Average', value: 30, color: "#FF9522" },
    { name: 'Good', value: 43, color: "#FED402" },
    { name: 'Very Good', value: 21, color: "#3345A5" },
    { name: 'Excellent', value: 35, color: "#00A355" },
  ]

  useEffect(() => {
    if (chartDatalist) {
      const filterdList = [];
      for (const item of chartDatalist) {
        if (item?.value > 0) {
          filterdList?.push(item)
        }
      }
      setChartData(filterdList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKeywordModalClose = () => {
    setKeywordModal(false);
  }
  const handleKeywordModalShow = () => {
    setKeywordModal(true);
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <span className="label-value" style={{ "--color": payload[0]?.payload?.fill }}>
            {`${payload[0]?.payload?.name} :`} <strong>{formatMoney(payload[0]?.value)}</strong>
          </span>
        </div>
      );
    }
    return null;
  };
  return (
    <>
      <div className='card card-body ranking-chat-card'>
        <div className='card-title-block'>
          <h6><img src={require("../../../assets/images/manager-dashboard/keyword-ranking.png")} />Keyword Ranking</h6>
        </div>
        <div className="radial-chart-wrapper">
          <div className="chat-label-overlay">
            <h4>{chartData?.reduce((prev, accu) => prev + (accu?.value), 0)}</h4>
            <h6>Projects</h6>
          </div>
          <ResponsiveContainer width={210} height={210}>
            <PieChart>
              <Pie
                data={chartData || []}
                innerRadius={58}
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
          </ResponsiveContainer>
        </div>
        <ul className="chat-legend-list">
          {isArrayValid(chartDatalist)?.map((item, index) => {
            return (
              <li key={index} onClick={handleKeywordModalShow}>
                <text><span style={{ "--bg-color": item?.color }}></span>{item?.name}</text>
                <strong>{item?.value}</strong>
              </li>
            )
          })}
        </ul>
      </div>
      <Modal backdrop="static" keyboard={false} className="agency-overview-modal" size={'xl'} show={keywordModal} onHide={handleKeywordModalClose} centered>
        <>
          <KeywordRankingModal handleClose={handleKeywordModalClose} />
        </>
      </Modal>
    </>
  )
}

export default RankingCard
