import React, { useEffect, useState } from 'react'
import PageTopheader from '../../components/connection-card/top-header'
import Mainbanner from './banner';
import HealthScore from './health-score';
import BacklinksChart from './backlinks-chart';
import AdsCharts from './ads-chart';
import KeywordRanking from './ranking-chart';
import SocialMedia from './social-media';
import AnalyticsTable from './analytics-table';
import AnalyticsMetrics from './analytics-metrics';
import GSearchConsole from './search-console';
import ClientDatePicker from './datepicker';
import moment from 'moment';
import { useParams } from 'react-router-dom';
import { ProjectAllConnection } from '../../services/projects';
import { useSelector } from 'react-redux';
import usePermission from '../../helper/usePermission';
import { BreadcrumbList, CreateProjectBtn, errorToast, ProjectSettingBtn, safeAtob, safeBtoa } from '../../helper';
import ProjectUserModal from '../../components/project-user-modal';
import ProjectSettingModal from '../AgencyDashboard/components/project-setting';

const ClientDashboard = () => {
  const { id } = useParams();
  const { userPermissions } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const defultDate = moment().subtract(7, "days");
  const [connectionToken, setConnectionToken] = useState("");
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date()).format('YYYY-MM-DD') });
  const todays = new Date();
  todays.setDate(todays.getDate() - 2);
  const [dateStatus, setDateStatus] = useState('last_7d');
  const diffDays = moment(defultDate).add(1, 'days').diff(moment(defultDate), 'days');
  const addPastDate = moment(defultDate).subtract(diffDays, 'days').toLocaleString();
  const [dateYoutubeList, setYoutubeDateList] = useState({ start: moment(new Date(addPastDate)).format('YYYY-MM-DD'), end: moment(new Date(todays)).format('YYYY-MM-DD') });
  const [ga4PropertiesId, setGa4PropertiesId] = useState('');
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const [projectTitle, setProjectTitle] = useState(project_title);
  const { hasPermissions } = usePermission(userPermissions);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);

  useEffect(() => {
    if (id) {
      FetchAllConnection();
      localStorage.removeItem('payment_info');
      setTimeout(() => {
        const project_obj = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
        if (project_obj) {
          setProjectTitle(project_obj);
        }
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, project_title]);

  const FetchAllConnection = async () => {
    try {
      const { data, status } = await ProjectAllConnection(atob(id));
      if (status === 200) {
        setConnectionToken({
          project_name: data?.data?.title,
          ...data?.data,
        });
        localStorage.setItem('project_title', safeBtoa(data?.data?.title));
      }
    } catch (error) {
      errorToast(error);
    }
  };
  return (
    <>
      <div className='analytics-card'>
        <div className='title-list-block mb-2'>
          <BreadcrumbList
            className="mb-0"
            color="#2D023D"
          />
          <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
          <ProjectSettingBtn handleShow={setCreateProject} />
        </div>
        <PageTopheader
          urlName={projectTitle || project_title}
          projectName={project_name}
          bgColor="90deg, #16217A 0%, #CC415E 100%"
          pageName={<h5><strong>Welcome {userInfo ? `${userInfo?.first_name || ''} ${userInfo?.last_name || ''}`?.trim() : ''} </strong></h5>}
          calendarComponent={
            <ClientDatePicker
              callback={(start, end, _, periodvalue) => {
                setDateList({ start, end });
                setYoutubeDateList({ start, end });
                setDateStatus(periodvalue)
              }}
            />
          }
        />
        <div className='row g-4'>
          <div className={hasPermissions(['website_audit', 'view_website_audit']) ? 'col-xxl-9' : 'col-xl-12'}>
            <Mainbanner />
          </div>
          {hasPermissions(['website_audit', 'view_website_audit']) && <div className='col-xxl-3'>
            <HealthScore connectionFlag={connectionToken} />
          </div>
          }
          {hasPermissions(['backlinks', 'view_backlinks']) && <div className={hasPermissions(['facebook_ads', 'google_ads']) ? 'col-xl-8' : 'col-xl-12'}>
            <BacklinksChart connectionFlag={connectionToken} />
          </div>
          }
          {hasPermissions(['facebook_ads', 'google_ads']) && <div className={hasPermissions(['backlinks', 'view_backlinks']) ? 'col-xl-4' : 'col-xl-12'}>
            <AdsCharts connectionFlag={connectionToken} dateList={dateList} />
          </div>
          }
          {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) &&
            <div className='col-12'>
              <KeywordRanking connectionFlag={connectionToken} />
            </div>
          }
          {hasPermissions(['facebook', 'instagram', 'linkedin', 'youtube']) &&
            <div className='col-12'>
              <SocialMedia connectionFlag={connectionToken} dateList={dateList} dateYoutubeList={dateYoutubeList} dateStatus={dateStatus} />
            </div>}
          {hasPermissions(['google_analytics']) && <>
            <div className='col-12'>
              <AnalyticsMetrics connectionFlag={connectionToken} dateList={dateList} setGa4PropertiesId={setGa4PropertiesId} ga4PropertiesId={ga4PropertiesId} />
            </div>
            <div className='col-12'>
              <AnalyticsTable connectionFlag={connectionToken} dateList={dateList} ga4PropertiesId={ga4PropertiesId} />
            </div>
          </>}
          {hasPermissions(['gsc']) && <div className='col-12'>
            <GSearchConsole connectionFlag={connectionToken} dateList={dateList} />
          </div>
          }
        </div>
      </div>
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
  )
}

export default ClientDashboard
