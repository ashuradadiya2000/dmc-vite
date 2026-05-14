import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal, Spinner } from 'react-bootstrap';
import moment from 'moment';
import { calculateSum, isArrayValid, safeBtoa } from '../../../helper';
import SearchSelect from '../../../components/select';
import { toast } from 'react-toastify';
import { FacebookOverview, LinkedinStoreInsightAccount } from '../../../services/google-api';
import DashboardAddProject from '../../../components/dashbord-add-project';
import DashboardTable from './dashboard-table';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import { InsightsPostData, LinkedinDashboardAccountDetails, LinkedinAccountsList, LinkedinInteractions } from '../../../services/linkedin';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';

const LinkedinDashboardPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(30, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [show, setShow] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [accountInfo, setAccountInfo] = useState([]);
  const [accountInfoError, setAccountInfoError] = useState('');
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
    if (item?.linkedin_access_token && item?.linkedin_page_id == null) {
      LinkedinGetPages(item);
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
      LinkedinProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, isUpdated, social_media_profiles]);

  const LinkedinProjectDetails = async () => {
    setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await FacebookOverview('linkedin_access_token');
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          linkedin_page_id: item?.project_con_token?.linkedin_page_id ? item?.project_con_token?.linkedin_page_id : null,
          linkedin_access_token: item?.project_con_token?.linkedin_access_token ? item?.project_con_token?.linkedin_access_token : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.linkedin_page_id - a?.linkedin_page_id)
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
          if (item?.linkedin_page_id !== null && item?.id) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const { data, status } = await LinkedinDashboardAccountDetails(item?.id, item?.linkedin_page_id, controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.account_name = data?.data?.name;
                  }
                });
                setMainDataList(updatedList);
              }
            } catch (error) {
              updatedList[index].err_msg = error?.response?.data?.message;

            }
            if (controller.signal.aborted) { break; }
            try {
              const { data, status } = await LinkedinInteractions(item?.id, moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), item?.linkedin_page_id, controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.curr_followers = data?.data?.current?.organic_count + data?.data?.current?.paid_count ?? 0;
                  }
                });
                setMainDataList(updatedList);
              }
            } catch (error) {

            }

            if (controller.signal.aborted) { break; }
            try {
              const { data, status } = await InsightsPostData(item?.id, moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), item?.linkedin_page_id, controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  const dataList = data?.data && Object.entries(data?.data)?.map(([timestamp, values]) => {
                    return {
                      timestamp,
                      ...values
                    };
                  });
                  const uniqueVisitors = calculateSum(isArrayValid(dataList)?.map(el => el?.uniqueImpressionsCount));
                  const visitors = calculateSum(isArrayValid(dataList)?.map(el => el?.impressionCount));
                  const engagement = dataList && dataList?.reduce((acc, cur) => acc + (cur?.engagement ?? 0), 0);
                  const engagementCount = (engagement / dataList?.length) * 100;
                  if (el?.id === item?.id) {
                    el.unique_visitors = uniqueVisitors ? uniqueVisitors : 0;
                    el.visitors = visitors ? visitors : 0;
                    el.engagement = engagementCount ? engagementCount : 0;
                  }
                });
                setMainDataList(updatedList);
              }
            } catch (error) {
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
  }, [selectCustomDate, total, pageSize, currentPage]);

  const LinkedinGetPages = async (item) => {
    try {
      setLoadingData(true);
      var { data, status } = await LinkedinAccountsList(item?.id);
      if (status === 200) {
        setAccountInfo(data?.data);
      }
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);

      setAccountInfoError(error?.response?.data?.message);
    }
  };

  const LinkedinStore = async (selectedAccount) => {
    try {
      setAccountLoading(true);
      if (accountList?.project_con_token_count == 1) {
        localStorage.setItem('project_name', btoa(accountList?.url));
        localStorage.setItem('table_name', btoa(accountList?.id));
        localStorage.setItem('project_title', safeBtoa(accountList?.title));
        localStorage.setItem('linkedin_page_id', selectedAccount?.id);
      }
      const formData = new FormData();
      formData.append('linkedin_page_id', selectedAccount?.id);
      var { data, status } = await LinkedinStoreInsightAccount(accountList?.id, formData);
      if (status === 200) {
        toast.success(data?.message);
        localStorage.setItem('linkedin_access', 'true');
        setAccountList('');
        navigate(`/project/${btoa(accountList?.id)}/linkedin-insights`);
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
          dataLoading={dataLoading}
          projectAllData={projectAllData}
          setProjectAllData={setProjectAllData}
          setLoading={setLoading}
          handleShow={handleShow}
          setSelectCustomDate={setSelectCustomDate}
          handleShowAdd={handleShowAdd}
          LinkedinProjectDetails={LinkedinProjectDetails}
          mainData={mainDataList}
          setCurrentPage={setCurrentPage}
          total={total}
          currentPage={currentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          setMainDataList={setMainDataList}
        />
      </>}
      <Modal show={show} onHide={handleClose} size={'md'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Connect Linkedin Page</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="form-group mb-3">
              <label className="form-label">Linkedin page name</label>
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
                  <div className="account-page-item">
                    <span>{accountInfo?.name}</span>
                    <small>{accountInfo?.username}</small>
                  </div>
                )}
              />
              {accountInfoError && <small className="text-danger">{accountInfoError}</small>}
            </div>
          </div>
          <div className='modal-footer'>
            <button type='button' className='btn btn-secondary btn-sm ms-auto' onClick={handleClose}> Cancel </button>
            <button type='button' className='btn btn-primary btn-sm' disabled={!selectedAccount || accountLoading} onClick={() => LinkedinStore(selectedAccount)}> Connect {accountLoading && <Spinner className="ms-2" size='sm' />}</button>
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
    </>
  )
}

export default LinkedinDashboardPage