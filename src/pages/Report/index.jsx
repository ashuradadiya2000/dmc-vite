import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import TablePagination from '../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../components/table';
import { CommonSearchBar, errorToast, getPagination, reportPeriodData } from '../../helper';
import { DeleteReport, GetReportBuilder, ReportPdfGen } from '../../services/report-builder';
import { toast } from 'react-toastify';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import moment from 'moment';
import DeleteModal from '../../components/common-modal/delete-modal';
import { url as globalurl } from '../../global';
import SearchSelect from '../../components/select';

const ReportPage = () => {
  const navigate = useNavigate();
  const [reportDataList, setReportDataList] = useState([]);
  const [reportAllData, setReportAllData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectTime, setSelectTime] = useState('');
  const [selectSort, setSelectSort] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfGenLoading, setPdfGenLoading] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [itemId, setItemId] = useState("");
  const pdf_gen_id = localStorage.getItem("pdf_gen_id");

  const fetchReportBuilder = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetReportBuilder();
      if (status === 200) {
        setReportDataList(data?.data);
        setReportAllData(data?.data);
        if (pdf_gen_id && data?.data?.length > 0) {
          fetchReportPdfGen(pdf_gen_id, data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    fetchReportBuilder();
  }, []);

  const fetchReportPdfGen = async (gen_id, dataList) => {
    try {
      const { data, status } = await ReportPdfGen(gen_id);
      if (status === 200) {
        const updatedData = dataList?.map(item =>
          item?.id === data?.data?.rbId ? { ...item, file_status: 1 } : item
        );
        setReportDataList(updatedData);
        setReportAllData(updatedData);
        localStorage.removeItem("pdf_gen_id");
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleShowDelete = (item) => {
    setItemId(item);
    setShowDelete(true);
  };

  const handleDeleteReport = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteReport(itemId?.id);
      if (status === 200) {
        setShowDelete(false);
        await fetchReportBuilder(data?.data);
        toast.success(data?.message);
        setItemId("");
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };

  const invoicePdfDownload = async (item) => {
    try {
      setPdfLoading(true);
      var url = globalurl + `/export-rb-pdf/${item?.id}`;
      window.open(url, '_blank');
      setPdfLoading(false);
    } catch (error) {
      setPdfLoading(false);
      errorToast(error);
    }
  };

  const handleFilterChange = (obj) => {
    setSelectTime(obj);
    if (reportAllData?.length > 0) {
      const filteredList = obj?.value === 'all' ? reportAllData : reportAllData?.filter((item) => item?.report_period === obj?.value);
      setReportDataList(filteredList ?? []);
    }
  };

  const periodTimeData = [
    { value: 'all', label: 'All' },
    ...reportPeriodData
  ];

  const columns = [
    {
      dataField: 'report_name',
      text: 'Report title',
      formatter: (_, item) => {
        return (
          <>{item?.report_name ?
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip"> {item?.report_name} </Tooltip>} >
              <span> {item?.report_name} </span>
            </OverlayTrigger>
            : '-'}
          </>
        )
      },
    },
    {
      dataField: 'updated_at',
      text: 'Updated',
      sort: true,
      formatter: (_, item) => {
        return (
          <>{item?.updated_at ? moment(item?.updated_at)?.format("MMM-DD YYYY") : '-'}</>
        )
      },
    },
    {
      dataField: 'file_status',
      text: 'Status',
      formatter: (_, item) => {
        return (
          <>
            {/* <span className={`status-block ${item?.scheduling === 0 ? 'danger-bg' : 'success-bg'}`}>{item?.scheduling === 1 ? 'Scheduled' : 'Incomplete'}</span> */}
            <span className={`status-block ${item?.file_status === 0 ? 'danger-bg' : 'success-bg'}`}>{item?.file_status === 1 ? 'Complete' : 'Processing...'}</span>
          </>
        )
      },
    },
    {
      dataField: 'report_period',
      text: 'Report Period',
      formatter: (_, item) => {
        return (
          <>{item?.report_period ?
            <span className='white-space'>
              {moment(item?.report_date_from)?.format("MMM-DD YYYY")} {item?.report_date_to ? <>- {moment(item?.report_date_to)?.format("MMM-DD YYYY")}</> : ''}
            </span>
            : '-'}</>
        )
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <>
            {item?.file_status === 0 ? <Spinner size='sm' /> : <div className="report-action-btn">
              <button className="p-1 text-primary" style={{ border: 0 }} onClick={() => navigate(`/update-report/${btoa(item?.id)}`)}>
                <i className="ri-pencil-fill font-size-16"></i>
              </button>
              <button className="p-1 text-primary" disabled={pdfLoading} style={{ border: 0 }} onClick={() => invoicePdfDownload(item)}>
                {pdfLoading ? <Spinner size='sm' /> : <i className="ri-download-2-line font-size-16"></i>}
              </button>
              <div className="dropdown more-dropdown-menu">
                <button className="p-1 text-primary dropdown-toggle" style={{ border: 0 }} type="button" id={item?.id} data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill font-size-16"></i>
                </button>
                <ul className="dropdown-menu" aria-labelledby={item?.id}>
                  <li className="dropdown-item text-danger" onClick={() => handleShowDelete(item)}>
                    <i className="ri-delete-bin-5-fill font-size-16"></i>Delete
                  </li>
                </ul>
              </div>
            </div>
            }
          </>
        )
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };
  const tableId = 'blog-list';
  const { pagination } = TablePagination(reportDataList, tableId, 10);
  return (
    <>
      <div className='report-builder-wrapper'>
        <div className="breadcrumb mb-3">
          <li><Link to="/project">Home</Link></li>
          <li>Report</li>
        </div>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={reportDataList || []}
          columns={columns}
          search
        >
          {
            props => (
              <>
                <div className="title-list-block flex-wrap d-flex">
                  <h5 className='mb-0'>Report</h5>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <div className='btn-action-block'>
                    <SearchSelect
                      options={periodTimeData || []}
                      getOptionLabel={(opt) => `Date time:` + opt.label}
                      getOptionValue={(opt) => opt.value}
                      value={selectTime}
                      placeholder="Date time"
                      onChange={(el) => handleFilterChange(el)}
                      formatOptionLabel={(option, { context }) =>
                        context === "menu" ? (
                          <div className="item-name">{option?.label}</div>
                        ) : (
                          <div className="selected-item">
                            Date time: <strong>{option?.label}</strong>
                          </div>
                        )
                      }
                      className="datetime-dropdown-menu"
                    />
                    {/* <SearchSelect
                      options={sortByData || []}
                      getOptionLabel={(opt) => `Sort By:` + opt.label}
                      getOptionValue={(opt) => opt.value}
                      value={selectSort}
                      placeholder="Sort By"
                      onChange={(el) => setSelectSort(el)}
                      formatOptionLabel={(option, { context }) =>
                        context === "menu" ? (
                          <div className="item-name">{option?.label}</div>
                        ) : (
                          <div className="selected-item">
                            Sort By: <strong>{option?.label}</strong>
                          </div>
                        )
                      }
                      className="sortby-dropdown-menu"
                    /> */}

                    <button className='btn btn-sm btn-primary' onClick={() => navigate('/create-report')}><i className="ri-add-circle-line"></i>Create Report</button>
                  </div>
                </div>
                <div className="gtable">
                  <CustomTable
                    {...props.baseProps}
                    selectRow={selectRow}
                    pagination={getPagination(reportDataList, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>

      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        custom_content={true}
        contentText='Are you sure you want to delete this report? You can’t undo this action!'
        btnComponent={<button type="button" onClick={handleDeleteReport} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default ReportPage
