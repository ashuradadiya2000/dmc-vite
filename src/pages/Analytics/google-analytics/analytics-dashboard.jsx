import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { GaAccountDashboardProperty, GaMainMetrics, GaOverview, GaPropertyStore } from '../../../services/google-analytics';
import { errorToast, isArrayValid, safeBtoa } from '../../../helper';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import DashboardTable from './dashboard-table';
import DashboardAddProject from '../../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import { useSelector } from 'react-redux';

const AnalyticsDashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [show, setShow] = useState(false);
  const defultDate = moment().subtract(7, "days");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [selectedAccount, setSelectedAccount] = useState('');
  const [selectedProperties, setSelectedProperties] = useState('');
  const [accountList, setAccountList] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [propertyAccount, setPropertyAccount] = useState([]);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const reporting = localStorage.getItem('ga_or_gsc');

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
  };
  const handleClose = () => {
    setSelectedAccount('');
    setSelectedProperties('');
    setPropertyAccount([]);
    setShow(false);
  }
  const handleShow = (item) => {
    setAccountList(item);
    if (item?.project_con_token_count == 1 && item?.property_id == null) {
      GoogleAccountProperty(item);
    }
    setShow(true)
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
      OverviewProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'seo');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, isUpdated, reporting]);
  const OverviewProjectDetails = async () => {
    // setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await GaOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          property_id: item?.project_con_token?.ga_property_id ? item?.project_con_token?.ga_property_id : null,
          account_id: item?.project_con_token?.ga_account_id ? item?.project_con_token?.ga_account_id : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.property_id - a?.property_id)
        setProjectAllData(sortData);
        setMainDataList(sortData.slice(0, pageSize));
        setTotal(sortData?.length);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      

    }
  };

  useEffect(() => {
    const fetchData = async (list) => {
      try {
        setDataLoading(true);
        for (let index = 0; index < list.length; index++) {
          const item = list[index];
          if (item?.project_con_token_count === 1 && item?.account_id !== null && item?.property_id !== null) {
            if (controller.signal.aborted) { break; }
            if (item?.account_id) {
              const updatedList = [...list];
              try {
                const { data: accountDataResponse, status: accountDataStatus } = await GaAccountDashboardProperty(item?.id, controller);
                if (accountDataStatus === 200) {
                  const accountData = Array.isArray(accountDataResponse?.data?.accounts) ? accountDataResponse?.data?.accounts?.find(el => el?.accountId === item?.account_id) : null;
                  const propertyData = Array.isArray(accountData?.propertySummaries) ? accountData?.propertySummaries?.find(el => el?.propertyId === item?.property_id) : null;

                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.account_data = accountData;
                      el.accountname = accountData?.accountName;
                      el.property_name = propertyData?.propertyName;
                    }
                  });
                  setTimeout(() => {
                    setMainDataList(updatedList);
                  }, 300);
                }
              } catch (error) {
                updatedList[index].err_msg = error?.response?.data?.message;
                 
              }
            }
            if (controller.signal.aborted) { break; }
            if (item?.property_id) {
              try {
                const formData = new FormData();
                formData.append('propertyId', item?.property_id);
                formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
                formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
                formData.append('projectId', item?.id);
                const { data: metricsDataResponse, status: metricsDataStatus = 422 } = await GaMainMetrics(formData, controller);
                if (metricsDataStatus === 200) {
                  const updatedList = [...list];
                  updatedList.forEach((el) => {
                    if (el?.id === item?.id) {
                      el.cur_averageSessionDuration = metricsDataResponse?.data?.currentMetrics?.averageSessionDuration;
                      el.cur_bounceRate = metricsDataResponse?.data?.currentMetrics?.bounceRate;
                      el.cur_conversions = metricsDataResponse?.data?.currentMetrics?.conversions;
                      el.cur_engagedSessions = metricsDataResponse?.data?.currentMetrics?.engagedSessions;
                      el.cur_eventCount = metricsDataResponse?.data?.currentMetrics?.eventCount;
                      el.cur_sessions = metricsDataResponse?.data?.currentMetrics?.sessions;
                      el.cur_totalRevenue = metricsDataResponse?.data?.currentMetrics?.totalRevenue;
                      el.cur_totalUsers = metricsDataResponse?.data?.currentMetrics?.totalUsers;
                      el.metrics_data = metricsDataResponse?.data?.currentMetrics;
                      el.prev_metrics_data = metricsDataResponse?.data?.previousMetrics;
                    }
                  });
                  setTimeout(() => {
                    setMainDataList(updatedList);
                  }, 300);
                }
              } catch (error) {
                 
              }
            }
            if (controller.signal.aborted) { break; }
          } else {
            setMainDataList(list);
          }
        }
        setDataLoading(false);
      } catch (error) {
        console.error("Error in fetchData:", error);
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

  const GoogleAccountProperty = async (item) => {
    try {
      setPropertyLoading(true);
      var { data, status } = await GaAccountDashboardProperty(item?.id);
      if (status === 200) {
        setPropertyAccount(data?.data?.accounts);
      }
      setPropertyLoading(false);
    } catch (error) {
      setPropertyLoading(false);
       
      errorToast(error);
    }
  };

  const GooglePropertyStore = async (accountId, propertyId) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
      }
      const formData = new FormData();
      formData.append('gaAccountId', accountId);
      formData.append('gaPropertyId', propertyId);
      var { data, status } = await GaPropertyStore(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        setAccountList('');
        setSelectedAccount('');
        setSelectedProperties('');
        navigate(`/project/${btoa(accountList?.id)}/google-analytics`);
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
          <h5 className='mb-0'>Google Analytics</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        {!user?.redirectPId && <div className='agency-dashboard-wrapper'>
          <ProjectChartPage activePage="analytics" />
        </div>}
        <DashboardTable
          loading={loading}
          setLoading={setLoading}
          handleShow={handleShow}
          setDateList={setDateList}
          handleShowAdd={handleShowAdd}
          projectAllData={projectAllData}
          dataLoading={dataLoading}
          mainData={mainDataList}
          setCurrentPage={setCurrentPage}
          total={total}
          currentPage={currentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          setMainDataList={setMainDataList}
          OverviewProjectDetails={OverviewProjectDetails}
        />
        <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
          <>
            <div className="modal-header ghead">
              <h5 className="modal-title">Google Search Properties</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">Google Analytics accounts:</label>
                <SearchSelect
                  options={propertyAccount || []}
                  getOptionLabel={(opt) => opt?.accountName}
                  getOptionValue={(opt) => opt?.accountId}
                  onChange={(obj) => {
                    setSelectedAccount(obj);
                  }}
                  placeholder="Select account"
                  value={selectedAccount ?? ''}
                  isLoading={propertyLoading}
                />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Properties & Apps:</label>
                <SearchSelect
                  options={selectedAccount?.propertySummaries || []}
                  getOptionLabel={(opt) => opt.propertyName}
                  getOptionValue={(opt) => opt.propertyId}
                  onChange={(obj) => {
                    setSelectedProperties(obj);
                  }}
                  isDisabled={!selectedAccount}
                  placeholder="Select Properties"
                  value={selectedProperties ?? ''}
                />
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || !selectedProperties || accountLoading} onClick={() => GooglePropertyStore(selectedAccount?.accountId, selectedProperties?.propertyId)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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

export default AnalyticsDashboardPage