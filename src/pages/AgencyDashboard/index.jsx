import { useEffect, useState } from 'react'
import AgencyDateRangePicker from './datepicker';
import moment from 'moment';
import { AgencyDashboardIcons } from '../../components/icons';
import ProjectOverview from './components/project-overview';
import UserIncomeCard from './components/user-incomecard';
import TeamCard from './components/team-card';
import ProjectSliderCard from './components/project-slider';
import MainTable from './components/main-table';
import ProjectChartPage from './components/project-chart-page';
import { useSelector } from 'react-redux';
import { GetBlogList, GetTeamMember } from '../../services/agency-dashboard';
import DefultAvatar from '../../assets/images/default-avatar.png';
import { GetTeamsServices } from '../../services/teams';
import { errorToast, isArrayValid } from '../../helper';

const AgencyDashboardPage = ({ handleShowAdd }) => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { role } = useSelector((state) => state?.user);
  const { userTypeInfo } = useSelector((state) => state?.userTypeInfo);
  const defultDate = moment().subtract(29, "days");
  const end = moment().subtract(0, "day").toLocaleString();
  const [dateList, setDateList] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [dateRange, setDateRange] = useState({ value: 'LAST_30_DAYS', label: "Last 30 days" });
  const [allTeamData, setAllTeamData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [teamDataList, setTeamDataList] = useState([]);
  const [blogData, setBlogData] = useState([]);
  const [blogLoading, setBlogLoading] = useState(false);
  const signup_new = localStorage.getItem('signup_new');
  const [statusUpdate, setStatusUpdate] = useState(false);
  const [servicesList, setServicesList] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);

  const hasValidRole = ['other', 'sub_assign_user'].includes(role);
  const isAdminAgency = (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency';

  useEffect(() => {
    const hasValidDate = dateList?.start && dateList?.end;
    if (hasValidDate && hasValidRole || isAdminAgency) {
      GetTeamList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userTypeInfo, dateList]);

  useEffect(() => {
    if (hasValidRole || isAdminAgency) {
      fetchTeamsServices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userTypeInfo]);

  const GetTeamList = async () => {
    setTeamDataList([]);
    try {
      const start_date = moment(dateList?.start).format('YYYY-MM-DD');
      const end_date = moment(dateList?.end).format('YYYY-MM-DD');
      if (start_date && end_date) {
        setLoading(true);
        const { data, status } = await GetTeamMember(start_date, end_date);
        if (status === 200) {
          setTeamDataList(data?.data);
          setAllTeamData(data?.data);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error?.response?.status !== 406) {
        errorToast(error);
      }
    }
  };

  const fetchTeamsServices = async () => {
    try {
      setLoadingServices(true);
      const { data, status } = await GetTeamsServices();
      if (status === 200) {
        const dataList = isArrayValid(data?.data)?.map(option => ({
          value: option?.toLowerCase(),
          label: option?.replaceAll("_", " ")
        }));
        setServicesList(dataList);
      }
      setLoadingServices(false);
    } catch (error) {
      setLoadingServices(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    BlogList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const BlogList = async () => {
    try {
      setBlogLoading(true);
      const formData = new FormData();
      formData.append('id', '1709cf57-aeaa-464f-b3b8-946d9f881f86');
      formData.append('post_type', 'blogs');
      formData.append('category[0]', 'news');
      const { data, status } = await GetBlogList(formData);
      if (status === 200) {
        if (data?.data?.data?.length > 0) {
          const sortedData = data?.data?.data.sort((a, b) => new Date(b?.added_date) - new Date(a?.added_date));
          setBlogData(sortedData);
        }
      }
      setBlogLoading(false);
    } catch (error) {
      setBlogLoading(false);
      errorToast(error);
    }
  };

  return (
    <>
      {!signup_new ?
        // agency-page-wrapper
        <div className='agency-dashboard-wrapper'>
          {/* <div className='title-list-block flex-wrap'>
            <h5 className='page-title'>Welcome back, {userInfo?.first_name ? <span>{userInfo?.first_name}</span> : ' '}</h5>
            <div className='ms-auto'>
              <AgencyDateRangePicker
                callback={(start, end, _, periodvalue) => {
                  setDateList({ start, end });
                  setDateRange(periodvalue);
                }}
              />
            </div>
          </div>
          <div className='row agency-cards g-3 mb-3'>
            <div className={`col-lg-6 ${role === 'client' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'user' ? 'col-xxl-6' : role === 'executive' || role === 'manager' ? 'col-xxl-12' : 'col-xxl-6'}`}>
              <ProjectOverview
                dateList={dateList}
                dateRange={dateRange}
                statusUpdate={statusUpdate}
              />
            </div>

            {role === 'other' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency' ? <div className='col-lg-6 col-xxl-6'>
              <div className='row g-3'>
                <UserIncomeCard
                  dateList={dateList}
                />
              </div>
            </div> : ''}

            {role === 'client' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'user' ? <div className='col-lg-6'>
              <ProjectSliderCard blogData={blogData} blogLoading={blogLoading} />
            </div> : ''}
          </div>
          {role === 'other' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency' ? <div className='agency-cards'>
            <TeamCard dateRange={dateRange} allTeamData={allTeamData} teamDataList={teamDataList} setTeamDataList={setTeamDataList} loading={loading} servicesList={servicesList} loadingServices={loadingServices} />
          </div> : ''} */}

          <div className='title-list-block flex-wrap d-flex'>
            <h5 className='mb-0'><AgencyDashboardIcons />{userTypeInfo === 'agency' ? 'Agency' : ''} Dashboard</h5>
            <div className='title-list-block d-xl-flex mb-0 ms-auto d-none'>
            </div>
            <div className='ms-auto ms-xl-0'>
              <AgencyDateRangePicker
                className="agency-new-datepicker"
                callback={(start, end, _, periodvalue) => {
                  setDateList({ start, end });
                  setDateRange(periodvalue);
                }}
              />
            </div>
            <div className='project-logo-dropdown d-xxl-none'>
              <div className="url-logo">
                <img src={userInfo?.profile_url ? userInfo?.profile_url : DefultAvatar} alt="" />
              </div>
            </div>
          </div>
          <div className='row agency-cards g-3 mb-3'>
            <div className={`col-lg-6 ${role === 'client' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'user' ? 'col-xxl-6' : role === 'executive' || role === 'manager' ? 'col-xxl-12' : 'col-xxl-3'}`}>
              <ProjectOverview
                dateList={dateList}
                dateRange={dateRange}
                statusUpdate={statusUpdate}
              />
            </div>

            {role === 'other' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency' ? <div className='col-lg-6 col-xxl-9'>
              <div className='row g-3'>
                <UserIncomeCard
                  dateList={dateList}
                  statusUpdate={statusUpdate}
                />
                <div className='col-lg-7 d-none d-xxl-block'>
                  <TeamCard dateRange={dateRange} allTeamData={allTeamData} teamDataList={teamDataList} setTeamDataList={setTeamDataList} loading={loading} servicesList={servicesList} loadingServices={loadingServices} />
                </div>
                <div className='col-lg-5 d-none d-xxl-block'>
                  <ProjectSliderCard blogData={blogData} blogLoading={blogLoading} />
                </div>
              </div>
            </div> : ''}
            {role === 'client' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'user' ? <div className='col-lg-6'>
              <ProjectSliderCard blogData={blogData} blogLoading={blogLoading} />
            </div> : ''}
          </div>
          {role === 'other' || (role === 'admin' || role === 'sub_admin' || role === 'sub_assign_user') && userTypeInfo === 'agency' ? <div className='row agency-cards g-3 mb-3 d-flex d-xxl-none'>
            <div className='col-xl-6'>
              <TeamCard dateRange={dateRange} allTeamData={allTeamData} teamDataList={teamDataList} setTeamDataList={setTeamDataList} loading={loading} servicesList={servicesList} loadingServices={loadingServices} />
            </div>
            <div className='col-xl-6'>
              <ProjectSliderCard blogData={blogData} blogLoading={blogLoading} />
            </div>
          </div> : ''}
          <ProjectChartPage />
          <MainTable handleShowAdd={handleShowAdd} setStatusUpdate={setStatusUpdate} />
        </div> : ''
      }
    </>
  )
}

export default AgencyDashboardPage
