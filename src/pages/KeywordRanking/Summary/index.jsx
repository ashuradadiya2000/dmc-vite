import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import TopPositionsChart from './components/top-positions-chart';
import SummaryTable from './components/summary-table';
import SummaryChart from './components/single-chart';
import { getKeywordsRankingSummary, getCountriesList } from '../../../services/keyword-ranking';
import { SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';
import LocationDatePicker from '../DatePicker';
import { Spinner } from 'react-bootstrap';
import LocationName from '../Details/components/location-name';
import ToolTipCustom from '../../../components/tooltip';
import PerFormanceSERP from './components/performance-serp';
import GainersLosers from './components/gainers-losers-table';
import SeoExpiredCard from '../../../components/expired-card/seo-card';
import KeywordRankingDetail from '../Details';
import { BreadcrumbList, CreateProjectBtn, LoadingMessage, ProjectSettingBtn, safeAtob } from '../../../helper';
import PageTopheader from '../../../components/connection-card/top-header';
import { RankingsIcons } from '../../../components/icons/icons';
import ProjectSettingModal from '../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../components/project-user-modal';
import RankingAiOverview from '../Details/components/ai-overview';

export default function KeywordRankingSummary() {
  const dispatch = useDispatch();
  const [detailsEventsList, setDetailsEventsList] = useState();
  const [countryList, setCountryList] = useState([]);
  const { start, end, custom, customlist } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const { token, role } = useSelector((state) => state?.user);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [loadingTable, setLoadingTable] = useState(false);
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
          // const list = isArrayValid(customlist)?.map((ele) => moment(ele).format('YYYY-MM-DD'))
          const firstDate = customlist?.[0];
          const lastDate = customlist?.slice(-1)[0];
          formdata.append('compareBy', "true")
          const list = [moment(firstDate).format('YYYY-MM-DD'), moment(lastDate).format('YYYY-MM-DD')]
          if (customlist?.length == 1) {
            formdata.append('customDates', firstDate)
          } else {
            formdata.append('customDates', list)
          }
        } else {
          if (start == end) {
            formdata.append('compareBy', "true")
            formdata.append('customDates', moment(start).format('YYYY-MM-DD'))
          } else {
            const list = [moment(start).format('YYYY-MM-DD'), moment(end).format('YYYY-MM-DD')]
            formdata.append('compareBy', "true")
            formdata.append('customDates', list)
          }
        }
        const { status, data } = await getKeywordsRankingSummary(atob(id), formdata);
        if (status === 200 && data?.data) {
          setDetailsEventsList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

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
        var obj = data?.data.find((el) => el?.location_id === selectedLocation?.location_id && el.search_engine === selectedLocation.search_engine);
        if (obj) {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: obj } });
          if (custom) await getKeywordList(obj, start, end, custom);
        } else {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: data?.data[0] } });
          if (custom) await getKeywordList(data?.data[0], start, end, custom);
        }
      }
      setLoadingTable(false);
    } catch (error) {
      setLoadingTable(false);

    }
  };

  const KeywordFilterByDateRage = async (start_date, end_date, iscustom) => {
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
        const firstDate = start_date?.[0];
        const lastDate = start_date?.slice(-1)[0];
        formdata.append('compareBy', "true")
        const list = [moment(firstDate).format('YYYY-MM-DD'), moment(lastDate).format('YYYY-MM-DD')]
        if (start_date?.length == 1) {
          formdata.append('customDates', firstDate)
        } else {
          formdata.append('customDates', list)
        }
      } else {
        if (start_date == end_date) {
          formdata.append('compareBy', "true")
          formdata.append('customDates', moment(start_date).format('YYYY-MM-DD'))
        } else {
          const list = [moment(start_date).format('YYYY-MM-DD'), moment(end_date).format('YYYY-MM-DD')]
          formdata.append('compareBy', "true")
          formdata.append('customDates', list)
        }
      }
      const { data, status } = await getKeywordsRankingSummary(atob(id), formdata);
      if (status === 200) {
        setDetailsEventsList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const getKeywordRankingByLocation = async (country_id, location_id, search_engine, start_date, end_date) => {
    try {
      setLoading(true);
      if (country_id && location_id && search_engine) {
        const formdata = new FormData();
        formdata.append('country_id', country_id);
        formdata.append('location_id', location_id);
        formdata.append('search_engine', search_engine);
        if (custom) {
          const firstDate = customlist?.[0];
          const lastDate = customlist?.slice(-1)[0];
          formdata.append('compareBy', "true")
          const list = [moment(firstDate).format('YYYY-MM-DD'), moment(lastDate).format('YYYY-MM-DD')]
          if (customlist?.length == 1) {
            formdata.append('customDates', firstDate)
          } else {
            formdata.append('customDates', list)
          }
        } else {
          if (start_date == end_date) {
            formdata.append('compareBy', "true")
            formdata.append('customDates', moment(start_date).format('YYYY-MM-DD'))
          } else {
            const list = [moment(start_date).format('YYYY-MM-DD'), moment(end_date).format('YYYY-MM-DD')]
            formdata.append('compareBy', "true")
            formdata.append('customDates', list)
          }
        }
        const { data, status } = await getKeywordsRankingSummary(atob(id), formdata);
        if (status === 200) {
          setDetailsEventsList(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);


    }
  };
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));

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
                  pageName="Ranking Summary"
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
              <RankingAiOverview />
              <div className="row mb-3">
                <div className="col-md-12 county-date-block">
                  <LocationDatePicker
                    countryList={countryList}
                    onChangeCountry={getKeywordRankingByLocation}
                    onChangeDates={KeywordFilterByDateRage}
                    summaryDate={true}
                  />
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
                <div className="card card-h-100">
                  <div className="card-body">
                    <div className="title-block flex-title mb-1">
                      <h4 className="g-title">Distribution of Top Positions <ToolTipCustom values="Discover how well your website performs in search engine rankings. Our tool provides valuable insights on the distribution of top positions for keywords across various search engines and time periods." /></h4>
                    </div>
                    {loading ? <LoadingMessage className='page-loading' /> : <>
                      <TopPositionsChart detailsEventsList={detailsEventsList} />
                    </>}
                  </div>
                </div>
                <SummaryChart />
                <SummaryTable detailsEventsList={detailsEventsList} loading={loading} />
              </>}
            </>}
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
