import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { errorToast, isArrayValid, safeBtoa } from '../../../helper';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import DashboardTable from '../facebook/dashboard-table';
import { FacebookOverview, MetaStoreInsightAccount } from '../../../services/google-api';
import { FacebookOverviewDashboard, FbMetaPages } from '../../../services/facebook-meta';
import DashboardAddProject from '../../../components/dashbord-add-project';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';

const FacebookDashboardPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "last_7d", 'selectCustomDate': false, 'periodName': "Last 7 Days" });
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
  const social_media_profiles = localStorage.getItem('social_media_profiles');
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
    if (item?.fb_insight_token && item?.fb_insight_id) {
      FacebookGetPages(item);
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
    if (social_media_profiles === 'true') {
      FbMetaProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, isUpdated, social_media_profiles]);

  const FbMetaProjectDetails = async () => {
    // setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await FacebookOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          fb_insight_id: item?.project_con_token?.fb_insight_id ? item?.project_con_token?.fb_insight_id : null,
          fb_insight_token: item?.project_con_token?.fb_insight_token ? item?.project_con_token?.fb_insight_token : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.fb_insight_id - a?.fb_insight_id)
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
          if (item?.fb_insight_token && item?.fb_insight_id !== null && item?.id) {
            setDataLoading(true);
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const payload = {
                project_id: item?.id,
                page_id: item?.fb_insight_id,
                access_token: item?.fb_insight_token,
                date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
              }
              const { data, status } = await FacebookOverviewDashboard(payload, controller);
              if (status === 200) {
                const curr_data = {
                  ...data?.curr_data?.insight,
                  ...data?.curr_data
                }
                const pre_data = {
                  ...data?.pre_data?.insight,
                  ...data?.pre_data
                }
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.account_name = curr_data?.name ? curr_data?.name : null;
                    el.schedule_posts = curr_data?.schedule_posts ?? 0;
                    el.curr_like = curr_data?.like ?? 0;
                    el.curr_follower = curr_data?.follower ?? 0;
                    el.curr_posts = curr_data?.posts ?? 0;
                    el.curr_impression = curr_data?.impression ?? 0;
                    el.curr_engagement = curr_data?.engagement ?? 0;
                    el.curr_link_clicks = curr_data?.link_clicks ?? 0;
                    el.curr_engagement = curr_data?.engagement ?? 0;
                    el.pre_like = pre_data?.like ?? 0;
                    el.pre_follower = pre_data?.follower ?? 0;
                    el.pre_posts = pre_data?.posts ?? 0;
                    el.pre_impression = pre_data?.impression ?? 0;
                    el.pre_link_clicks = pre_data?.link_clicks ?? 0;
                    el.pre_engagement = pre_data?.engagement ?? 0;
                    el.curr_data = curr_data?.insight;
                    el.pre_data = pre_data?.insight;
                  }
                });
                setTimeout(() => {
                  setMainDataList(updatedList);
                }, 300);
              }
              setDataLoading(false);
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

  const FacebookGetPages = async (item) => {
    try {
      setLoadingData(true);
      const payload = {
        project_id: item?.id,
        code: item?.fb_insight_token,
      }
      var { data, status } = await FbMetaPages(payload);
      if (status === 200) {
        setAccountInfo(data?.data);
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);
       
      
    }
  };

  const FacebookStore = async (selectedAccount) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
        localStorage.setItem('fb_insight_id', selectedAccount?.id);
        localStorage.setItem('fb_insight_token', selectedAccount?.access_token);
      }
      const formData = new FormData();
      formData.append('fb_insight_id', selectedAccount?.id);
      formData.append('fb_insight_token', selectedAccount?.access_token);
      var { data, status } = await MetaStoreInsightAccount(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        localStorage.setItem('meta_access', 'true');
        setAccountList('');
        navigate(`/project/${btoa(accountList?.id)}/facebook-insights`);
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);
       
      errorToast(error);
    }
  };

  return (
    <>
      {social_media_profiles === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Social Media</h5>
        </div>
        <SocilaMediaExpiredCard />
      </> : <>
        <DashboardTable
          loading={loading}
          setProjectAllData={setProjectAllData}
          setLoading={setLoading}
          handleShow={handleShow}
          setSelectChartStatus={setSelectChartStatus}
          setSelectCustomDate={setSelectCustomDate}
          handleShowAdd={handleShowAdd}
          FbMetaProjectDetails={FbMetaProjectDetails}
          projectAllData={projectAllData}
          mainData={mainDataList}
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
              <h5 className="modal-title">Connect Facebook Ads Account</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">FB page name:</label>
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
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} onClick={() => FacebookStore(selectedAccount)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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

export default FacebookDashboardPage