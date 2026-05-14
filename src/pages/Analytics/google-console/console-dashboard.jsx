import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { calculateSum, errorToast, isArrayValid, safeBtoa } from '../../../helper';
import { GSearchAccount, GSearchPropertyStore, GSearchMainReport, GscOverview } from '../../../services/google-console';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import { useSelector } from 'react-redux';

const ConsoleDashboardPage = () => {
  const { user } = useSelector((state) => state);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 6);
  const defultDate = moment().subtract(7, "days");
  const diffDays = moment(defultDate).add(6, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(addPastDate)).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const reporting = localStorage.getItem('ga_or_gsc');

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
  };
  const handleClose = () => {
    setAccountInfo([]);
    setSelectedProperty('');
    setAccountList('');
    setShow(false);
  };
  const handleShow = (item) => {
    setAccountList(item);
    if (item?.project_con_token_count == 1 && item?.gs_site_url == null) {
      GoogleSearchProperty(item);
    }
    setShow(true);
  };
  const [total, setTotal] = useState('');
  const [mainDataList, setMainDataList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * pageSize;
    const lastPageIndex = firstPageIndex + pageSize;
    return projectAllData?.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, projectAllData, pageSize]);

  const controller = new AbortController();
  useEffect(() => {
    if (reporting === 'true') {
      ConsoleProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'seo');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, isUpdated, reporting]);

  const ConsoleProjectDetails = async () => {
    // setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await GscOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          gs_site_url: item?.project_con_token?.gs_site_url ? item?.project_con_token?.gs_site_url : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.gs_site_url - a?.gs_site_url)
        setProjectAllData(sortData);
        setMainDataList(sortData.slice(0, pageSize));
        setTotal(sortData?.length);
        // fetchReportData(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    const fetchData = async (list) => {
      try {
        setDataLoading(true);
        for (let index = 0; index < list.length; index++) {
          const item = list[index];
          if (item?.project_con_token_count === 1 && item?.gs_site_url && item?.id) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const formData = new FormData();
              formData.append('siteUrl', item?.gs_site_url);
              formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
              formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
              const { data: metricsDataResponse, status: metricsDataStatus } = await GSearchMainReport(item?.id, formData, controller);
              if (metricsDataStatus === 200) {
                const clickSum = calculateSum(metricsDataResponse?.data?.currentGSCData?.map(el => el?.clicks));
                const impressionsSum = calculateSum(metricsDataResponse?.data?.currentGSCData?.map(el => el?.impressions));
                const ctrPercentage = metricsDataResponse?.data?.currentGSCData?.map(el => el?.ctr * 100).reduce((acc, curr) => acc + curr, 0);
                const ctrSumPercentage = ctrPercentage / metricsDataResponse?.data?.currentGSCData?.length;
                const positionSum = calculateSum(metricsDataResponse?.data?.currentGSCData?.map(el => el?.position));
                const positionSumPercentage = positionSum / metricsDataResponse?.data?.currentGSCData?.length;
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.metrics_click = clickSum ?? 0;
                    el.metrics_impressions = impressionsSum ?? 0;
                    el.metrics_ctr = ctrSumPercentage ?? 0;
                    el.metrics_position = positionSumPercentage ?? 0;
                    el.prevGSCData = metricsDataResponse?.data?.prevGSCData ?? 0;
                    el.positionleanth = metricsDataResponse?.data?.currentGSCData?.length ?? 0;
                    el.positionSum = positionSum ?? 0;
                    el.ctrPercentage = ctrPercentage ?? 0;
                  }
                });
                setTimeout(() => {
                  setMainDataList(updatedList);
                }, 300);
              }
              // setDataLoading(false);
            } catch (error) {
              updatedList[index].err_msg = error?.response?.data?.message;

            }
            if (controller.signal.aborted) { break; }
          } else {
            setMainDataList(list);
          }
        }
        setDataLoading(false);
      } catch (error) {
        console.error("Error in fetchData:", error);
      } finally {
        setDataLoading(false);
      }
    };
    if (currentTableData?.length > 0) {
      fetchData(currentTableData);
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, total, pageSize, currentPage]);

  const GoogleSearchProperty = async (item) => {
    try {
      setPropertyLoading(true);
      var { data, status } = await GSearchAccount(item?.id);
      if (status === 200) {
        setAccountInfo(data?.data);
      }
      setPropertyLoading(false);
    } catch (error) {
      setPropertyLoading(false);
      errorToast(error);
    }
  };

  const GoogleSearchPropertyStore = async (item) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
      }
      const formData = new FormData();
      formData.append('site_url', item?.siteUrl);
      var { data, status } = await GSearchPropertyStore(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        setAccountList('');
        setSelectedProperty('');
        navigate(`/project/${btoa(accountList?.id)}/google-console`);
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);

      errorToast(error);
    }
  };

  return (
    <>
      {reporting === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Google Console</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        {!user?.redirectPId && <div className='agency-dashboard-wrapper'>
          <ProjectChartPage activePage="gsc" />
        </div>}
        <DashboardTable
          loading={loading}
          setLoading={setLoading}
          handleShow={handleShow}
          setDateList={setDateList}
          handleShowAdd={handleShowAdd}
          ConsoleProjectDetails={ConsoleProjectDetails}
          mainData={mainDataList}
          projectAllData={projectAllData}
          dataLoading={dataLoading}
          setCurrentPage={setCurrentPage}
          total={total}
          currentPage={currentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          setMainDataList={setMainDataList}
        />

        <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
          <>
            <div className="modal-header ghead">
              <h5 className="modal-title">Google Search Properties</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">Url:</label>
                <SearchSelect
                  options={accountInfo || []}
                  getOptionLabel={(opt) => opt?.siteUrl}
                  getOptionValue={(opt) => opt?.siteUrl}
                  onChange={(item) => {
                    setSelectedProperty(item);
                  }}
                  placeholder="Select account"
                  value={selectedProperty ?? ''}
                  isLoading={propertyLoading}
                />
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedProperty || accountLoading} onClick={() => GoogleSearchPropertyStore(selectedProperty)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
            </div>
          </>
        </Modal>
        <Modal show={showAdd} onHide={handleCloseAdd} size="md" centered>
          <>
            <div className="modal-header ghead">
              <h5 className="modal-title">Add Project Details</h5>
              <button type="button" className="btn-close" onClick={handleCloseAdd}></button>
            </div>
            <div className="modal-body">
              <DashboardAddProject setIsUpdated={setIsUpdated} setShowAdd={setShowAdd} setUserModalShow={setUserModalShow} />
            </div>
          </>
        </Modal>
        {showAdd && <UserDashboardAssignProject
          setUserModalShow={setUserModalShow}
          userModalShow={userModalShow}
          setShowAdd={setShowAdd}
        />}
      </>}
    </>
  )
}

export default ConsoleDashboardPage