import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import { Spinner } from 'react-bootstrap';
import { calculateSum, formatCash, formatMoney, getPagination, isArrayValid, LoadingMessage } from '../../../../../../helper';

const DeviceChart = ({ data, loading }) => {
  const [deviceData, setDeviceData] = useState([]);

  useEffect(() => {
    if (data?.length > 0) {
      setDeviceData(data);
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [data]);

  const columns = [
    {
      dataField: 'dimensionType',
      text: 'device',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          <>{item?.dimensionType ? item?.dimensionType : '-'}</>
        )
      },
    },
    {
      dataField: 'clicks',
      text: 'clicks',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.clicks ? formatCash(item?.clicks) : '-'}</>
        )
      },
    },
    {
      dataField: 'impressions',
      text: 'impressions',
      headerStyle: () => {
        return { maxWidth: 200, minWidth: 100 };
      },
      formatter: (_, item) => {
        return (
          <>{item?.impressions ? formatCash(item?.impressions) : '-'}</>
        )
      },
    },
  ];

  const tableId = 'device_performance_table';
  const { pagination } = TablePagination(deviceData, tableId, 10);

  // const clicksSum = calculateSum(deviceData?.map(el => el?.clicks));
  const deviceDatad = [
    { name: "Desktop", image: "desktop.png", amount: 21293 },
    { name: "Laptop", image: "laptop.png", amount: 18928 },
    { name: "Tablet", image: "tablet.png", amount: 8298 },
    { name: "Mobile", image: "mobile.png", amount: 122 },
  ];

  return (
    <div className='card title-card-body google-charts-card'>
      <div className='card-body-header'>
        <h5>Device Performance</h5>
      </div>
      <div className='card-body'>
        {loading ? <LoadingMessage className="page-loading"/> : deviceData?.length > 0 ? <><div className='chart-card-block'>
          <div className='performance-small-card row g-3'>
            {isArrayValid(deviceDatad)?.map((el, index) => (
              <div key={index} className='col-sm-6 col-md-3'>
                <div className='device-card'>
                  <img src={require(`../../../../../../assets/images/gsc/${el?.image}`)} alt={el?.name} />
                  <span>{el?.name}</span>
                  <h6>{formatMoney(el?.amount)}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
          <div className="gtable">
            <CustomTable
              bootstrap4
              keyField="id"
              data={deviceData || []}
              columns={columns}
              pagination={getPagination(deviceData, pagination)}
              loading={loading}
            />
          </div>
        </> : <div className='center-loading'>No Data Found</div>}
      </div>
    </div>
  )
}

export default DeviceChart
