import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast, isArrayValid, safeBtoa } from '../../../helper';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import DashboardTable from './dashboard-table';
import { FbMetaOverview, MetaStoreAccount } from '../../../services/google-api';
import { FbMetaAccounts, FbMetaOverviewDashboard } from '../../../services/facebook-meta';
import DashboardAddProject from '../../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ProjectChartPage from '../../AgencyDashboard/components/project-chart-page';
import { useSelector } from 'react-redux';

const FbMetaDashboardPage = () => {
  const { user } = useSelector((state) => state);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountLoading, setAccountLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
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
    if (item?.project_con_token_count == 1 && item?.fb_acc_id == null) {
    }
    FbMetaGetAccount(item);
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
      FbMetaProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, isUpdated, paid_ads]);

  const FbMetaProjectDetails = async () => {
    // setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await FbMetaOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          fb_acc_id: item?.project_con_token?.fb_acc_id ? item?.project_con_token?.fb_acc_id : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.fb_acc_id - a?.fb_acc_id)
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
          if (item?.project_con_token_count === 1 && item?.fb_acc_id !== null && item?.id) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const payload = {
                project_id: item?.id,
                account_id: item?.fb_acc_id,
                date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
              }
              const { data, status } = await FbMetaOverviewDashboard(payload, controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.account_name = data?.data?.curr_data?.name;
                    el.curr_reach = data?.data?.curr_data?.reach;
                    el.pre_reach = data?.data?.pre_data?.reach;
                    el.curr_impressions = data?.data?.curr_data?.impressions;
                    el.pre_impressions = data?.data?.pre_data?.impressions;
                    el.curr_spend = data?.data?.curr_data?.spend;
                    el.pre_spend = data?.data?.pre_data?.spend;
                    el.curr_clicks = data?.data?.curr_data?.clicks;
                    el.pre_clicks = data?.data?.pre_data?.clicks;
                    el.curr_cpc = data?.data?.curr_data?.cpc;
                    el.pre_cpc = data?.data?.pre_data?.cpc;
                    el.curr_cpm = data?.data?.curr_data?.cpm;
                    el.pre_cpm = data?.data?.pre_data?.cpm;
                    el.curr_ctr = data?.data?.curr_data?.ctr;
                    el.pre_ctr = data?.data?.pre_data?.ctr;
                    el.curr_cpp = data?.data?.curr_data?.cpp;
                    el.pre_cpp = data?.data?.pre_data?.cpp;
                    el.curr_data = data?.data?.curr_data;
                    el.pre_data = data?.data?.pre_data;
                    el.account_currency = data?.data?.pre_data?.account_currency ? data?.data?.pre_data?.account_currency : null;
                    el.curr_results_action = data?.data?.curr_data?.actions;
                    el.pre_results_action = data?.data?.pre_data?.actions;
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

  const FbMetaGetAccount = async (item) => {
    try {
      setLoadingData(true);
      const payload = {
        project_id: item?.id
      }
      var { data, status } = await FbMetaAccounts(payload);
      if (status === 200) {
        setAccountInfo(data?.data);
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);

      errorToast(error);
    }
  };

  const FbMetaStore = async (item) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
      }
      const formData = new FormData();
      formData.append('fb_acc_id', item?.id);
      var { data, status } = await MetaStoreAccount(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        localStorage.setItem('meta_access', 'true');
        setAccountList('');
        navigate(`/project/${btoa(accountList?.id)}/facebook`);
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
          <h5 className='mb-0'>Meta Ads</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        {!user?.redirectPId && <div className='agency-dashboard-wrapper'>
          <ProjectChartPage activePage="metaads" />
        </div>}
        <DashboardTable
          loading={loading}
          setProjectAllData={setProjectAllData}
          setLoading={setLoading}
          handleShow={handleShow}
          setSelectChartStatus={setSelectChartStatus}
          setSelectCustomDate={setSelectCustomDate}
          handleShowAdd={handleShowAdd}
          FbMetaProjectDetails={FbMetaProjectDetails}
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
              <h5 className="modal-title">Connect Facebok Ads Account</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">Account name:</label>
                <SearchSelect
                  options={accountInfo || []}
                  getOptionLabel={(opt) => opt?.name}
                  getOptionValue={(opt) => opt?.name}
                  onChange={(item) => {
                    setSelectedAccount(item);
                    localStorage.removeItem('fb_insight_id');
                  }}
                  placeholder="Select account"
                  value={selectedAccount ?? ''}
                  isLoading={loadingData}
                  formatOptionLabel={accountInfo => (
                    <div className="project-item">
                      <span>{accountInfo?.name?.replaceAll('_', ' ')}</span>
                    </div>
                  )}

                />
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} onClick={() => FbMetaStore(selectedAccount)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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

export default FbMetaDashboardPage