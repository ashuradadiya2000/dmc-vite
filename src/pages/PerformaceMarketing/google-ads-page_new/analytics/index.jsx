import { useEffect, useState } from 'react';
import CampaignsTable from './components/campaigns-table';
import KeywordTable from './components/keyword-table';
import PerformanceData from './components/performance-chart';
import { GetCampaignsGraph, GetCampaignsList, GetKeywordList } from '../../../../services/google-ads';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import LocationData from './components/location-chart';
import DevicesData from './components/devices-chart';
import GoogleDateRangePicker from '../../datepicker';
import OptimizationScore from './components/optimization-score';
import moment from 'moment';
import PageTopheader from '../../../../components/connection-card/top-header';
import { GoogleAdsIcon } from '../../../../components/icons/icons';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import { useSelector } from 'react-redux';
import AISummaryCard from '../../../../components/summary-ai';
import { BreadcrumbList, CreateProjectBtn, isArrayValid, ProjectSettingBtn } from '../../../../helper';
import ProjectSettingModal from '../../../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../../../components/project-user-modal';
import { useParams } from 'react-router-dom';
import { GadsCaptain } from '../../../../services/google-api';
import ChangeHistoryTable from './components/change-history-table';

const AnalyticsTab = ({ loadingDestroy, customerId, managerId, googleCurrency, accountList, googleToken, handleCredentialsDestroy, showDisconnect, setShowDisconnect }) => {
  const { id } = useParams();
  const [campaignInfo, setCampaignInfo] = useState(null);
  const [keywordInfo, setkeywordInfo] = useState(null);
  const [allData, setAllData] = useState(null);
  const [campaignsLoading, setCampaignsLoading] = useState(false);
  const [keywordLoading, setKeywordLoading] = useState(false);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "LAST_7_DAYS", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [selectStatus, setSelectStatus] = useState({ value: 'Active', label: "All Active" })
  const [selectKeywordStatus, setSelectKeywordStatus] = useState({ value: 'All', label: "All" })
  const [keywordAllData, setKeywordAllData] = useState(null);
  const [campaignDataList, setCampaignDataList] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));
  const handleCloseDisconnect = () => setShowDisconnect(false);
  const [compareCampaignData, setCompareCampaignData] = useState(null);
  const [campaignDataGraphList, setCampaignDataGraphList] = useState([]);
  const [graphLoading, setGraphLoading] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [openCollapse, setOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);

  const getDaysDifference = (startDate, endDate) => {
    const start = moment(startDate);
    const end = moment(endDate);
    return end.diff(start, 'days');
  };

  const subtractDays = (dateString, days) => {
    return moment(dateString).subtract(days, 'days').format('YYYY-MM-DD');
  };
  const adjustedStartDate = moment(selectCustomDate?.start).subtract(1, 'day').format('YYYY-MM-DD');
  const daysToSubtract = getDaysDifference(adjustedStartDate, selectCustomDate?.end);
  const compareDate = {
    start: subtractDays(selectCustomDate?.start, daysToSubtract),
    end: subtractDays(selectCustomDate?.end, daysToSubtract)
  };

  const handleShowDisconnect = () => {
    setShowDisconnect(true);
  };
  useEffect(() => {
    if (customerId && managerId || googleToken) {
      CampaignsList();
      CompareCampaignsGraph();
      if (selectChartStatus?.periodvalue !== "ALL_TIME") {
        CompareCampaignsList();
      }
      if (selectChartStatus?.periodvalue === "ALL_TIME") {
        setCompareCampaignData(null);
      }
    }
    if (!googleToken) {
      setAiData(null);
      setOpenCollapse(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, customerId])

  const CampaignsList = async () => {
    setCampaignInfo([]);
    try {
      setCampaignsLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetCampaignsList(payload);
      if (status === 200) {
        if (data?.length > 0) {
          GroupList(data);
          setCampaignDataList(data);
        }
      }
      setCampaignsLoading(false);
    } catch (error) {
      setCampaignsLoading(false);

      toast.error(error?.response?.data?.message || 'GAds something went wrong');
    }
  };
  const CompareCampaignsGraph = async () => {
    setCampaignDataGraphList([])
    try {
      setGraphLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetCampaignsGraph(payload);
      if (status === 200) {
        if (data?.length > 0) {
          setCampaignDataGraphList(data);
        }
      }
      setGraphLoading(false);
    } catch (error) {
      setGraphLoading(false);

      toast.error(error?.response?.data?.message || 'GAds something went wrong');
    }
  };
  const CompareCampaignsList = async () => {
    setCompareCampaignData(null);
    try {
      setGraphLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: "CUSTOM" + ' ' + moment(compareDate?.start).format('YYYY-MM-DD') + ' ' + moment(compareDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetCampaignsGraph(payload);
      if (status === 200) {
        if (data?.length > 0) {
          const cost = data?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0);
          const conv = data?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0);
          const cost_per_conv = cost / conv;
          const obj = {
            impressions: data?.reduce((acc, cur) => acc + (cur?.impressions ?? 0), 0),
            clicks: data?.reduce((acc, cur) => acc + (cur?.clicks ?? 0), 0),
            conv: data?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0),
            conv_value: data?.reduce((acc, cur) => acc + (cur?.conv_value ?? 0), 0),
            cost: data?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0),
            // cost_per_conv: data?.reduce((acc, cur) => acc + (cur?.cost_per_conv ?? 0), 0),
            cost_per_conv: cost_per_conv,
            cpm: data?.reduce((acc, cur) => acc + (cur?.cpm ?? 0), 0),
            cpc: data?.reduce((acc, cur) => acc + (cur?.cpc ?? 0), 0),
            ctr: data?.reduce((acc, cur) => acc + (cur?.ctr ?? 0), 0),
            conv_rate: data?.reduce((acc, cur) => acc + (cur?.conv_rate ?? 0), 0),
            interactions: data?.reduce((acc, cur) => acc + (cur?.interactions ?? 0), 0),
            interaction_rate: data?.reduce((acc, cur) => acc + (cur?.interaction_rate ?? 0), 0),
          }
          setCompareCampaignData(obj);
        }
      }
      setGraphLoading(false);
    } catch (error) {
      setGraphLoading(false);

    }
  };

  useEffect(() => {
    if (customerId && managerId || googleToken) {
      KeywordList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectChartStatus, customerId])

  const KeywordList = async () => {
    setkeywordInfo([]);
    try {
      setKeywordLoading(true);
      let payload = {
        refreshToken: "True",
        mytoken: googleToken,
        customer_id: String(customerId),
        manager_id: String(managerId),
        date_range: selectChartStatus?.selectCustomDate === false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate?.end).format('YYYY-MM-DD'),
      };
      var { data, status } = await GetKeywordList(payload);
      if (status === 200) {
        if (data?.length > 0) {
          setkeywordInfo(data);
          setKeywordAllData(data);
        }
      }
      setKeywordLoading(false);
    } catch (error) {
      setKeywordLoading(false);

    }
  };

  const statusList = [
    { value: 'All', label: "All" },
    { value: 'Active', label: "All Active" },
    { value: 'Removed', label: "All But Removed" }
  ]

  const GroupList = (list) => {
    if (selectChartStatus?.periodvalue === "ALL_TIME") {
      setCampaignInfo(list);
      setAllData(list);
    } else {
      if (list && list?.length > 0) {
        const groups = {};
        const countArr = [];
        for (const item of list) {
          const filterArr = list?.filter((ele) => ele?.campaign_id === item?.campaign_id);
          groups[item?.campaign_id] = filterArr;
        }
        for (const key in groups) {
          if (Object.hasOwnProperty.call(groups, key)) {
            const element = groups[key];
            let obj = {
              date_label: element[0]?.date,
              campaign_id: element[0]?.campaign_id,
              campaign_name: element[0]?.campaign_name,
              start_date: element[0]?.start_date,
              status: element[0]?.status,
              impressions: element?.reduce((acc, cur) => acc + (cur?.impressions ?? 0), 0),
              clicks: element?.reduce((acc, cur) => acc + (cur?.clicks ?? 0), 0),
              conv: element?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0),
              conv_value: element?.reduce((acc, cur) => acc + (cur?.conv_value ?? 0), 0),
              cost: element?.reduce((acc, cur) => acc + (cur?.cost ?? 0), 0),
              cost_per_conv: element?.reduce((acc, cur) => acc + (cur?.cost_per_conv ?? 0), 0),
              cpm: element?.reduce((acc, cur) => acc + (cur?.cpm ?? 0), 0),
              cpc: element?.reduce((acc, cur) => acc + (cur?.cpc ?? 0), 0),
              ctr: element?.reduce((acc, cur) => acc + (cur?.ctr ?? 0), 0),
              conv_rate: element?.reduce((acc, cur) => acc + (cur?.conv_rate ?? 0), 0),
              interactions: element?.reduce((acc, cur) => acc + (cur?.interactions ?? 0), 0),
              interaction_rate: element?.reduce((acc, cur) => acc + (cur?.interaction_rate ?? 0), 0),
            };
            countArr.push(obj);
          }
        }
        const campaignData = selectStatus?.value === "Active" ? countArr?.filter((el) => el?.status === selectStatus?.value) : countArr;
        setCampaignInfo(campaignData);
        setAllData(countArr);
      }
    }
  };

  const handleFilterChange = (item) => {
    const selectedStatus = item?.value
    if (selectedStatus === "All") {
      setCampaignInfo(allData);
    } else if (selectedStatus === "Active") {
      const filterList = campaignInfo?.filter((el) => {
        return el?.status === selectedStatus
      })
      setCampaignInfo(filterList);
    } else if (selectedStatus === "Removed") {
      const filterList = allData?.filter((el) => {
        return el?.status !== selectedStatus
      })
      setCampaignInfo(filterList);
    }
    setSelectStatus(item);
  }

  const keywordStatusList = [
    { value: 'All', label: "All" },
    { value: 'PAUSED', label: "Paused" },
    { value: 'ENABLED', label: "Enabled" }
  ]

  const handleKeywordFilter = (item) => {
    const selectedStatus = item?.value
    if (selectedStatus === "All") {
      setkeywordInfo(keywordAllData);
    } else if (selectedStatus === "PAUSED") {
      const filterList = keywordAllData?.filter((el) => {
        return el?.status === selectedStatus
      })
      setkeywordInfo(filterList);
    } else if (selectedStatus === "ENABLED") {
      const filterList = keywordAllData?.filter((el) => {
        return el?.status === selectedStatus
      })
      setkeywordInfo(filterList);
    }
    setSelectKeywordStatus(item);
  }

  const handleSubmitCaptain = async (key) => {
    const isCurrentlyOpen = openCollapse === key;

    if (isCurrentlyOpen) {
      setOpenCollapse(null);
      return;
    }

    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setOpenCollapse(key);

    try {
      const payload = {
        dateRange: selectChartStatus?.periodvalue === "ALL_TIME" ? selectChartStatus?.periodvalue : `CUSTOM ${moment(selectCustomDate?.start).format('YYYY-MM-DD')} ${moment(selectCustomDate?.end).format('YYYY-MM-DD')}`,
      };

      const { data, status } = await GadsCaptain(atob(id), payload);
      if (status === 200) {
        setAiData(data?.data);
      }
    } catch (error) {
      console.error("error", error);
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 3000);
    }
  };

  const tabItems = [
    { key: 'overview', label: 'Overview' },
    { key: 'history', label: 'Change History' },
  ];

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <>
      <div className='connections-wrapper'>
        <div className='title-list-block mb-2'>
          <BreadcrumbList
            className='mb-0'
            pageName="Google Ads"
            color="#1E8D3E"
          />
          <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
          <ProjectSettingBtn handleShow={setCreateProject} />
        </div>
        <PageTopheader
          urlName={accountList?.description}
          projectName={project_name}
          bgColor="42.95deg, #1E8D3E 0%, #52BE71 96.67%"
          pageName={<h5><strong>Google</strong> Ads</h5>}
          iconName={<GoogleAdsIcon />}
          calendarComponent={
            <GoogleDateRangePicker
              callback={(start, end, _, periodvalue, selectCustomDate) => {
                if (userPermissions.includes('google_ads')) {
                  setSelectChartStatus({ periodvalue, selectCustomDate });
                  setSelectCustomDate({ start, end });
                  if (selectChartStatus?.periodvalue === "ALL_TIME") {
                    setSelectStatus({ value: 'All', label: "All" });
                  } else {
                    setSelectStatus({ value: 'Active', label: "All Active" })
                  }
                  setSelectKeywordStatus({ value: 'All', label: "All" })
                }
              }}
            />
          }
          disconnectBtn={
            <button className='btn btn-danger btn-sm' disabled={!userPermissions.includes('google_ads')} type="button" onClick={handleShowDisconnect}>
              <i className="ri-shut-down-line"></i> <span>Disconnect</span>
            </button>
          }
        />
        <AISummaryCard
          title="Would you like to know your Google Ads performance?"
          openCollapse={openCollapse}
          collapseKey="summary-ai"
          loading={loadingMap["summary-ai"]}
          handleActionBtn={handleSubmitCaptain}
          contentText={aiData}
        />
        <div className='link-tab-block'>
          <ul className='link-tab-list'>
            {isArrayValid(tabItems)?.map(item => (
              <li key={item?.key} className={activeTab === item?.key ? 'active' : ''} onClick={() => { setActiveTab(item?.key); }} >
                {item?.label}
              </li>
            ))}
          </ul>
        </div>
        {activeTab === "overview" && <>
          <div className='card'>
            <h6 className='title-text'>CAMPAIGN OPTIMIZATION SCORE</h6>
            <OptimizationScore selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} customerId={customerId} managerId={managerId} googleToken={googleToken} />
          </div>
          <div className='scroll-block' id='account'>
            <div className='card'>
              <h6 className='title-text'>Account Overview</h6>
              <PerformanceData selectChartStatus={selectChartStatus} campaignDataList={campaignDataGraphList} loadingData={graphLoading} compareCampaignData={compareCampaignData} />
            </div>
          </div>
          <div className='card'>
            <h6 className='title-text'>Location</h6>
            <LocationData selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} customerId={customerId} managerId={managerId} googleToken={googleToken} />
          </div>
          <div className='card'>
            <h6 className='title-text'>DEVICES</h6>
            <DevicesData selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} customerId={customerId} managerId={managerId} googleToken={googleToken} />
          </div>
          <div className='mb-4 scroll-block' id='campaigns'>
            <div className='title-list-block'>
              <h5 className="m-0">List of Campaigns</h5>
            </div>
            <div className="gtable keyword-table-block table-column-sticky">
              <CampaignsTable
                data={campaignInfo}
                campaignsLoading={campaignsLoading}
                googleCurrency={googleCurrency}
                handleFilterChange={handleFilterChange}
                selectStatus={selectStatus}
                statusList={statusList}
              />
            </div>
          </div>
          <div className='mb-0 scroll-block' id='keywords'>
            <div className='title-list-block'>
              <h5 className="m-0">List of keywords</h5>
            </div>
            <div className="gtable keyword-table-block table-column-sticky">
              <KeywordTable
                data={keywordInfo}
                keywordLoading={keywordLoading}
                googleCurrency={googleCurrency}
                handleKeywordFilter={handleKeywordFilter}
                selectKeywordStatus={selectKeywordStatus}
                keywordStatusList={keywordStatusList}
              />
            </div>
          </div>
        </>}
        {activeTab === "history" && <>
          <ChangeHistoryTable
            selectChartStatus={selectChartStatus}
            selectCustomDate={selectCustomDate}
            customerId={customerId}
            managerId={managerId}
            googleToken={googleToken}
          />
        </>}

      </div>
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText="Are you sure, you want to disconnect this Account? "
        btnComponent={<button type="button" onClick={handleCredentialsDestroy} disabled={loadingDestroy} className="btn btn-danger btn-sm">
          Yes , Disconnect {loadingDestroy && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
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

export default AnalyticsTab
