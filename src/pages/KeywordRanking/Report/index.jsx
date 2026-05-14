import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import moment from 'moment';
import { getKeywordsRankingSummary, getCountriesList, getKeywordsList, } from '../../../services/keyword-ranking';
import ListTable from './components/list-table';
import { BreadcrumbList, CreateProjectBtn, LoadingMessage, ProjectSettingBtn, SerpFeatures, errorToast, isArrayValid, safeAtob } from '../../../helper';
import { SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import { getAllCompanyList } from '../../../services/company';
import { url as globalurl } from '../../../global';
import ReportSetting from './components/report-setting';
import LocationDatePicker from '../DatePicker';
import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import LocationName from '../Details/components/location-name';
import ExportReportKeywordModal from '../../../components/export-report-keyword';
import SeoExpiredCard from '../../../components/expired-card/seo-card';
import KeywordRankingDetail from '../Details';
import { RankingsIcons } from '../../../components/icons/icons';
import PageTopheader from '../../../components/connection-card/top-header';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../components/project-user-modal';
import GainersLosers from '../Summary/components/gainers-losers-table';
import PerFormanceSERP from '../Summary/components/performance-serp';

export default function KeywordRankingReport() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [keywordPositionsData, setkeywordPositionsData] = useState([]);
  const [keywordPositionsList, setKeywordPositionsList] = useState([]);
  const [detailsEventsList, setDetailsEventsList] = useState([]);
  const [show, setShow] = useState(false);
  const [company, setCompany] = useState();
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [countryList, setCountryList] = useState([]);
  const { start, end, customlist, custom } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const [loading, setLoading] = useState(false);
  const { token, role, userPermissions } = useSelector((state) => state?.user);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [searchValue, setSearchValue] = useState([]);
  const rank_tracker = localStorage.getItem('rank_tracker');
  const project_url = localStorage.getItem('project_url');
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
  }, [token, id]);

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
        var obj = data?.data?.find((el) => el?.location_id === selectedLocation?.location_id && el?.search_engine === selectedLocation?.search_engine);
        if (obj?.location_id) {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: obj } });
          if (custom) {
            await getKeywordList(obj, start, end, custom);
            await getReportDataList(obj, start, end, custom);
          }
        } else {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: data?.data[0] } });
          if (custom) {
            await getKeywordList(data?.data[0], start, end, custom);
            await getReportDataList(data?.data[0], start, end, custom);
          }
        }
      }
      setLoadingTable(false);
    } catch (error) {
      setLoadingTable(false);

    }
  };

  const getReportDataList = async (country, start_date, end_date, manual) => {
    try {
      let formdata = new FormData();
      if (country && country?.country_id) {
        if (country) {
          formdata.append('country_id', country?.country_id);
          formdata.append('location_id', country?.location_id);
        }
        formdata.append('search_engine', country?.search_engine);
        if (manual) {
          if (start_date) {
            const list = isArrayValid(start_date)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
            formdata.append('compareBy', "true")
            formdata.append('customDates', list)
          } else {
            const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
            formdata.append('compareBy', "true")
            formdata.append('customDates', list)
          }
        } else {
          if (start_date) {
            formdata.append('start_date', moment(start_date).format('YYYY-MM-DD'));
          }
          if (end_date) {
            formdata.append('end_date', moment(end_date).format('YYYY-MM-DD'));
          }
        }
        const { status, data } = await getKeywordsRankingSummary(atob(id), formdata);
        if (status === 200) {
          setDetailsEventsList(data?.data);
        }
      }
    } catch (error) {


    }
  };

  const getKeywordList = async (country) => {
    try {
      setLoading(true);
      let formdata = new FormData();
      if (country && country?.country_id) {
        if (country) {
          formdata.append('country_id', country?.country_id);
          formdata.append('location_id', country?.location_id);
        }
        formdata.append('search_engine', country?.search_engine);
        if (custom) {
          const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'));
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
        const { status, data } = await getKeywordsList(atob(id), formdata);
        if (status === 200) {
          SerpFeatures(data?.data?.keyword_position?.data);
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          setkeywordPositionsData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {

      setLoading(false);

    }
  };

  const KeywordFilterByDateRage = async (start_date, end_date, iscustom) => {
    setKeywordPositionsList([]);
    setSearchValue([]);
    try {
      setLoading(true);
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
      if (iscustom) {
        const list = isArrayValid(start_date)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
        formdata.append('compareBy', "true")
        formdata.append('customDates', list)
      } else {
        if (start_date) {
          formdata.append('start_date', moment(start_date).format('YYYY-MM-DD'));
        }
        if (end_date) {
          formdata.append('end_date', moment(end_date).format('YYYY-MM-DD'));
        }
      }
      const { data, status } = await getKeywordsList(atob(id), formdata);
      if (status === 200) {
        SerpFeatures(data?.data?.keyword_position?.data);
        setkeywordPositionsData(data?.data);
        setKeywordPositionsList(data?.data?.keyword_position?.data);
        // dispatch({ type: SAVE_DATE_INFO, payload: { start: start, end: end, custom: iscustom}});
        await getReportDataList(selectedLocation, start_date, end_date, iscustom);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getKeywordRankingByLocation = async (country_id, location_id, search_engine, start_date, end_date) => {
    setKeywordPositionsList([]);
    setSearchValue([]);
    try {
      setLoading(true);
      if (country_id && location_id && search_engine) {
        const formdata = new FormData();
        formdata.append('country_id', country_id);
        formdata.append('location_id', location_id);
        formdata.append('search_engine', search_engine);
        if (custom) {
          const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
          formdata.append('compareBy', "true")
          formdata.append('customDates', list)
        } else {
          if (start_date) {
            formdata.append('start_date', moment(start_date).format('YYYY-MM-DD'));
          }
          if (end_date) {
            formdata.append('end_date', moment(end_date).format('YYYY-MM-DD'));
          }
        }
        const { data, status } = await getKeywordsList(atob(id), formdata);
        if (status === 200) {
          SerpFeatures(data?.data?.keyword_position?.data);
          setkeywordPositionsData(data?.data);
          setKeywordPositionsList(data?.data?.keyword_position?.data);
          const obj = {
            country_id, location_id, search_engine
          }
          await getReportDataList(obj, start_date, end_date, custom);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getAllCompany = async () => {
    try {
      if (token) {
        const { data, status } = await getAllCompanyList();
        if (status === 200) {
          setCompany(data?.data);
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const handleClose = () => setShow(false);

  const handleShow = () => {
    // setSelectedCompany(null);
    setShow(true);
    // if (rank_tracker === 'true' && userPermissions.includes('white_label')) {
    //   getAllCompany();
    // }
  };

  const handleGeneratePdf = async () => {
    try {
      const start_Date = customlist[0];
      const end_Date = customlist?.slice(-1)[0];
      if (moment(start).format('YYYY-MM-DD') !== 'Invalid date' && moment(end).format('YYYY-MM-DD') !== 'Invalid date') {
        if (custom) {
          var pdfUrl = globalurl + `/report-pdf-export?country_id=${selectedLocation?.country_id}&location_id=${selectedLocation?.location_id}&search_engine=${selectedLocation?.search_engine}&region=${selectedLocation?.region}&country_code=${selectedLocation?.countryCode}&projectId=${atob(id)}&compareBy=true&customDates=${moment(start_Date).format('YYYY-MM-DD')},${moment(end_Date).format('YYYY-MM-DD')}`;
        } else {
          var pdfUrl = globalurl + `/report-pdf-export?country_id=${selectedLocation?.country_id}&location_id=${selectedLocation?.location_id}&search_engine=${selectedLocation?.search_engine}&region=${selectedLocation?.region}&country_code=${selectedLocation?.countryCode}&projectId=${atob(id)}&compareBy=true&customDates=${moment(start).format('YYYY-MM-DD')},${moment(end).format('YYYY-MM-DD')}`;
        }
      } else {
        var pdfUrl = globalurl + `/report-pdf-export?country_id=${selectedLocation?.country_id}&location_id=${selectedLocation?.location_id}&search_engine=${selectedLocation?.search_engine}&region=${selectedLocation?.region}&country_code=${selectedLocation?.countryCode}&projectId=${atob(id)}`;
      }
      window.open(pdfUrl, '_blank');
    } catch (error) {

    }
  };

  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const [reportToggle, setReportToggle] = useState(false);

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
                  pageName="Report"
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
              <div className="row mb-3">
                <div className="col-md-12 county-date-block">
                  <LocationDatePicker
                    countryList={countryList}
                    onChangeCountry={getKeywordRankingByLocation}
                    onChangeDates={KeywordFilterByDateRage}
                  />
                  <div className="btn-groups ms-auto">
                    <div className="dropdown recheck-dropdown report-dropdown">
                      <button className="btn btn-primary btn-sm dropdown-toggle" disabled={!userPermissions.includes('keyword_ranking')} type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">Export Report</button>
                      <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                        <li className="dropdown-item" onClick={handleGeneratePdf}>
                          <i className="ri-download-line align-middle me-2"></i> Export PDF
                        </li>
                        <ExportReportKeywordModal
                          csvdata={keywordPosition}
                          date_column={keywordPositionsData}
                          checkedAll={checkedAll}
                          showExport={showExport}
                          setShowExport={setShowExport}
                          defaultData={keywordPositionsList}
                          selectkeywords={selectkeywords}
                        />
                      </ul>
                    </div>
                    {userPermissions.includes('keyword_ranking') && userPermissions.includes('white_label') ?
                      <button type="button" className="btn btn-primary btn-sm" disabled={!userPermissions.includes('keyword_ranking') && !userPermissions.includes('white_label')} onClick={() => handleShow(id)} >
                        <i className="ri-settings-2-line font-size-14 me-2"></i>Report Settings
                      </button> :
                      <OverlayTrigger
                        key="tooltip"
                        overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You have no access. Please contact your admin.</Tooltip>}
                      >
                        <button className="btn btn-primary btn-sm">
                          <i className="ri-settings-2-line font-size-14 me-2"></i>Report Settings
                        </button>
                      </OverlayTrigger>
                    }

                  </div>
                </div>
              </div>
              {loadingTable ? <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> : <>
                <div className="title-location-block">
                  <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
                  <LocationName />
                </div>
                <PerFormanceSERP detailsEventsList={detailsEventsList} loading={loading} />
                <GainersLosers
                  detailsEventsList={detailsEventsList}
                  dateColumn={detailsEventsList?.dateColumn}
                  loading={loading}
                />
                {loading ? <LoadingMessage className="page-loading" /> : <div className="gtable keyword-positions-table">
                  <ListTable
                    data={keywordPositionsList}
                    date_column={keywordPositionsData?.date_column}
                    loading={loading}
                    setKeywordPosition={setKeywordPosition}
                    keywordPosition={keywordPosition}
                    setCheckedAll={setCheckedAll}
                    setSelectkeywords={setSelectkeywords}
                    selectkeywords={selectkeywords}
                  />
                </div>}
              </>}
            </>}
          <Modal keyboard={false} show={show} onHide={handleClose} size={'md'}>
            <>
              <div className="modal-header ghead">
                <h5 className="modal-title"> Report Settings </h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
              </div>
              <ReportSetting
                company={company}
                setSelectedCompany={setSelectedCompany}
                selectedCompany={selectedCompany}
                setShow={setShow}
              />
            </>
          </Modal>
          {reportToggle && (
            <div
              className="bg-overly"
              onClick={() => {
                setReportToggle(false);
              }}
              onMouseEnter={() => setReportToggle(false)}
            ></div>
          )}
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
