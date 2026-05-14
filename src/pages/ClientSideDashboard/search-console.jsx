import React, { useEffect, useState } from 'react'
import { IconsProvider } from '../../components/icons/icons';
import { calculateSum, errorToast, formatCash, getPercentage, isArrayValid, LoadingMessage } from '../../helper';
import { GMetricsReport, GSearchPropertyGet } from '../../services/google-console';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import { Splide, SplideSlide } from '@splidejs/react-splide';

const GSearchConsole = ({ connectionFlag, dateList }) => {
  const { id } = useParams();
  const [propertiesId, setPropertiesId] = useState('');
  const [loading, setLoading] = useState(false);
  const [allDataList, setAllDataList] = useState(null);
  const reporting = localStorage.getItem('ga_or_gsc');
  const [loadingProperties, setLoadingProperties] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const { PlanAccessImage, AvgCtrIcons, ImpressionsIcons, NodataImage, UrlClicksIcons, UpgradePlanImage, DashboardViewBtn } = IconsProvider
  useEffect(() => {
    if (connectionFlag?.is_gsc === 1 && reporting == 'true') {
      GsGetProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const GsGetProperty = async () => {
    setPropertiesId('');
    setAllDataList(null);
    try {
      setLoadingProperties(true);
      var { data, status } = await GSearchPropertyGet(atob(id));
      if (status === 200) {
        setPropertiesId(data?.data?.siteProperty);
      }
      setLoadingProperties(false);
    } catch (error) {
      setLoadingProperties(false);
      if (error?.response?.status !== 401) {
        setErrorMessage(error?.response?.data?.message);
      }
    }
  };
  useEffect(() => {
    if (propertiesId) {
      GoogleSearchReport();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  const GoogleSearchReport = async () => {
    try {
      if (propertiesId) {
        setExpireToken('');
        setLoading(true);
        const formData = new FormData();
        formData.append('siteUrl', propertiesId);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        var { data, status } = await GMetricsReport(atob(id), formData);
        if (status === 200) {
          setAllDataList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error?.response?.data?.tokenRevoked) {
        setExpireToken(error?.response?.data)
      } else {
        errorToast(error);
      }
    }
  };

  const CardItem = ({ title, icon, current, previous, progressValue, pointValue, percentage }) => {
    const progressCount = progressValue >= 0 ? progressValue : (progressValue * -1);
    const displayValue = current && pointValue ? Number(current)?.toFixed(1) : formatCash(current);
    return (
      <div className={`col-sm-6 col-md-6 col-xl-3`}>
        <div className='card-items'>
          <div className='card-title'>
            <h5 onClick={(e) => e.stopPropagation()}>{title}</h5>
            <div className='card-icons'>{icon}</div>
          </div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <div className='card-content'>
            <div className='left-content'>
              <h3>{displayValue ? displayValue : 0}{displayValue && percentage ? '%' : ''}</h3>
            </div>
            {previous && <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
              <span>{Math.abs(progressValue)?.toFixed(1)}%</span>
              <div className="progress">
                <div className="progress-bar custom-tooltip" role="progressbar"
                  style={{ width: `${progressCount}%` }}
                  aria-valuenow={progressCount}
                  aria-valuemin="0"
                  aria-valuemax="100">
                </div>
              </div>
            </div>
            }
          </div>}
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

  const positionSum = calculateSum(allDataList?.currentGSCData?.map(el => el?.position));
  const positionPreSum = calculateSum(allDataList?.prevGSCData?.map(el => el?.position));
  const totalPosition = getPercentage(positionSum, positionPreSum);
  const positionSumPercentage = positionSum / positionleanth;

  const sliderMetrics = [
    {
      value: totalClick,
      threshold: 10,
      positiveMessage: 'Your clicks are through the roof!',
      negativeMessage: 'Click volume is dropping. Time to optimize!',
    },
    {
      value: totalImpressions,
      threshold: 7,
      positiveMessage: 'Your content is getting noticed!',
      negativeMessage: 'Impressions are falling. Boost your visibility!',
    },
    {
      value: totalCtr,
      threshold: 5,
      positiveMessage: 'Your CTR is outstanding!',
      negativeMessage: 'CTR is declining. Tweak your meta descriptions!',
    },
    {
      value: totalPosition,
      threshold: 2,
      positiveMessage: 'Your ranking is strong!',
      negativeMessage: 'Ranking drop detected. Time to improve SEO!',
    },
  ];
  return (
    <>
      <div className='card mb-0 search-console-card'>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>google search console</h6>
          <DashboardViewBtn name='google-console' />
        </div>
        <div className='card-body p-3'>
          {errorMessage ? <div className="nodata-found text-danger">{errorMessage}</div> : (loadingProperties || loading) ? <LoadingMessage className="page-loading" /> : reporting === 'false' ? <UpgradePlanImage /> : propertiesId === null ? <PlanAccessImage name='google-console' /> : connectionFlag?.is_gsc == 1 ? <>{allDataList ? <div className='row align-items-center g-3'>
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
                    icon={IconsProvider.AvgPositionIcons}
                    current={positionSumPercentage}
                    previous={positionPreSum}
                    progressValue={totalPosition}
                    pointValue={true}
                  />
                </div>
              </div>
            </div>
            <div className='col-md-4 col-xl-3 order-1 order-md-2'>
              <Splide options={{ gap: '1rem', perPage: 1, arrows: false, autoplay: true, type: 'loop', pagination: false }}>
                {isArrayValid(sliderMetrics)?.map(
                  (item, index) =>
                    item?.value !== 0 && (
                      <SplideSlide key={index}>
                        <div className="card-status-block">
                          <img
                            src={require(`../../assets/images/${item?.value >= item?.threshold ? 'extreme-happy.webp' : 'sad.webp'}`)}
                            alt={item?.value >= item?.threshold ? 'Happy' : 'Sad'}
                          />
                          <p>{item?.value >= item?.threshold ? item?.positiveMessage : item?.negativeMessage}</p>
                        </div>
                      </SplideSlide>
                    )
                )}
              </Splide>
            </div>
          </div> : expireToken?.tokenRevoked === true ? <div className="nodata-found text-danger">{expireToken?.message}</div> : <NodataImage />}
          </> : <PlanAccessImage name='google-console' />}
        </div>
      </div>
    </>
  )
}

export default GSearchConsole
