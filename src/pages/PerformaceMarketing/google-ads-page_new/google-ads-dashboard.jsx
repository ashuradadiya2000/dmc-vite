import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast, isArrayValid, safeBtoa } from '../../../helper';
import { GAdsOverview } from '../../../services/google-console';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import DashboardTable from './dashboard-table';
import { StoreGoogleCredentials } from '../../../services/google-api';
import { GadsOverview, GetAccounts, GoogleConnectLogin } from '../../../services/google-ads';
import DashboardAddProject from '../../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import { useSelector } from 'react-redux';

const GAdsDashboardPage = () => {
  const { user } = useSelector((state) => state);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "LAST_7_DAYS", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [propertyLoading, setPropertyLoading] = useState(false);
  const [accountList, setAccountList] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const paid_ads = localStorage.getItem('paid_ads');

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
  };
  const handleClose = () => {
    setAccountInfo([]);
    setSelectedAccount('');
    setAccountList('');
    setShow(false);
  };
  const handleShow = (item) => {
    setAccountList(item);
    if (item?.project_con_token_count == 1 && item?.g_ads_currency == null && item?.g_ads_customer_id == null && item?.g_ads_manager_id == null) {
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
    if (paid_ads === 'true') {
      getGadsProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, isUpdated, paid_ads]);

  const getGadsProjectDetails = async () => {
    setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await GAdsOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          g_ads_currency: item?.project_con_token?.g_ads_currency ? item?.project_con_token?.g_ads_currency : null,
          g_ads_customer_id: item?.project_con_token?.g_ads_customer_id ? item?.project_con_token?.g_ads_customer_id : null,
          g_ads_manager_id: item?.project_con_token?.g_ads_manager_id ? item?.project_con_token?.g_ads_manager_id : null,
          ...item
        }));

        const sortData = arrList?.sort((a, b) => b?.project_con_token_count - a?.project_con_token_count)
        setProjectAllData(sortData);
        setMainDataList(sortData.slice(0, pageSize));
        setTotal(sortData?.length);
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
          if (item?.project_con_token_count === 1 && item?.g_ads_customer_id !== null && item?.g_ads_manager_id !== null && item?.id) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const payload = {
                project_id: item?.id,
                customer_id: item?.g_ads_customer_id,
                manager_id: item?.g_ads_manager_id,
                date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
              }
              const { data, status } = await GadsOverview(payload, controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.account_name = (data?.curr_data?.account_name || data?.pre_data?.account_name) ?? null;
                    el.curr_optimization_score = data?.curr_data?.optimization_score ?? 0;
                    el.pre_optimization_score = data?.pre_data?.optimization_score ?? 0;
                    el.curr_ctr = data?.curr_data?.ctr ?? 0;
                    el.pre_ctr = data?.pre_data?.ctr ?? 0;
                    el.curr_impressions = data?.curr_data?.impressions ?? 0;
                    el.pre_impressions = data?.pre_data?.impressions ?? 0;
                    el.curr_clicks = data?.curr_data?.clicks ?? 0;
                    el.pre_clicks = data?.pre_data?.clicks ?? 0;
                    el.curr_cost = data?.curr_data?.cost ?? 0;
                    el.pre_cost = data?.pre_data?.cost ?? 0;
                    el.curr_conv = data?.curr_data?.conv ?? 0;
                    el.pre_conv = data?.pre_data?.conv ?? 0;
                    el.curr_cost_per_conv = data?.curr_data?.cost_per_conv ?? 0;
                    el.pre_cost_per_conv = data?.pre_data?.cost_per_conv ?? 0;
                    el.curr_cpc = data?.curr_data?.cpc ?? 0;
                    el.pre_cpc = data?.pre_data?.cpc ?? 0;
                    el.curr_cpm = data?.curr_data?.cpm ?? 0;
                    el.pre_cpm = data?.pre_data?.cpm ?? 0;
                    el.curr_data = data?.curr_data ?? 0;
                    el.pre_data = data?.pre_data ?? 0;
                  }
                });
                setTimeout(() => {
                  setMainDataList(updatedList);
                }, 300);
              }
            } catch (error) {
              updatedList[index].err_msg = error?.response?.data?.message;
               
            }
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
  }, [selectChartStatus, total, pageSize, currentPage]);

  const GoogleSearchProperty = async (item) => {
    try {
      if (item?.id) {
        let token;
        try {
          const loginPayload = {
            username: item?.id,
            password: "123456",
          };
          const { data: loginData, status: loginStatus } = await GoogleConnectLogin(loginPayload);
          if (loginStatus === 200) {
            token = loginData?.token;
          }
        } catch (error) {
           
          errorToast(error);
          return null;
        }
        setPropertyLoading(true);
        try {
          const accountPayload = {
            refreshToken: "True",
            mytoken: token,
          };
          const { data: accountData, status: accountStatus } = await GetAccounts(accountPayload);
          if (accountStatus === 200) {
            setAccountInfo(accountData);
          }
        } catch (error) {
          console.log("Account error", error);
          errorToast(error);
        }
        setPropertyLoading(false);
      }
    } catch (error) {
      setPropertyLoading(false);
       
      errorToast(error);
    }
  };

  const GoogleStoreCredentials = async (item) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
      }
      const formData = new FormData();
      formData.append('g_ads_customer_id', String(item?.customer_id));
      formData.append('g_ads_manager_id', String(item?.manager_account_linked));
      formData.append('g_ads_currency', item?.currency);
      var { status } = await StoreGoogleCredentials(accountList?.id, formData);
      if (status === 200) {
        toast.success('Google Credentials stored successfully');
        setAccountList('');
        navigate(`/project/${btoa(accountList?.id)}/google-ads`);
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);
       
      errorToast(error);
    }
  };

  return (
    <>
      {paid_ads === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Google Ads</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        {!user?.redirectPId && <div className='agency-dashboard-wrapper'>
          <ProjectChartPage activePage="googleads" />
        </div>}
        <DashboardTable
          loading={loading}
          setLoading={setLoading}
          handleShow={handleShow}
          setSelectChartStatus={setSelectChartStatus}
          setSelectCustomDate={setSelectCustomDate}
          handleShowAdd={handleShowAdd}
          getGadsProjectDetails={getGadsProjectDetails}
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
              <h5 className="modal-title">Account Info</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">Url:</label>
                <SearchSelect
                  options={accountInfo || []}
                  getOptionLabel={(opt) => opt?.description}
                  getOptionValue={(opt) => opt?.customer_id}
                  onChange={(item) => {
                    setSelectedAccount(item);
                  }}
                  placeholder="Select account"
                  value={selectedAccount ?? ''}
                  isLoading={propertyLoading}
                />
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} onClick={() => GoogleStoreCredentials(selectedAccount)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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

export default GAdsDashboardPage