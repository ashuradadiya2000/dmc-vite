import { ProjectHealthIcons } from '../../../components/icons/icons'
import { ProgressBar } from 'react-bootstrap';
import { formatPercentage, isArrayValid, LoadingMessage } from '../../../helper';

const ProjectHealth = ({ data, loading, handleModalShow }) => {
  const onTrack = Number(data?.totalOnTrack) || 0;
  const atRisk = Number(data?.totalAtRisk) || 0;
  const none = Number(data?.totalNone) || 0;
  const projectSum = onTrack + atRisk + none;

  const progressData = [
    {
      key: "on_track",
      label: "On Track Projects",
      progress: projectSum > 0 ? (onTrack * 100) / projectSum : 0,
      value: onTrack,
      color: "#3E71D7",
    },
    {
      key: "at_risk",
      label: "At Risk Projects",
      progress: projectSum > 0 ? (atRisk * 100) / projectSum : 0,
      value: atRisk,
      color: "#E6892D",
    },
    {
      key: "none",
      label: "None",
      progress: projectSum > 0 ? (none * 100) / projectSum : 0,
      value: none,
      color: "#9C9C9C",
    },
  ];

  const tableId = 'project_health';
  return (
    <>
      <div className='card card-body project-health-block'>
        <div className='title-block'>
          <div className='icons'><ProjectHealthIcons /></div><span className='icons-title'>Project Health</span>
        </div>
        {loading ? <LoadingMessage /> : <>
          <div className="total-project-info">
            <div className="agency-progress-bar">
              <ProgressBar>
                {isArrayValid(progressData)?.map((item, index) => {
                  const isFirstComplete = progressData[0]?.progress === 100;
                  const progress = Number(item?.progress);
                  return (
                    item?.progress ? <ProgressBar onClick={() => handleModalShow(tableId, item?.key)} now={formatPercentage(progress) ?? 0} className={!isFirstComplete && item?.progress !== 100 ? 'is-shape' : ''} key={index} style={{ "--bgcolor": item?.color }} label={`${formatPercentage(progress)}%`} /> : ''
                  )
                })}
              </ProgressBar>
              <div className="progressbar-legend">
                {isArrayValid(progressData)?.map((item, index) => (
                  <div key={index} className="progressbar-legend-series" style={{ '--bg-color': item?.color }} >
                    <span className="progressbar-legend-marker"></span>
                    <span className="progressbar-legend-text" onClick={() => handleModalShow(tableId, item?.key)}>{item?.label}</span>
                    <span className="progressbar-legend-value">
                      {item?.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>}
      </div>
    </>
  )
}

export default ProjectHealth
