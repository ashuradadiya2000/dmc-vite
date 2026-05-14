import { useEffect, useState } from 'react';
import { calculateSum, formatCash, formatMoney, formatPeriod, isArrayValid, renderBounceRate, renderCell, renderDuration, renderFixedValue, renderPercentageCell, transformObjectToList } from '../../../../helper';
import getSymbolFromCurrency from 'currency-symbol-map';
import ReactApexChart from 'react-apexcharts';
import { Spinner } from 'react-bootstrap';
import { DurationCard, ga4AudienceData, ga4MetricData, ga4PagesData } from '../../data';
import ReactCountryFlag from 'react-country-flag';

const CommonGroupTable = ({ data, loading, currentData, previousData, currentItem, currentIndexItem, show_table }) => {
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);
  const { getCode } = require('country-list');

  useEffect(() => {
    if (currentData || previousData) {
      if (currentIndexItem?.key === 'ga4_conversions') {
        const currentArrayList = currentData && Object.entries(currentData)?.map(([currentData, conversionItem]) => {
          return {
            currentData,
            conversionItem,
            totalValue: calculateSum(conversionItem?.map(el => el?.conversions))
          };
        });
        setCurrentList(currentArrayList?.slice(0, 10));
        const preArrayList = previousData && Object.entries(previousData)?.map(([preData, conversionItem]) => {
          return {
            preData,
            conversionItem,
            totalValue: calculateSum(conversionItem?.map(el => el?.conversions))
          };
        });
        setPreList(preArrayList?.slice(0, 10))
      } else {
        const curData = transformObjectToList(currentData, 'currentData');
        setCurrentList(curData?.slice(0, 10));
        const preData = transformObjectToList(previousData, 'preData');
        setPreList(preData?.slice(0, 10));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentData, previousData]);

  const colorsList = ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334']

  const generateChartData = (list) => ({
    series: isArrayValid(list)?.map((ele) => parseInt(ele?.[currentItem?.metric?.value] ?? ele?.totalValue) ?? 0),
    options: {
      labels: isArrayValid(list)?.map((ele) => ele?.currentData ?? ele?.preData),
      colors: colorsList,
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent'],
      },
      legend: false,
      dataLabels: {
        enabled: false,
      },
    },
  });

  // ✅ Final usage chart
  const chartDataList = generateChartData(currentList);
  const perchartDataList = generateChartData(preList);

  const metricKey = currentItem?.metric?.value;

  const tableTitleData = currentIndexItem?.key === 'ga4_pages' ? ga4PagesData : currentIndexItem?.key === 'ga4_traffic' ? ga4MetricData : currentIndexItem?.key === 'ga4_audience' ? ga4AudienceData : currentItem?.metric

  const currentValSum = isArrayValid(currentList) ? calculateSum(currentList.map(el => Number(el?.[metricKey] ?? el?.totalValue ?? 0))) : 0;
  const preListValSum = isArrayValid(preList) ? calculateSum(preList.map(el => Number(el?.[metricKey] ?? el?.totalValue ?? 0))) : 0;

  const renderByType = (key, value) => {
    if (key === 'bounceRate') return renderBounceRate(value);
    if (key === 'averageSessionDuration') return renderDuration(value) ?? '0s';
    if (key === 'screenPageViewsPerUser') return renderFixedValue(value);
    if (key === 'totalRevenue') return `${getSymbolFromCurrency(data?.currencyCode)}${renderCell(value)}`;
    return renderCell(value);
  };

  const ChartDataCard = ({ data, sumVal }) => {
    return (
      <ul className='chart-legend-list'>
        {isArrayValid(data)?.map((item, ind) => {
          const rawVal = Number(item?.[metricKey] ?? item?.totalValue ?? 0);
          const totalVal = Number(sumVal) || 1;
          const perVal = (rawVal * 100) / totalVal;
          return (
            <li key={ind}>
              <div className='legend-name'>
                <i className="ri-circle-fill" style={{ color: colorsList[ind] }}></i>
                {item?.currentData ?? item?.preData}
              </div>
              <div className='legend-value'>
                {metricKey === 'bounceRate' ? renderBounceRate(item[metricKey]) : metricKey === 'averageSessionDuration' ? renderDuration(item[metricKey]) ?? '0s' : formatCash(item[metricKey] ?? item?.totalValue)}
                <span>{!["bounceRate", "averageSessionDuration"].includes(metricKey) && perVal?.toFixed(1) + '%'}</span>
              </div>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <>
      <div className='location-duration-block'>
        {['ga4_traffic', 'ga4_audience'].includes(currentIndexItem?.key) && `Overview: ${currentItem?.metric?.label}`}
        <DurationCard
          currentItem={currentItem}
          currentKey="analytics"
        />
      </div>
      {currentItem?.show_charts ? <div className='row align-items-center mb-4 mt-4'>
        <div className={currentItem?.compare ? 'col-md-6' : 'col-12'}>
          <div className='row report-ga4-chart align-items-center'>
            <div className={currentList?.length > 0 ? 'col-md-4' : 'col-12'}>
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
                currentValSum > 0 && currentList?.length > 0 ? <div id="chart" className='chart-list-wrapper'>
                  <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={currentItem?.compare ? 200 : 250} />
                </div> : <div className='page-loading'>No Data Found</div>
              }
            </div>
            {currentList?.length > 0 ? <div className='col-md-8'>
              <div className='chart-inner-block'>
                <div className='chart-date-block'>{currentItem?.time_period ? <>{currentItem?.time_period?.replaceAll('_', ' ')}</> : ''} ({formatPeriod(currentItem?.period_from, currentItem?.period_to)})</div>
                <h5 className='chart-sum-value'>{currentValSum ? formatMoney(currentValSum) : 0}{metricKey === "bounceRate" && '%'}
                  {currentItem?.compare ? renderPercentageCell(currentValSum, preListValSum) : ''}
                </h5>
              </div>
              <ChartDataCard
                data={currentList}
                sumVal={currentValSum}
              />
            </div> : ''}
          </div>
        </div>

        {currentItem?.compare && <div className={currentItem?.compare ? 'col-md-6' : 'col-12'}>
          <div className='row report-ga4-chart align-items-center'>
            <div className={preList?.length > 0 ? 'col-md-4' : 'col-12'}>
              {loading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> :
                preListValSum > 0 && preList?.length > 0 ? <div id="chart" className='chart-list-wrapper'>
                  <ReactApexChart options={perchartDataList.options} series={perchartDataList.series} type='donut' height={200} />
                </div> : <div className='page-loading'>No Data Found</div>
              }
            </div>
            {preList?.length > 0 ? <div className='col-md-8'>
              <div className='chart-inner-block'>
                <div className='chart-date-block' style={{ fontWeight: 400 }}>{currentItem?.pre_time_period ? <>{currentItem?.pre_time_period?.replaceAll('_', ' ')}</> : ''} ({formatPeriod(currentItem?.pre_period_from, currentItem?.pre_period_to)})</div>
                <h5 className='chart-sum-value'>{preListValSum ? formatMoney(preListValSum) : 0}{metricKey === "bounceRate" && '%'}</h5>
              </div>
              <ChartDataCard
                data={preList}
                sumVal={preListValSum}
              />
            </div> : ''}
          </div>
        </div>}
      </div> : ''}

      {currentIndexItem?.key === 'ga4_conversions' ? <div className="gtable mb-3">
        <div className="table-responsive">
          <table className='table report-custom-table'>
            <thead>
              <tr>
                <th className="ps-3">Channel</th>
                {isArrayValid(currentItem?.metric)?.map((item, i) => {
                  return (
                    <th key={i}>{item?.label}</th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {currentList?.length > 0 ? isArrayValid(currentList)?.map((item, i) => {
                const perItem = preList?.find(el => el?.preData === item?.currentData);
                const selectedMetrics = currentItem?.metric?.map(ele => ele?.value) || [];
                const currentConversions = item?.conversionItem?.filter(el => selectedMetrics.includes(el?.dimensionValue)) || [];
                const previousConversions = perItem?.conversionItem?.filter(el => selectedMetrics.includes(el?.dimensionValue)) || [];

                return (
                  <>
                    <tr>
                      <td colSpan={selectedMetrics.length + 1} className="title-column">
                        <span className="no-column">{i + 1}</span>
                        <span>{item?.currentData ?? ''}</span>
                      </td>
                    </tr>

                    <tr>
                      <td>{formatPeriod(currentItem?.period_from, currentItem?.period_to)}</td>
                      {isArrayValid(selectedMetrics)?.map((metric, index) => {
                        const match = currentConversions?.find(el => el.dimensionValue === metric);
                        return <td key={index}>{match?.conversions ?? '-'}</td>;
                      })}
                    </tr>

                    {currentItem?.pre_time_period && (
                      <>
                        <tr>
                          <td>{formatPeriod(currentItem?.pre_period_from, currentItem?.pre_period_to)}</td>
                          {isArrayValid(selectedMetrics)?.map((metric, index) => {
                            const match = previousConversions?.find(el => el.dimensionValue === metric);
                            return <td key={index}>{match?.conversions ?? '-'}</td>;
                          })}
                        </tr>
                        <tr>
                          <td>% Change</td>
                          {isArrayValid(selectedMetrics)?.map((metric, index) => {
                            const curVal = Number(currentConversions?.find(el => el.dimensionValue === metric)?.conversions) || 0;
                            const prevVal = Number(previousConversions?.find(el => el.dimensionValue === metric)?.conversions) || 0;
                            return (
                              <td key={index}>
                                {renderPercentageCell(curVal, prevVal)}
                              </td>
                            );
                          })}
                        </tr>
                      </>
                    )}
                  </>
                );
              }) :
                <tr>
                  <td colSpan={currentItem?.metric?.length + 1} className="text-center">No Data Found</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div> : (currentItem?.show_table || show_table) && <div className="gtable mb-3">
        <div className="table-responsive">
          <table className="table report-custom-table">
            <thead>
              <tr>
                <th className="ps-3">Channel</th>
                {isArrayValid(tableTitleData)?.map((item, i) => (
                  <th key={i}>{item?.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentList?.length > 0 ? isArrayValid(currentList)?.map((item, i) => {
                const perItem = preList?.find(el => el?.preData === item?.currentData);
                const selectedMetrics = tableTitleData?.map(ele => ele?.value) || [];
                return (
                  <>
                    {/* Title row */}
                    <tr>
                      <td colSpan={selectedMetrics.length + 1} className="title-column">
                        <span className="no-column">{i + 1}</span>
                        <span className='gap-2'>
                          <ReactCountryFlag countryCode={getCode(item?.currentData)} svg title={item?.currentData}
                            style={{
                              width: "18px",
                              height: "18px",
                            }}
                          />
                          {item?.currentData ?? ''}</span>
                      </td>
                    </tr>

                    {/* Current Period */}
                    <tr>
                      <td>{formatPeriod(currentItem?.period_from, currentItem?.period_to)}</td>
                      {selectedMetrics.map((metric, index) => (
                        <td key={index}>{renderByType(metric, item?.[metric])}</td>
                      ))}
                    </tr>

                    {/* Previous Period */}
                    {currentItem?.pre_time_period && (
                      <>
                        <tr>
                          <td>{formatPeriod(currentItem?.pre_period_from, currentItem?.pre_period_to)}</td>
                          {selectedMetrics.map((metric, index) => (
                            <td key={index}>{renderByType(metric, perItem?.[metric])}</td>
                          ))}
                        </tr>

                        {/* % Change */}
                        <tr>
                          <td>% Change</td>
                          {selectedMetrics.map((metric, index) => (
                            <td key={index}>
                              {renderPercentageCell(item?.[metric], perItem?.[metric])}
                            </td>
                          ))}
                        </tr>
                      </>
                    )}
                  </>
                );
              }) : (
                <tr>
                  <td colSpan={tableTitleData?.length + 1} className="text-center">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>}
      {(currentIndexItem?.key === 'ga4_conversions' && !show_table && !currentItem?.show_charts && !currentItem?.show_table) ? <div className='page-loading'><h6>No Data Found</h6></div> : ''}
    </>
  )
}

export default CommonGroupTable
