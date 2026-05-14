import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { isArrayValid, safeBtoa } from '../../../helper';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import { FacebookOverview, InstaStoreInsightAccount } from '../../../services/google-api';
import DashboardAddProject from '../../../components/dashbord-add-project';
import { InstaAccountsList, InstaOverviewDashboard } from '../../../services/instagram';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import DashboardTable from './dashboard-table';

const InstagramDashboardPage = () => {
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
    if (item?.insta_access_token && item?.insta_acc_id == null) {
      InstagramGetPages(item);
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
      InstagramProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, isUpdated, social_media_profiles]);

  const InstagramProjectDetails = async () => {
    setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await FacebookOverview('insta_access_token');
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          insta_acc_id: item?.project_con_token?.insta_acc_id ? item?.project_con_token?.insta_acc_id : null,
          insta_access_token: item?.project_con_token?.insta_access_token ? item?.project_con_token?.insta_access_token : null,
          ...item
        }));

        const sortData = arrList?.sort((a, b) => b?.insta_acc_id - a?.insta_acc_id)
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
          if (item?.insta_acc_id) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const payload = {
                project_id: item?.id,
                account_id: item?.insta_acc_id,
                date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
              }
              const { data, status } = await InstaOverviewDashboard(payload, controller);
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
                    el.account_name = curr_data?.username ? curr_data?.username : null;
                    el.curr_likes = curr_data?.likes ?? 0;
                    el.pre_likes = pre_data?.likes ?? 0;
                    el.curr_views = curr_data?.views ?? 0;
                    el.pre_views = pre_data?.views ?? 0;
                    el.curr_comments = curr_data?.comments ?? 0;
                    el.pre_comments = pre_data?.comments ?? 0;
                    el.curr_reach = curr_data?.reach ?? 0;
                    el.pre_reach = pre_data?.reach ?? 0;
                    el.curr_shares = curr_data?.shares ?? 0;
                    el.pre_shares = pre_data?.shares ?? 0;
                    el.curr_profile_views = curr_data?.profile_views ?? 0;
                    el.pre_profile_views = pre_data?.profile_views ?? 0;
                    el.schedule_posts = curr_data?.schedule_posts ?? 0;
                    el.total_posts = curr_data?.posts ?? 0;
                    el.total_followers = curr_data?.total_followers ?? 0;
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

  const InstagramGetPages = async (item) => {
    try {
      setLoadingData(true);
      const payload = {
        project_id: item?.id,
      }
      var { data, status } = await InstaAccountsList(payload);
      if (status === 200) {
        setAccountInfo(data?.data);
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);


    }
  };

  const InstagramStore = async (selectedAccount) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
        localStorage.setItem('insta_acc_id', selectedAccount?.id);
      }
      const formData = new FormData();
      formData.append('insta_acc_id', selectedAccount?.id);
      var { data, status } = await InstaStoreInsightAccount(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        localStorage.setItem('meta_access', 'true');
        setAccountList('');
        navigate(`/project/${btoa(accountList?.id)}/ins-insights`);
      }
      setAccountLoading(false);
    } catch (error) {
      setAccountLoading(false);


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
          InstagramProjectDetails={InstagramProjectDetails}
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
              <h5 className="modal-title">Connect Instagram Page</h5>
              <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className='modal-body'>
              <div className="form-group mb-3">
                <label className="form-label">Instagram page name:</label>
                <SearchSelect
                  options={accountInfo || []}
                  getOptionLabel={(opt) => opt?.name}
                  getOptionValue={(opt) => opt?.id}
                  onChange={(item) => {
                    setSelectedAccount(item);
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
              <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} onClick={() => InstagramStore(selectedAccount)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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
        {isUpdated && <UserDashboardAssignProject
          setUserModalShow={setUserModalShow}
          userModalShow={userModalShow}
          setShowAdd={setShowAdd}
        />}
      </>}
    </>
  )
}

export default InstagramDashboardPage