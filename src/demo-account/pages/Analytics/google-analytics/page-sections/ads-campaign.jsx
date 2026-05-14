import React, { useEffect, useState } from 'react';
import CustomTable from '../../../../../components/table';
import { Spinner } from 'react-bootstrap';
import TablePagination from '../../../../../components/table/table-pagination';
import { analyticsCalculation, numericSortFunc, formatCash } from '../../../../../helper';
import { GoogleAdsCampaignData } from './data';

const AdsCampaignList = () => {
  const [loadingData, setLoadingData] = useState(false);
  const [currentList, setCurrentList] = useState([]);
  const [preList, setPreList] = useState([]);

  useEffect(() => {
    setLoadingData(true);
    const currentList = Object.entries(GoogleAdsCampaignData?.currentGoogleAdsCampaign).map(([currentData, values]) => ({
      currentData,
      ...values
    }));

    const preDataList = Object.entries(GoogleAdsCampaignData?.preGoogleAdsCampaign).map(([preData, values]) => ({
      preData,
      ...values
    }));

    setCurrentList(currentList);
    setPreList(preDataList);
    setLoadingData(false);
  }, []);

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      classes: 'ps-3',
      headerClasses: 'ps-3',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'currentData',
      text: 'google ads campaign',
      formatter: (_, item) => {
        return (
          <>{item?.currentData}</>
        )
      },
    },
    {
      dataField: 'activeUsers',
      text: 'Total Users',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.activeUsers ? formatCash(item?.activeUsers) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.activeUsers == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.activeUsers, perValue?.activeUsers) == 0 ? '-' : <>
                <span className="rate">
                  {item?.activeUsers && perValue?.activeUsers &&
                    <i className={analyticsCalculation(item?.activeUsers, perValue?.activeUsers) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.activeUsers, perValue?.activeUsers)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'advertiserAdClicks',
      text: 'Ad Clicks',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.advertiserAdClicks ? formatCash(item?.advertiserAdClicks) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.advertiserAdClicks == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.advertiserAdClicks, perValue?.advertiserAdClicks) == 0 ? '-' : <>
                <span className="rate">
                  {item?.advertiserAdClicks && perValue?.advertiserAdClicks &&
                    <i className={analyticsCalculation(item?.advertiserAdClicks, perValue?.advertiserAdClicks) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.advertiserAdClicks, perValue?.advertiserAdClicks)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'advertiserAdCost',
      text: 'Ad Cost',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.advertiserAdCost ? Number(item?.advertiserAdCost)?.toFixed(1) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.advertiserAdCost == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.advertiserAdCost, perValue?.advertiserAdCost) == 0 ? '-' : <>
                <span className="rate">
                  {item?.advertiserAdCost && perValue?.advertiserAdCost &&
                    <i className={analyticsCalculation(item?.advertiserAdCost, perValue?.advertiserAdCost) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.advertiserAdCost, perValue?.advertiserAdCost)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'advertiserAdCostPerClick',
      text: 'Ad Cost PerClick',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.advertiserAdCostPerClick ? Number(item?.advertiserAdCostPerClick)?.toFixed(1) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.advertiserAdCostPerClick == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.advertiserAdCostPerClick, perValue?.advertiserAdCostPerClick) == 0 ? '-' : <>
                <span className="rate">
                  {item?.advertiserAdCostPerClick && perValue?.advertiserAdCostPerClick &&
                    <i className={analyticsCalculation(item?.advertiserAdCostPerClick, perValue?.advertiserAdCostPerClick) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.advertiserAdCostPerClick, perValue?.advertiserAdCostPerClick)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'advertiserAdCostPerConversion',
      text: 'Cost Conversion',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.advertiserAdCostPerConversion ? Number(item?.advertiserAdCostPerConversion)?.toFixed(1) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.advertiserAdCostPerConversion == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.advertiserAdCostPerConversion, perValue?.advertiserAdCostPerConversion) == 0 ? '-' : <>
                <span className="rate">
                  {item?.advertiserAdCostPerConversion && perValue?.advertiserAdCostPerConversion &&
                    <i className={analyticsCalculation(item?.advertiserAdCostPerConversion, perValue?.advertiserAdCostPerConversion) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.advertiserAdCostPerConversion, perValue?.advertiserAdCostPerConversion)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'conversions',
      text: 'Conversions',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.conversions ? formatCash(item?.conversions) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.conversions == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.conversions, perValue?.conversions) == 0 ? '-' : <>
                <span className="rate">
                  {item?.conversions && perValue?.conversions &&
                    <i className={analyticsCalculation(item?.conversions, perValue?.conversions) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.conversions, perValue?.conversions)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
    {
      dataField: 'eventCount',
      text: 'Event Count',
      sort: true,
      sortFunc: (a, b, order) => numericSortFunc(a, b, order),
      formatter: (_, item) => {
        return (
          <>{item?.eventCount ? formatCash(item?.eventCount) : '-'}</>
        )
      },
    },
    {
      text: <span className='percentage-icon'>% <i className="ri-triangle-line"></i></span>,
      formatter: (_, item) => {
        const perValue = preList?.find((el) => el?.preData === item?.currentData);
        return (
          <>
            {perValue?.eventCount == 0 ? <span className="rate">0%</span> : <>
              {analyticsCalculation(item?.eventCount, perValue?.eventCount) == 0 ? '-' : <>
                <span className="rate">
                  {item?.eventCount && perValue?.eventCount &&
                    <i className={analyticsCalculation(item?.eventCount, perValue?.eventCount) > 0 ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red'}></i>}
                  {Math.abs(analyticsCalculation(item?.eventCount, perValue?.eventCount)) + '%'}</span>
              </>
              }
            </>}
          </>
        )
      },
    },
  ];

  const tableId = 'campaign';
  const { pagination } = TablePagination(currentList, tableId, 10);

  return (
    <div className='section-block scroll-block mb-0' id='campaigns'>
      <div className='title-section'>
        <h2>Google Ads Campaign</h2>
      </div>
      <div className="gtable">
        <CustomTable
          bootstrap4
          keyField="id"
          data={currentList || []}
          columns={columns}
          pagination={pagination}
          loading={loadingData}
        />
      </div>
    </div>
  );
}

export default AdsCampaignList;
