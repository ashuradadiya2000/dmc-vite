import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import CustomProgressBar from '../../../../../components/custom-progressbar';
import { isArrayValid } from '../../../../../helper';
import { Modal, Spinner } from 'react-bootstrap';
import ExportTableData from '../../../../../components/common-table';
import { useNavigate, useParams } from 'react-router-dom';

const TopBacklinksTableList = ({ data, loading, setStatus }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [chartData, setChartData] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [showExport, setShowExport] = useState(false);
  const handleShow = () => {
    setShow(true)
  };
  useEffect(() => {
    if (data) {
      const totalValue = data?.reduce((sum, item) => sum + item?.count, 0);
      const dataList = isArrayValid(data)?.map(item => ({
        ...item,
        percentage: Math.round((item?.count / totalValue) * 100),
        status_color: Math.round((item?.values / totalValue) * 100) > 50 ? '#F5D969' : Math.round((item?.values / totalValue) * 100) > 80 ? '#5BD982' : '#FD6257'
      }));
      setChartData(dataList);
    }
  }, [data]);

  const columns = [
    {
      dataField: 'anchor',
      text: 'Anchor text',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.anchor ? <span className='anchor-text-link' onClick={() => { localStorage.setItem("anchor_text", item?.anchor); setStatus("details"); navigate(`/demo/project/${id}/backlink?mode=backlinks`); }}>{item?.anchor}</span> : '(No text)'}</>
        )
      },
    },
    {
      dataField: 'count',
      text: 'Backlinks',
      headerStyle: () => {
        return { width: '33%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.count ? item?.count : '-'}</>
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
          <h6 className='mb-0'>TOP BACKLINK ANCHORS</h6>
          <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="top_backlink_anchors"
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
          <h5 className="modal-title">TOP BACKLINK ANCHORS</h5>
          <ExportTableData
            csvdata={chartData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="top_backlink_anchors"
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

export default TopBacklinksTableList
