import React, { useEffect, useState } from 'react'
import { PlanAccessImage, AvgEngRateIcons, BounceRateIcons, EventIcons, NodataImage, RevenueIcons, SessionDurationIcons, SessionsIcons, UsersIcons, UpgradePlanImage, DashboardViewBtn } from '../../components/icons/icons';
import { convertSecondsToMinutes, formatCash, LoadingMessage, getPercentage, isArrayValid, errorToast } from '../../helper';
import SearchSelect from '../../components/select';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GaConversion, GaMetrics, GaPropertyGet } from '../../services/google-analytics';
import moment from 'moment';
import { Spinner } from 'react-bootstrap';
import getSymbolFromCurrency from 'currency-symbol-map';
import { Splide, SplideSlide } from '@splidejs/react-splide';

const AnalyticsMetrics = ({ connectionFlag, dateList, ga4PropertiesId, setGa4PropertiesId }) => {
  const { id } = useParams();
  const [metricsList, setMetricsList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [conversionsList, setConversionsList] = useState(null);
  const [percentageConversion, setPercentageConversion] = useState([]);
  const [conversionDimension, setConversionDimension] = useState([]);
  const [selectDimension, setSelectDimension] = useState("");
  const reporting = localStorage.getItem('ga_or_gsc');
  const [currency, setCurrency] = useState('');
  const [loadingProperties, setLoadingProperties] = useState(false);
  const [expireToken, setExpireToken] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (connectionFlag?.is_ga4 === 1 && reporting == 'true') {
      GaProperty();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionFlag]);

  const GaProperty = async () => {
    setGa4PropertiesId('')
    setMetricsList(null);
    try {
      setLoadingProperties(true);
      var { data, status } = await GaPropertyGet(atob(id));
      if (status === 200) {
        setGa4PropertiesId(data?.data?.ga_property_id);
      }
      setLoadingProperties(false);
    } catch (error) {
      setLoadingProperties(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (ga4PropertiesId) {
      GoogleMetrics();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ga4PropertiesId, dateList]);

  const GoogleMetrics = async () => {
    try {
      setExpireToken('');
      setLoading(true);
      const formData = new FormData();
      formData.append('propertyId', ga4PropertiesId);
      formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
      formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
      formData.append('projectId', atob(id));
      var { data, status } = await GaMetrics(formData);
      if (status === 200) {
        setCurrency(data?.data?.currencyCode)
        setMetricsList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.data?.tokenRevoked) {
        setExpireToken(error?.response?.data)
      } else if (error?.response?.status !== 401) {
        setErrorMessage(error?.response?.data?.message);
      }
    }
  };

  useEffect(() => {
    if (ga4PropertiesId) {
      GoogleConversion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, ga4PropertiesId]);

  // GoogleConversion Api
  const GoogleConversion = async () => {
    setConversionsList([]);
    try {
      const formData = new FormData();
      formData.append('propertyId', ga4PropertiesId);
      formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
      formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
      formData.append('projectId', atob(id));
      var { data, status } = await GaConversion(formData);
      if (status === 200) {
        const currentArrayList = data?.data && Object.entries(data?.data?.currentConversions)?.map(([currentName, conversionItem]) => {
          return {
            currentName,
            conversionItem
          };
        });
        const preArrayList = data?.data && Object.entries(data?.data?.preConversions)?.map(([preName, conversionItem]) => {
          return {
            preName,
            conversionItem
          };
        });
        setConversionsList({
          currentConversions: currentArrayList,
          preConversions: preArrayList
        });
      }
    } catch (error) {
      if (error?.response?.status !== 401) {
        setErrorMessage(error?.response?.data?.message);
      }
    }
  };

  const dimensionValueSum = conversionsList && conversionsList?.currentConversions?.reduce((accumulator, entry) => {
    if (entry && entry?.conversionItem) {
      if (Array.isArray(entry?.conversionItem)) {
        entry?.conversionItem?.forEach(item => {
          if (item && item?.dimensionValue && item?.conversions) {
            const dimensionValue = item?.dimensionValue;
            const conversions = parseInt(item?.conversions);
            accumulator[dimensionValue] = (accumulator[dimensionValue] || 0) + conversions;
          }
        });
      }
    }
    return accumulator;
  }, {});

  const preDimensionValueSum = conversionsList?.preConversions?.reduce((accumulator, entry) => {
    if (entry && entry?.conversionItem) {
      if (Array.isArray(entry?.conversionItem)) {
        entry?.conversionItem?.forEach(item => {
          if (item && item?.dimensionValue && item?.conversions) {
            const dimensionValue = item?.dimensionValue;
            const conversions = parseInt(item?.conversions);
            accumulator[dimensionValue] = (accumulator[dimensionValue] || 0) + conversions;
          }
        });
      }
    }
    return accumulator;
  }, {});

  const conversionsArray = dimensionValueSum && Object.entries(dimensionValueSum)?.map(([dimensionValue, conversions]) => ({
    dimensionValue,
    conversions: conversions.toString()
  }));

  useEffect(() => {
    if (conversionsArray && conversionsArray?.length > 0) {
      let totalConversions = 0;
      for (const item of conversionsArray) {
        if (item?.conversions) {
          totalConversions += parseInt(item?.conversions);
        }
      }
      const customArray = { dimensionValue: 'All Conversions', conversions: String(totalConversions) }
      setSelectDimension(customArray);
      const conversionsOption = [customArray, ...conversionsArray];
      setConversionDimension(conversionsOption);
    }
    if (dimensionValueSum && preDimensionValueSum) {
      const keys = Array.from(new Set([...Object.keys(dimensionValueSum), ...Object.keys(preDimensionValueSum)]));
      const combinedData = keys?.map(key => ({
        dimensionvalue: key,
        curr_conversions: dimensionValueSum[key] || 0,
        pre_conversions: preDimensionValueSum[key] || 0
      }));

      const totalCurrConversions = combinedData?.reduce((acc, curr) => acc + curr?.curr_conversions, 0);
      const totalPreConversions = combinedData?.reduce((acc, curr) => acc + curr?.pre_conversions, 0);
      const allConversions = { dimensionvalue: 'All Conversions', curr_conversions: totalCurrConversions, pre_conversions: totalPreConversions }
      const conversionsOption = [allConversions, ...combinedData];
      setPercentageConversion(conversionsOption);
    }
  }, [conversionsList])

  const filteredPercentage = percentageConversion?.filter(item => item?.dimensionvalue === selectDimension?.dimensionValue);
  const currentConversions = filteredPercentage?.map(item => item?.curr_conversions);
  const previousConversions = filteredPercentage?.map(item => item?.pre_conversions);

  const CardItem = ({ title, icon, current, previous, className, percentageValue, secondsValue, currenyIcon }) => {
    const progressValue = current && getPercentage(current, previous);
    const progressCount = Math.abs(progressValue);
    const displayValue = current && percentageValue ? Number(current * 100)?.toFixed(2) : secondsValue && current ? convertSecondsToMinutes(current) : <>{currenyIcon && getSymbolFromCurrency(currency)} {current ? formatCash(current) : 0}</>

    return (
      <div className={`col-sm-6 col-md-6 col-xl-3`}>
        <div className={`card-items ${className ? className : ''}`}>
          <div className='card-title'>
            <h5 onClick={(e) => e.stopPropagation()}>{title}</h5>
            {icon && <div className='card-icons'>{icon}</div>}
          </div>
          {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> :
            <div className='card-content'>
              <div className='left-content'>
                <h3>{displayValue ? displayValue : 0}</h3>
              </div>
              {previous ? <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
                <span>{previous == 0 ? '0' : progressValue ? progressValue?.toFixed(1) : '0'}%</span>
                <div className="progress">
                  <div className="progress-bar custom-tooltip" role="progressbar"
                    style={{ width: `${progressCount}%` }}
                    aria-valuenow={progressCount}
                    aria-valuemin="0"
                    aria-valuemax="100">
                  </div>
                </div>
              </div>
                : ''}
            </div>}
        </div>
      </div>
    );
  };

  const sliderMetrics = [
    {
      value: getPercentage(metricsList?.currentMetrics?.totalUsers, metricsList?.previousMetrics?.totalUsers),
      threshold: 10,
      positiveMessage: 'Your site is buzzing with activity!',
      negativeMessage: 'Your traffic is hitting a speed bump!',
    },
    {
      value: getPercentage(metricsList?.currentMetrics?.averageSessionDuration, metricsList?.previousMetrics?.averageSessionDuration),
      threshold: 5,
      positiveMessage: 'Users are staying longer than ever!',
      negativeMessage: `Users aren't staying for long!`,
    },
    {
      value: getPercentage(metricsList?.currentMetrics?.bounceRate, metricsList?.previousMetrics?.bounceRate),
      threshold: 5,
      positiveMessage: 'Keeping users hooked, one click at a time!',
      negativeMessage: 'Your bounce rate is through the roof!',
    },
    {
      value: getPercentage(metricsList?.currentMetrics?.eventCount, metricsList?.previousMetrics?.eventCount),
      threshold: 8,
      positiveMessage: 'Nailing your campaign goals!',
      negativeMessage: `You're missing your campaign targets!`,
    },
  ];
  return (
    <>
      <div className='card mb-0'>
        <div className='title-text title-tab-block py-2'>
          <h6 className='mb-0'>analytics metrics</h6>
          <DashboardViewBtn name='google-analytics' />
        </div>
        <div className='card-body p-3'>
          {errorMessage ? <div className="nodata-found text-danger">{errorMessage}</div> : (loadingProperties || loading) ? <LoadingMessage className="page-loading" /> : reporting === 'false' ? <UpgradePlanImage /> : ga4PropertiesId === null ? <PlanAccessImage name='google-console' /> : connectionFlag?.is_ga4 == 1 ? <>{metricsList ? <div className='row align-items-center g-3'>
            <div className='col-md-4 col-xl-3'>
              <Splide options={{ gap: '1rem', perPage: 1, arrows: false, autoplay: true, type: 'loop', pagination: false }}>
                {isArrayValid(sliderMetrics)?.map(
                  (item, index) =>
                    item?.value !== 0 && (
                      <SplideSlide key={index}>
                        <div className="card-status-block">
                          <p>{item?.value >= item?.threshold ? item?.positiveMessage : item?.negativeMessage}</p>
                          <div className='rocket-img'>
                            <img src={require('../../assets/images/rocket-launch.webp')} />
                          </div>
                        </div>
                      </SplideSlide>
                    )
                )}
              </Splide>
            </div>
            <div className='col-md-8 col-xl-9'>
              <div className='analytics-metrics-items backlinks-card-items'>
                <div className='row g-3'>
                  <CardItem
                    title="Total Revenue"
                    icon={<RevenueIcons />}
                    current={metricsList?.currentMetrics?.totalRevenue}
                    previous={metricsList?.previousMetrics?.totalRevenue}
                    currenyIcon={true}
                  />
                  <CardItem
                    title="Total Users"
                    icon={<UsersIcons />}
                    current={metricsList?.currentMetrics?.totalUsers}
                    previous={metricsList?.previousMetrics?.totalUsers}
                  />
                  <CardItem
                    title="Sessions"
                    icon={<SessionsIcons />}
                    current={metricsList?.currentMetrics?.sessions}
                    previous={metricsList?.previousMetrics?.sessions}
                  />
                  <CardItem
                    title="Bounce Rate"
                    icon={<BounceRateIcons />}
                    current={metricsList?.currentMetrics?.bounceRate}
                    previous={metricsList?.previousMetrics?.bounceRate}
                    percentageValue={true}
                  />
                  <CardItem
                    title="Avg Session Duration"
                    icon={<SessionDurationIcons />}
                    current={metricsList?.currentMetrics?.averageSessionDuration}
                    previous={metricsList?.previousMetrics?.averageSessionDuration}
                    secondsValue={true}
                  />
                  <CardItem
                    title="Avg Eng. Rate"
                    icon={<AvgEngRateIcons />}
                    current={metricsList?.currentMetrics?.engagedSessions}
                    previous={metricsList?.previousMetrics?.engagedSessions}
                  />
                  <CardItem
                    title="Event Count"
                    icon={<EventIcons />}
                    current={metricsList?.currentMetrics?.eventCount}
                    previous={metricsList?.previousMetrics?.eventCount}
                  />
                  <CardItem
                    title={
                      <SearchSelect
                        options={conversionDimension || []}
                        getOptionLabel={(opt) => opt?.dimensionValue}
                        getOptionValue={(opt) => opt.dimensionValue}
                        value={selectDimension ?? ''}
                        onChange={(value) => setSelectDimension(value)}
                        placeholder="Select conversion..."
                        isSearchable={false}
                        className="select-group-dropdown"
                        formatOptionLabel={conversionDimension => (
                          <div className="project-item">
                            <span>{conversionDimension?.dimensionValue?.replaceAll('_', ' ')}</span>
                          </div>
                        )}
                      />
                    }
                    current={currentConversions ? currentConversions : 0}
                    previous={previousConversions?.length > 0 ? previousConversions : 0}
                    className="event-card"
                  />
                </div>
              </div>
            </div>
          </div> : expireToken?.tokenRevoked === true ? <div className="nodata-found text-danger">{expireToken?.message}</div> : <NodataImage />}
          </> : <PlanAccessImage name='google-analytics' />}
        </div>
      </div>
    </>
  )
}

export default AnalyticsMetrics
