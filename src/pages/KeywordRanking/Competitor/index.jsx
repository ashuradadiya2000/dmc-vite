import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  addGroupKeyworsInGroup,
  addTagKeywors,
  getCountriesList,
  CompetitorListData,
  getCompetitorSearch,
  DeleteKeyword,
  CompetitorCount,
} from '../../../services/keyword-ranking';
import { SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import LocationDatePicker from '../DatePicker';
import CompetitorTable from './competitor-table';
import { Modal, Spinner } from 'react-bootstrap';
import AddCompetitorModal from './add-competitor';
import moment from 'moment';
import ExportCompetitorKeyword from '../../../components/export-competitor-keyword';
import ExportCompetitorKeywordGroup from '../../../components/export-competitor-keyword/exportGroup';
import { BreadcrumbList, CreateProjectBtn, errorToast, isArrayValid, ProjectSettingBtn, safeAtob } from '../../../helper';
import SelectOrCreateGroup from './SelectOrCreateGroup';
import SelectOrCreateTag from './SelectOrCreateTag';
import LocationName from '../Details/components/location-name';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { useDebounce } from '../../../components/debounce';
import SeoExpiredCard from '../../../components/expired-card/seo-card';
import KeywordRankingDetail from '../Details';
import AddProjectPage from '../../AddProjectForm';
import AddKeywordsModal from '../../AddProjectForm/add-keywords';
import LogoSvg from '../../../components/logo';
import PageTopheader from '../../../components/connection-card/top-header';
import { RankingsIcons } from '../../../components/icons/icons';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../components/project-user-modal';

export default function Competitor() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryParams = new URLSearchParams(location.search);
  const [countryList, setCountryList] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const { start, end, customlist, custom } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [competitorData, setCompetitorData] = useState();
  const [competitorList, setCompetitorList] = useState([]);
  const [showKeywordModal, setShowKeywordModal] = useState(false);
  const { token, role, userPermissions } = useSelector((state) => state?.user);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const { id } = useParams();
  const [selectedViewMode, setSelectedViewMode] = useState(localStorage.getItem('view_mode_c') ?? 'list');
  const [showViewModa, setShowViewModa] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState([]);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const rank_tracker = localStorage.getItem('rank_tracker');
  const project_url = localStorage.getItem('project_url');
  const [countriesList, setCountriesList] = useState(false);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  useEffect(() => {
    (async () => {
      if (atob(id) && token && (rank_tracker === 'true' || role === 'super_admin')) {
        await getAllCountries();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id, countriesList]);

  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  useEffect(() => {
    if (countriesList) {
      getCompetitorList(countryList)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countriesList]);

  const getCompetitorList = async (country) => {
    try {
      setLoading(true);
      let formdata = new FormData();
      if (country && country?.length > 0 && country[0]?.country_id) {
        const defaultLoc = country.find((el) => el.location_id == selectedLocation?.location_id);
        if (defaultLoc?.location_id && defaultLoc?.country_id && defaultLoc?.search_engine) {
          formdata.append('country_id', defaultLoc?.country_id);
          formdata.append('location_id', defaultLoc?.location_id);
          formdata.append('search_engine', defaultLoc?.search_engine);
        } else {
          formdata.append('country_id', country[0]?.country_id);
          formdata.append('location_id', country[0]?.location_id);
          formdata.append('search_engine', country[0]?.search_engine);
        }
        formdata.append('view_mode', selectedViewMode);
        if (custom) {
          const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
          formdata.append('compareBy', "true")
          formdata.append('customDates', list)
        } else {
          if (start) {
            formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
          }
          if (end) {
            formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
          }
        }
        const { status, data } = await CompetitorListData(atob(id), formdata);
        if (status === 200) {
          setCompetitorList(data?.data?.compKeywords);
          setCompetitorData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);


    }
  };

  const [loadingTable, setLoadingTable] = useState(false);
  const getAllCountries = async () => {
    try {
      setLoadingTable(true);
      const { data, status } = await getCountriesList(atob(id));
      if (status === 200) {
        if (data?.data?.length == 0) {
          localStorage.setItem('project_url', false)
        } else {
          localStorage.setItem('project_url', true);
        }
        setCountryList(data?.data);
        var obj = data?.data.find((el) => el?.location_id == selectedLocation?.location_id && el?.search_engine == selectedLocation?.search_engine);
        if (obj?.location_id) {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: obj } });
        } else {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: data?.data[0] } });
        }
        if (custom) await getCompetitorList(data?.data);
      }
      setLoadingTable(false);
    } catch (error) {
      setLoadingTable(false);


    }
  };
  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchKeyword(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const handleSearchChange = (e) => {
    if (!e.target.value) {
      getCompetitorList(countryList);
    }
    setSearchValue(e.target.value);
  };

  const handleSearchKeyword = async (search) => {
    try {
      if (search) {
        const formdata = new FormData();
        formdata.append('country_id', selectedLocation?.country_id);
        formdata.append('location_id', selectedLocation?.location_id);
        formdata.append('search_engine', selectedLocation?.search_engine);
        formdata.append('view_mode', selectedViewMode);
        if (custom) {
          formdata.append('compareBy', "true")
          formdata.append('customDates', customlist)
        } else {
          if (start) {
            formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
          }
          if (end) {
            formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
          }
        }
        const { status, data } = await getCompetitorSearch(atob(id), formdata, search);
        if (status === 200) {
          setCompetitorList(data?.data?.compKeywords);
          setCompetitorData(data?.data);
        }
      }
    } catch (error) {


    }
  };

  const KeywordFilterByDateRage = async (start, end, custom) => {
    setCompetitorList([]);
    setSearchValue([]);
    try {
      setLoading(true);
      if (selectkeywords.length > 0) {
        document.querySelector('.selection-cell-header').click();
      }
      const formdata = new FormData();
      if (selectedLocation?.country_id) {
        formdata.append('country_id', selectedLocation?.country_id);
      }
      if (selectedLocation?.location_id) {
        formdata.append('location_id', selectedLocation?.location_id);
      }
      if (selectedLocation?.search_engine) {
        formdata.append('search_engine', selectedLocation?.search_engine);
      }
      formdata.append('view_mode', selectedViewMode);
      if (custom) {
        formdata.append('compareBy', "true")
        formdata.append('customDates', start)
      } else {
        if (start) {
          formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
        }
        if (end) {
          formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
        }
      }
      const { data, status } = await CompetitorListData(atob(id), formdata);
      if (status === 200) {
        setCompetitorList(data?.data?.compKeywords);
        setCompetitorData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getKeywordRankingByLocation = async (country_id, location_id, search_engine, startdate, enddate) => {
    setCompetitorList([]);
    setSearchValue([]);
    try {
      setLoading(true);
      const formdata = new FormData();
      formdata.append('country_id', country_id);
      formdata.append('location_id', location_id);
      formdata.append('search_engine', search_engine);
      formdata.append('view_mode', selectedViewMode);
      if (custom) {
        const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
        formdata.append('compareBy', "true")
        formdata.append('customDates', list)
      } else {
        if (startdate) {
          formdata.append('start_date', moment(startdate).format('YYYY-MM-DD'));
        }
        if (enddate) {
          formdata.append('end_date', moment(enddate).format('YYYY-MM-DD'));
        }
      }
      const { data, status } = await CompetitorListData(atob(id), formdata);
      if (status === 200) {
        setCompetitorList(data?.data?.compKeywords);
        setCompetitorData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getKeywordListByView = async (mode) => {
    localStorage.setItem('view_mode_c', mode);
    setCompetitorList([]);
    try {
      setLoading(true);
      let formdata = new FormData();
      if (selectedLocation && selectedLocation?.country_id) {
        setSelectkeywords('');
        formdata.append('country_id', selectedLocation?.country_id);
        formdata.append('location_id', selectedLocation?.location_id);
        formdata.append('search_engine', selectedLocation?.search_engine);
        formdata.append('view_mode', mode);
        if (start) {
          formdata.append('start_date', moment(start).format('YYYY-MM-DD'));
        }
        if (end) {
          formdata.append('end_date', moment(end).format('YYYY-MM-DD'));
        }
        const { status, data } = await CompetitorListData(atob(id), formdata);
        if (status === 200) {
          setCompetitorList(data?.data?.compKeywords);
          setCompetitorData(data?.data);
        }
        setSelectedViewMode(mode);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setSelectedViewMode(mode);


    }
  };

  const addToGroupAllKeyword = async (group) => {
    try {
      if (group) {
        const payload = {
          ...group,
          keywords: selectkeywords,
        };

        const { status } = await addGroupKeyworsInGroup(atob(id), payload);
        if (status === 200) {
          setCompetitorList([]);
          setCompetitorData([]);
          setSelectkeywords([]);
          setKeywordPosition([]);
          await getCompetitorList(countryList);
          await getKeywordListByView('group');
          localStorage.setItem('view_mode_c', 'group');
        }
      }
    } catch (error) {


    }
  };

  const addToTagKeyword = async (tag) => {
    try {
      if (tag) {
        const payload = {
          ...tag,
          keywords: selectkeywords,
        };
        const { status } = await addTagKeywors(atob(id), payload);
        if (status === 200) {
          setCompetitorList([]);
          setCompetitorData([]);
          setSelectkeywords([]);
          setKeywordPosition([]);
          await getCompetitorList(countryList);
          await getKeywordListByView('tag');
          localStorage.setItem('view_mode_c', 'tag');
        }
      }
    } catch (error) {


    }
  };

  const handleDeleteKeyword = async () => {
    try {
      setDeleteLoading(true);
      if (selectkeywords && selectkeywords?.length > 0) {
        let payload = {
          countryId: selectedLocation?.country_id,
          locationId: selectedLocation?.location_id,
        };
        if (checkedAll) {
          payload['flag'] = 'all';
          payload['keywords'] = selectkeywords;
        } else {
          payload['flag'] = '';
          payload['keywords'] = selectkeywords;
        }
        const { data, status } = await DeleteKeyword(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message);
          setCompetitorList(data?.data?.compKeywords);
          setCompetitorData(data?.data);
          setShowKeywordModal(false);
          setCheckedAll(false);
          setKeywordPosition([]);
          setSelectkeywords([]);
          await getCompetitorList(countryList);
        }
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

      errorToast(error);
    }
  };

  const handleCloseDeleteModal = () => setShowKeywordModal(false);
  const handleShowDeleteModal = () => setShowKeywordModal(true);
  const handleDropdownClick = () => {
    setShowViewModa(!showViewModa);
  };

  const [showCompetitor, setShowCompetitor] = useState(false);
  const [competitorTotalCount, setCompetitorTotalCount] = useState(null);

  const handleCompetitorCount = async () => {
    try {
      const { status, data } = await CompetitorCount(atob(id));
      if (status === 200) {
        setCompetitorTotalCount(data?.data)
      }
    } catch (error) {

    }
    setShowCompetitor(true);
  };
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

  const [showUpdateProject, setShowUpdateProject] = useState(false);
  const handleCloseUpdate = () => setShowUpdateProject(false);

  const [showAddKeyword, setShowAddKeyword] = useState(false);
  const handleCloseAddKeyword = () => setShowAddKeyword(false);

  const handleShowUpdate = () => {
    setCountriesList(false);
    localStorage.setItem('update_project', true);
    setShowUpdateProject(true);
  };

  const handleShowAddKeyword = () => {
    setCountriesList(false);
    setShowAddKeyword(true);
  };
  return (
    <>
      {rank_tracker === 'false' ? <SeoExpiredCard /> :
        <>
          {project_url === 'false' ?
            <KeywordRankingDetail />
            : <>
              <div className='title-list-block mb-2'>
                <BreadcrumbList
                  className='mb-0'
                  pageName="Keyword Competitor"
                  color="#2D023D"
                />
                <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                <ProjectSettingBtn handleShow={setCreateProject} />
              </div>
              <PageTopheader
                titleClassName="text-capitalize"
                projectName={project_name}
                bgColor="#4A2457"
                pageName={<h5><strong>Ranking</strong></h5>}
                iconName={<RankingsIcons />}
              />
              <div className="county-date-block mb-3">
                <LocationDatePicker
                  countryList={countryList}
                  onChangeCountry={getKeywordRankingByLocation}
                  onChangeDates={KeywordFilterByDateRage}
                />
                <div className="dropdown ms-auto">
                  <button className="btn btn-primary btn-sm dropdown-toggle" disabled={!userPermissions.includes('keyword_ranking')} type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
                    <i className="ri-settings-2-line font-size-14 me-2"></i> Ranking Settings
                  </button>
                  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                    <li className="dropdown-item" onClick={handleShowAddKeyword}>Add Keyword</li>
                    <li className="dropdown-item" onClick={handleShowUpdate}>Add Location</li>
                    <li className="dropdown-item" onClick={handleCompetitorCount}>Add Competitors</li>
                  </ul>
                </div>
              </div>
              {loadingTable ? <div className='table-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <div className="title-location-block">
                  <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
                  <LocationName />
                </div>
                <div className="button-groups mb-3">
                  <h4 className="g-title mb-0">Keyword Positions</h4>
                  <div className="app-search keyword-search-box">
                    <div className="position-relative">
                      <input type="search" className="form-control" placeholder="Search..." value={searchValue ?? ''} onChange={handleSearchChange} />
                      <span className="ri-search-line"></span>
                    </div>
                  </div>

                  {!selectkeywords?.length > 0 && (
                    <>
                      <div className="dropdown view-mode-dropdown">
                        <button
                          className="btn btn-primary btn-sm dropdown-toggle"
                          data-bs-toggle="dropdown"
                          onClick={handleDropdownClick}
                          disabled={!userPermissions.includes('keyword_ranking')}
                        >
                          View mode :
                          <span className="mx-2">
                            {selectedViewMode === '' ? 'list' : selectedViewMode.replace('_', ' ')}
                          </span>
                          <i className="ri-arrow-down-s-line "></i>
                        </button>
                        <ul className="dropdown-menu p-0">
                          <li key={0} onClick={() => getKeywordListByView('list')} className={selectedViewMode == "list" ? "active" : ""}>
                            <i className="ri-list-check"></i>
                            <span>List</span>
                          </li>
                          <li key={1} onClick={() => getKeywordListByView('group')} className={selectedViewMode == "group" ? "active" : ""}>
                            <i className="ri-folder-line"></i>
                            <span>Groups</span>
                          </li>
                          <li key={2} onClick={() => getKeywordListByView('tag')} className={selectedViewMode == "tag" ? "active" : ""}>
                            <i className="ri-price-tag-3-line"></i>
                            <span>Tags</span>
                          </li>
                        </ul>
                      </div>
                    </>
                  )}
                  {selectkeywords.length > 0 && (
                    <>
                      <SelectOrCreateGroup
                        groups={competitorData?.groupLists}
                        addtogroup={selectkeywords}
                        addToGroupAllKeyword={addToGroupAllKeyword}
                      />
                      <SelectOrCreateTag
                        taglist={competitorData?.tagLists}
                        addToTagKeyword={addToTagKeyword}
                      />
                    </>
                  )}
                  {selectedViewMode == 'list' && (
                    <>
                      <ExportCompetitorKeyword
                        csvdata={keywordPosition}
                        date_column={competitorData}
                        checkedAll={checkedAll}
                        showExport={showExport}
                        setShowExport={setShowExport}
                        defaultData={competitorList}
                        selectkeywords={selectkeywords}
                      />
                    </>
                  )}
                  {selectedViewMode != 'list' && (
                    <>
                      <ExportCompetitorKeywordGroup
                        csvdata={keywordPosition}
                        date_column={competitorData}
                        checkedAll={checkedAll}
                        showExport={showExport}
                        setShowExport={setShowExport}
                        defaultData={competitorList}
                        selectkeywords={selectkeywords}
                      />
                    </>
                  )}
                  <button
                    className="btn btn-md btn-danger btn-sm"
                    title="Delete"
                    onClick={handleShowDeleteModal}
                    disabled={!selectkeywords.length || !userPermissions.includes('keyword_ranking')}
                  >
                    <i className="ri-delete-bin-5-fill font-size-14"></i>
                  </button>
                </div>
                <div className="gtable keyword-positions-table competitor-table">
                  <CompetitorTable
                    data={competitorList}
                    date_column={competitorData?.competitorColumn}
                    setKeywordPosition={setKeywordPosition}
                    keywordPosition={keywordPosition}
                    viewMode={selectedViewMode}
                    groupLists={competitorData?.groupLists}
                    tagLists={competitorData?.tagLists}
                    selectkeywords={selectkeywords}
                    setSelectkeywords={setSelectkeywords}
                    setCheckedAll={setCheckedAll}
                    loading={loading}
                  />
                </div>
              </>}
            </>}
          <DeleteModal
            className="delete-keyword-modal"
            show={showKeywordModal}
            onHide={handleCloseDeleteModal}
            size={'md'}
            contentText="keywords"
            btnComponent={<button type="button" onClick={handleDeleteKeyword} disabled={deleteLoading} className="btn btn-danger btn-sm">
              Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
            </button>}
          />

          <Modal show={showAddKeyword} onHide={handleCloseAddKeyword} size={'xl'} className='project-flow-modal' fullscreen={true}>
            <>
              <div className="modal-body">
                <div className='logo-breadcrumb-block'>
                  <LogoSvg />
                  <div className="breadcrumb">
                    <li style={{ cursor: 'pointer' }} onClick={handleCloseAddKeyword}><i className="ri-arrow-left-s-line"></i>Back to Dashboard</li>
                  </div>
                </div>
                <div className='row project-card-item'>
                  <div className='col-md-12 col-xl-10 col-xxl-7 mx-auto'>
                    <div className='project-flow-title'>
                      <h4>Add Keywords</h4>
                    </div>
                    <div className='modal-inner-body'>
                      <AddKeywordsModal
                        setShowAddKeyword={setShowAddKeyword}
                        setStep='keyword_modal'
                        countryList={countryList}
                        competitor_page={true}
                        setCountriesList={setCountriesList}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          </Modal>
          <Modal show={showUpdateProject} onHide={handleCloseUpdate} size={'xl'} className='project-flow-modal' fullscreen={true}>
            <>
              <div className="modal-body">
                <AddProjectPage
                  setProjectPageShow={setShowUpdateProject}
                  ranking_page={true}
                  connection_page={true}
                  setCountriesList={setCountriesList}
                  defult_step='keyword_modal'
                  ranking_pageData={true}
                />
              </div>
            </>
          </Modal>

          <AddCompetitorModal
            setShowCompetitor={setShowCompetitor}
            showCompetitor={showCompetitor}
            getCompetitorList={getCompetitorList}
            competitorTotalCount={competitorTotalCount}
            handleCompetitorCount={handleCompetitorCount}
            countryList={countryList}
            setSearchValue={setSearchValue}
            competitor_page={true}
          />
        </>}
      <ProjectSettingModal
        updateItem={{ id: atob(id) }}
        handleClose={() => setCreateProject(false)}
        show={createProject}
      />
      <ProjectUserModal
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        userModalShow={userModalOpen}
        setUserModalShow={setUserModalOpen}
      />
    </>
  );
}
