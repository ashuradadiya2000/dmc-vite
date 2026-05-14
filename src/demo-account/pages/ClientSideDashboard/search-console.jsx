import React, { useEffect, useState } from 'react';
import { AvgCtrIcons, AvgPositionIcons, ImpressionsIcons, UrlClicksIcons } from '../../../components/icons/icons';
import { calculateSum, formatCash, getPercentage } from '../../../helper';
import { Spinner } from 'react-bootstrap';
import gscData from '../ClientSideDashboard/json/gscData.json';

const GSearchConsole = () => {
  const [loading, setLoading] = useState(false);
  const [allDataList, setAllDataList] = useState(); 

  useEffect(() => {
    setAllDataList(gscData);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const CardItem = ({ title, icon, current, previous, progressValue, pointValue, percentage }) => {
    const progressCount = progressValue >= 0 ? progressValue : progressValue * -1;
    const displayValue = current && pointValue ? Number(current)?.toFixed(1) : formatCash(current);
    return (
      <div className={`col-sm-6 col-md-6 col-xl-3`}>
        <div className='card-items'>
          <div className='card-title'>
            <h5 onClick={(e) => e.stopPropagation()}>{title}</h5>
            <div className='card-icons'>{icon}</div>
          </div>
          {loading ? (
            <div className='text-center'>
              <Spinner animation="grow" size="sm" variant="secondary" />
            </div>
          ) : (
            <div className='card-content'>
              <div className='left-content'>
                <h3>
                  {displayValue}
                  {percentage ? '%' : ''}
                </h3>
              </div>
              {previous && (
                <div
                  className={`progresss-content ${
                    progressValue >= 0 ? 'success-progress' : 'danger-progress'
                  }`}
                >
                  <span>{Math.abs(progressValue)?.toFixed(1)}%</span>
                  <div className="progress">
                    <div
                      className="progress-bar custom-tooltip"
                      role="progressbar"
                      style={{ width: `${progressCount}%` }}
                      aria-valuenow={progressCount}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const positionleanth = allDataList?.currentGSCData?.length;

  // Total clicks
  const clickSum = calculateSum(allDataList?.currentGSCData?.map(el => el?.clicks));
  const clickPreSum = calculateSum(allDataList?.prevGSCData?.map(el => el?.clicks));
  const totalClick = getPercentage(clickSum, clickPreSum);

  // Total impressions
  const impressionsSum = calculateSum(allDataList?.currentGSCData?.map(el => el?.impressions));
  const impressionsPreSum = calculateSum(allDataList?.prevGSCData?.map(el => el?.impressions));
  const totalImpressions = getPercentage(impressionsSum, impressionsPreSum);

  // Total ctr
  const ctrPercentage = allDataList?.currentGSCData?.map(item => item?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
  const ctrPrePercentage = allDataList?.prevGSCData?.map(item => item?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
  const totalCtr = getPercentage(ctrPercentage, ctrPrePercentage);
  const ctrSumPercentage = ctrPercentage / positionleanth;

  // Avg Position
  const positionSum = calculateSum(allDataList?.currentGSCData?.map(el => el?.position));
  const positionPreSum = calculateSum(allDataList?.prevGSCData?.map(el => el?.position));
  const totalPosition = getPercentage(positionSum, positionPreSum);
  const positionSumPercentage = positionSum / positionleanth;

  return (
    <>
      <div className='card mb-0 search-console-card'>
        <div className='title-text'>
          <h6 className='mb-0'>google search console</h6>
        </div>
        <div className='card-body p-3'>
          <div className='row align-items-center g-3'>
            <div className='col-md-8 col-xl-9 order-2 order-md-1'>
              <div className='analytics-metrics-items backlinks-card-items'>
                <div className='row g-3'>
                  <CardItem
                    title="URL Clicks"
                    icon={<UrlClicksIcons />}
                    current={clickSum}
                    previous={clickPreSum}
                    progressValue={totalClick}
                  />
                  <CardItem
                    title="Impressions"
                    icon={<ImpressionsIcons />}
                    current={impressionsSum}
                    previous={impressionsPreSum}
                    progressValue={totalImpressions}
                  />
                  <CardItem
                    title="Avg CTR"
                    percentage={true}
                    icon={<AvgCtrIcons />}
                    current={ctrSumPercentage}
                    previous={ctrPrePercentage}
                    progressValue={totalCtr}
                    pointValue={true}
                  />
                  <CardItem
                    title="Avg Position"
                    icon={<AvgPositionIcons />}
                    current={positionSumPercentage}
                    previous={positionPreSum}
                    progressValue={totalPosition}
                    pointValue={true}
                  />
                </div>
              </div>
            </div>
            <div className='col-md-4 col-xl-3 order-1 order-md-2'>
              <div className='card-status-block'>
                <img src={require('../../../assets/images/extreme-happy.webp')} alt="status" />
                <p>Uh-oh! Your GSC Performance is facing Turbulence!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GSearchConsole;
