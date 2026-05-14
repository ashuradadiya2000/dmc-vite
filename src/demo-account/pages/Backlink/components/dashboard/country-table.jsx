import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import CustomProgressBar from '../../../../../components/custom-progressbar';
import { isArrayValid } from '../../../../../helper';
import { Modal, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import ExportTableData from '../../../../../components/common-table';

const CountryTableList = ({ data, loading, setStatus }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getName } = require('country-list');
  const [chartData, setChartData] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [showExport, setShowExport] = useState(false);
  const handleShow = () => {
    setShow(true)
  };
  useEffect(() => {
    if (data) {
      const domainDataList = data && Object.entries(data)?.map(([name, values]) => {
        return {
          name,
          values
        };
      });
      const totalValue = domainDataList?.reduce((sum, item) => sum + item?.values, 0);
      const dataList = isArrayValid(domainDataList)?.map(item => ({
        ...item,
        percentage: Math.round((item?.values / totalValue) * 100),
        status_color: Math.round((item?.values / totalValue) * 100) > 50 ? '#F5D969' : Math.round((item?.values / totalValue) * 100) > 80 ? '#5BD982' : '#FD6257'
      }));
      const sortData = dataList?.sort((a, b) => b?.values - a?.values)
      setChartData(sortData);
    }
  }, [data]);

  const columns = [
    {
      dataField: 'name',
      text: 'Country',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>
            {item?.name ? <span className='anchor-text-link' onClick={() => { localStorage.setItem("domain_zone", item?.name); setStatus("details"); navigate(`/demo/project/${id}/backlink?mode=backlinks`); }}>{item?.name === 'Other' ? item?.name : item?.name === 'WW' ? 'World Wide' : getName(item?.name)}</span> : '(No text)'}
          </>
        )
      },
    },
    {
      dataField: 'values',
      text: 'Ref. Domain',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.values ? item?.values : '-'}</>
        )
      },
    },
    {
      dataField: 'progress',
      text: 'Percentage',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>
            <div className='table-progressbar' style={{ '--bg-color': item?.status_color }}>
              <div className="progress">
                <CustomProgressBar progress={item?.percentage} hoverTooltip={false} label={`${item?.percentage}%`} />
              </div>
            </div>
          </>
        )
      },
    },
  ];
  return (
    <>
      <div className='card mb-0 card-progress-table'>
        <div className='title-text backlink-card-table-block'>
          <h6 className='mb-0'>COUNTRY</h6>
          <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="country"
          />
        </div>
        <div className='card-body p-3'>
          <div className="card-table main-table">
            <CustomTable
              bootstrap4
              keyField="id"
              data={chartData?.slice(0, 10) || []}
              columns={columns}
              loading={loading}
            />
          </div>
          <div className='view-report'><span onClick={handleShow}>View Full Report</span></div>
        </div>
      </div>
      <Modal scrollable={true} show={show} onHide={handleClose} keyboard={false} backdrop="static" centered className='backlink-modal'>
        <div className="modal-header ghead">
          <h5 className="modal-title">COUNTRY</h5>
          <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="country"
          />
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <div className="card-table">
            <CustomTable
              bootstrap4
              keyField="id"
              data={chartData || []}
              columns={columns}
              loading={loading}
            />
          </div>
        </div>
      </Modal>
    </>
  )
}

export default CountryTableList
