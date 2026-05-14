import React, { useEffect, useState } from 'react'
import DashboardTable from './dashboard-table';
import { RankingOverview } from '../../services/keyword-ranking';
import { useDebounce } from '../../components/debounce';
import CustomPagination from '../../components/custom-pagination';
import { Modal } from 'react-bootstrap';
import AddProjectPage from '../AddProjectForm';
import SeoExpiredCard from '../../components/expired-card/seo-card';
import ProjectChartPage from '../AgencyDashboard/components/project-chart-page';
import { useSelector } from 'react-redux';
import { errorToast, safeBtoa } from '../../helper';

const RankingDashboardPage = () => {
  const { user } = useSelector((state) => state);
  const [loading, setLoading] = useState(false);
  const [projectList, setProjectList] = useState([]);
  const [searchValue, setSearchValue] = useState(null);
  const ranking_page = localStorage.getItem('ranking_page');
  const [rowParPage, setRowParPage] = useState(ranking_page ?? '10');
  const [isUpdated, setIsUpdated] = useState(false);
  const [sortValue, setSortValue] = useState(null);
  const rank_tracker = localStorage.getItem("rank_tracker");
  const [projectPageShow, setProjectPageShow] = useState(false);
  const handleCloseProjectPage = () => setProjectPageShow(false);
  const handleShowProjectPage = () => {
    setProjectPageShow(true);
    ['table_name', 'project_title', 'project_name', 'update_project', 'add_project_status']?.forEach(key => localStorage.removeItem(key));
  }

  const handleShowUpdate = (item) => {
    localStorage.setItem('project_name', btoa(item?.url));
    localStorage.setItem('table_name', btoa(item?.id));
    localStorage.setItem('project_title', safeBtoa(item?.title));
    localStorage.setItem("setup_project", false);
    localStorage.setItem('update_project', true);
    localStorage.setItem('ranking_project', true);
    localStorage.removeItem("ranking_dashboard");
    setProjectPageShow(true);
  };

  useEffect(() => {
    if (rank_tracker === 'true') {
      RankingProjectDetails();
      localStorage.setItem('ranking_page', ranking_page ?? '10');
      localStorage.removeItem('sub_cat_id');
    } else {
      localStorage.setItem('sub_cat_id', 'seo');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdated, rank_tracker]);

  const RankingProjectDetails = async () => {
    setProjectList([]);
    try {
      setLoading(true);
      const { data, status } = await RankingOverview(rowParPage);
      if (status === 200) {
        setProjectList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleChangePage = async (label) => {
    setProjectList([]);
    setSearchValue(null);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await RankingOverview(rowParPage ?? "10", '', label, '');
        if (status === 200) {
          setProjectList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }
  const handleShowRowParPage = async (val) => {
    setProjectList([]);
    setSearchValue(null);
    localStorage.setItem('ranking_page', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await RankingOverview(val, searchValue, '', '')
      if (status === 200) {
        setProjectList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }
  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchProject(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const handleSearchProject = async (e) => {
    try {
      if (e) {
        setSearchValue(e);
        const { status, data } = await RankingOverview(rowParPage ?? "10", e, '', '');
        if (status === 200) {
          setProjectList(data?.data);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  }

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      RankingProjectDetails();
    }
    setSearchValue(e.target.value);
  };


  const handleClearSearch = () => {
    setSearchValue('');
    RankingProjectDetails();
  };

  const handleSorting = async () => {
    setProjectList([]);
    try {
      setLoading(true);
      const { status, data } = await RankingOverview(rowParPage ?? "10", '', '', sortValue?.toUpperCase());
      if (status === 200) {
        setProjectList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }
  useEffect(() => {
    if (sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue])
  return (
    <>

      {rank_tracker === 'false' ? <>
        <div className='title-list-block'>
          <h5 className='mb-0'>Ranking Overview</h5>
        </div>
        <SeoExpiredCard />
      </> : <>
        {!user?.redirectPId && <div className='agency-dashboard-wrapper'>
          <ProjectChartPage activePage="keywords" />
        </div>}
        <DashboardTable
          loading={loading}
          data={projectList}
          handleSearchChange={handleSearchChange}
          searchValue={searchValue}
          handleShowUpdate={handleShowUpdate}
          handleShowProjectPage={handleShowProjectPage}
          handleClearSearch={handleClearSearch}
          setSortValue={setSortValue}
        />
        <div className='row g-3 align-items-center mt-1'>
          <div className='col'>
            <div className='show-pagination-block'>
              <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="0">Show All</option>
              </select>
            </div>
          </div>
          <div className='col-md-8'>
            <CustomPagination data={projectList} handleChangePage={handleChangePage} />
          </div>
        </div>
      </>}
      <Modal backdrop="static" keyboard={false} show={projectPageShow} onHide={handleCloseProjectPage} size="xl" centered className='project-flow-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setProjectPageShow}
              setIsUpdated={setIsUpdated}
              ranking_addProject={true} />
          </div>
        </>
      </Modal>
    </>
  )
}

export default RankingDashboardPage