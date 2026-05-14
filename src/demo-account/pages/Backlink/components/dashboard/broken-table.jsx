import React, { useEffect, useState } from 'react'
import CustomTable from '../../../../../components/table';
import CustomProgressBar from '../../../../../components/custom-progressbar';
import { Spinner } from 'react-bootstrap';
import ExportTableData from '../../../../../components/common-table';

const BrokenTableList = ({ data, loading }) => {
  const [tableData, setTableData] = useState([]);
  const [progressValue, setProgressValue] = useState("");
  const [showExport, setShowExport] = useState(false);

  useEffect(() => {
    if (data?.broken_backlink_data_list) {
      const totalUrl = data?.broken_backlink_data_list?.length;
      const TotalPercentage = (totalUrl * 100) / data?.backlink_count;
      setProgressValue(TotalPercentage)
      setTableData(data?.broken_backlink_data_list);
    }
  }, [data]);

  const columns = [
    {
      dataField: 'url',
      text: 'URL',
      headerStyle: () => {
        return { width: '50%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <span className='broken-url'>{item?.url ? item?.url : '-'}</span>
        )
      },
    },
    {
      dataField: 'status_code',
      text: 'status code',
      headerClasses: 'white-space',
      headerStyle: () => {
        return { width: '25%', minWidth: '110px' };
      },
      formatter: (_, item) => {
        return (
          <>{item?.status_code ? item?.status_code : '-'}</>
        )
      },
    },
    {
      dataField: 'rank',
      text: 'Domains Trust',
      headerClasses: 'white-space',
      headerStyle: () => {
        return { width: '25%', minWidth: '110px', };
      },
      formatter: (_, item) => {
        return (
          <>{item?.rank ? item?.rank : '-'}</>
        )
      },
    },
  ];
  return (
    <>
      <div className='card mb-0 broken-chart'>
        <div className='title-text title-tab-block'>
          <h6 className='mb-0'>BROKEN BACKLINKS</h6>
          <ExportTableData
            csvdata={tableData}
            showExport={showExport}
            setShowExport={setShowExport}
            page_name="broken_backlinks"
          />
        </div>
        {loading ?
          <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
          tableData?.length > 0 ?
            <div className='card-body p-3 pt-4'>
              <div className="progress">
                <CustomProgressBar progress={progressValue?.toFixed(2) ?? 0} hoverTooltip={true} brokenTooltip={data?.broken_backlink_data_list?.length} />
              </div>
              <div className="card-table">
                <CustomTable
                  bootstrap4
                  keyField="id"
                  data={tableData || []}
                  columns={columns}
                  loading={loading}
                />
              </div>
            </div> :
            <div className='page-loading'><h6>Hooray! No Broken Links Found!</h6> </div>
        }
      </div>
    </>
  )
}

export default BrokenTableList
