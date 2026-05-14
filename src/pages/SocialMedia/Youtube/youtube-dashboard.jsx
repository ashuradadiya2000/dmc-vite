import React, { useEffect, useMemo, useState } from 'react'
import { Modal } from 'react-bootstrap';
import moment from 'moment';
import { isArrayValid } from '../../../helper';
import { FacebookOverview } from '../../../services/google-api';
import DashboardAddProject from '../../../components/dashbord-add-project';
import DashboardTable from './dashboard-table';
import UserDashboardAssignProject from '../../../components/dashbord-add-project/user-assign-project';
import { YoutubeDashboardAccountsList, YoutubeDashboardMetricsData } from '../../../services/youtube';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';

const YoutubeDashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(false);
  const [projectAllData, setProjectAllData] = useState([]);
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const defultDate = moment().subtract(7, "days").toLocaleString();
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(addPastDate).format('YYYY-MM-DD'), end: moment(todays).format('YYYY-MM-DD') });
  const [showAdd, setShowAdd] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const handleCloseAdd = () => setShowAdd(false);
  const [userModalShow, setUserModalShow] = useState(false);
  const [lifeTimeDate, setLifeTimeDate] = useState('');
  const social_media_profiles = localStorage.getItem('social_media_profiles');

  const handleShowAdd = () => {
    setShowAdd(true);
    ['table_name', 'project_title', 'project_name']?.forEach(key => localStorage.removeItem(key));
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
      YoutubeProjectDetails();
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'social_and_ads');
    }
    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectCustomDate, isUpdated, social_media_profiles]);

  const YoutubeProjectDetails = async () => {
    // setProjectAllData([]);
    try {
      setLoading(true);
      const { data, status } = await FacebookOverview('youtube_token');
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          youtube_token: item?.project_con_token?.youtube_token ? item?.project_con_token?.youtube_token : null,
          ...item
        }));

        const sortData = arrList?.sort((a, b) => b?.youtube_token - a?.youtube_token)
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
          if (item?.youtube_token) {
            if (controller.signal.aborted) { break; }
            const updatedList = [...list];
            try {
              const { data, status } = await YoutubeDashboardAccountsList(item?.id, controller);
              if (status === 200) {
                setLifeTimeDate(data?.data?.published_at);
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
            try {
              const { data, status } = await YoutubeDashboardMetricsData(item?.id, moment(selectCustomDate?.start).format('YYYY-MM-DD'), moment(selectCustomDate?.end).format('YYYY-MM-DD'), '', controller);
              if (status === 200) {
                const updatedList = [...list];
                updatedList.forEach((el) => {
                  if (el?.id === item?.id) {
                    el.curr_views = data?.data?.curr?.views ?? 0;
                    el.pre_views = data?.data?.pre?.views ?? 0;
                    el.curr_shares = data?.data?.curr?.shares ?? 0;
                    el.pre_shares = data?.data?.pre?.shares ?? 0;
                    el.curr_likes = data?.data?.curr?.likes ?? 0;
                    el.pre_likes = data?.data?.pre?.likes ?? 0;
                    el.curr_comments = data?.data?.curr?.comments ?? 0;
                    el.pre_comments = data?.data?.pre?.comments ?? 0;
                    el.curr_subscriber = data?.data?.curr?.subscriber_gained ?? 0;
                    el.pre_subscriber = data?.data?.pre?.subscriber_gained ?? 0;
                    el.curr_watch_time = data?.data?.curr?.watch_time ?? 0;
                    el.pre_watch_time = data?.data?.pre?.watch_time ?? 0;
                  }
                });
                setMainDataList(updatedList);
              }
            } catch (error) {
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
  }, [selectCustomDate, total, pageSize, currentPage]);

  return (
    <>{social_media_profiles === 'false' ? <>
      <div className='title-list-block'>
        <h5 className='mb-0'>Social Media</h5>
      </div>
      <SocilaMediaExpiredCard />
    </> : <>
      <DashboardTable
        loading={loading}
        projectAllData={projectAllData}
        setProjectAllData={setProjectAllData}
        setLoading={setLoading}
        setSelectCustomDate={setSelectCustomDate}
        handleShowAdd={handleShowAdd}
        lifeTimeDate={lifeTimeDate}
        YoutubeProjectDetails={YoutubeProjectDetails}
        mainData={mainDataList}
        dataLoading={dataLoading}
        setCurrentPage={setCurrentPage}
        total={total}
        currentPage={currentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        setMainDataList={setMainDataList}
      />
    </>}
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

export default YoutubeDashboardPage