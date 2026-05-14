import React, { useEffect, useState } from 'react';
import CampaignsTable from './components/campaigns-table';
import KeywordTable from './components/keyword-table';
import PerformanceData from './components/performance-chart';
import LocationData from './components/location-chart';
import DevicesData from './components/devices-chart';
import GoogleDateRangePicker from '../../datepicker';
import OptimizationScore from './components/optimization-score';
import moment from 'moment';
import { GoogleAdsIcon } from '../../../../../components/icons/icons';
import PageTopheader from '../../../../../components/connection-card/top-header';
import { AllKeywords, CampaignsGraph, CampaignsGraphPrevious, getAccount, GetCampaigns } from '../data';

const AnalyticsTab = () => {
  const [campaignInfo, setCampaignInfo] = useState(null);
  const [keywordInfo, setkeywordInfo] = useState(null);
  const [allData, setAllData] = useState(null);
  const [selectChartStatus, setSelectChartStatus] = useState({ 'periodvalue': "LAST_7_DAYS", 'selectCustomDate': false });
  const defultDate = moment().subtract(7, "days");
  const end = moment().subtract(1, "day").toLocaleString();
  const [selectCustomDate, setSelectCustomDate] = useState({ start: moment(new Date(defultDate)).format('YYYY-MM-DD'), end: moment(new Date(end)).format('YYYY-MM-DD') });
  const [selectStatus, setSelectStatus] = useState({ value: 'Active', label: "All Active" })
  const [selectKeywordStatus, setSelectKeywordStatus] = useState({ value: 'All', label: "All" })
  const [keywordAllData, setKeywordAllData] = useState(null);
  const [campaignDataList, setCampaignDataList] = useState([]);
  const project_name = atob(localStorage.getItem('project_name'));
  const [compareCampaignData, setCompareCampaignData] = useState(null);
  const [campaignDataGraphList, setCampaignDataGraphList] = useState([]);
  const [googleCurrency, setGoogleCurrency] = useState('INR');

  useEffect(() => {
    GroupList(GetCampaigns);
    setCampaignDataList(GetCampaigns);
    setCampaignDataGraphList(CampaignsGraph);
    setKeywordAllData(AllKeywords);
    setkeywordInfo(AllKeywords);
    if (selectChartStatus?.periodvalue !== "ALL_TIME") {
      const data = CampaignsGraphPrevious;
      const obj = {
        impressions: data?.reduce((acc, cur) => acc + (cur?.impressions ?? 0), 0),
        clicks: data?.reduce((acc, cur) => acc + (cur?.clicks ?? 0), 0),
        conv: data?.reduce((acc, cur) => acc + (cur?.conv ?? 0), 0),
        conv_value: data?.reduce((acc, cur) => acc + (cur?.conv_value ?? 0), 0),
        cost: data?.reduce((acc, cur) => acc + (cur?.cost) ?? 0, 0),
        cost_per_conv: data?.reduce((acc, cur) => acc + (cur?.cost_per_conv ?? 0), 0),
        cpm: data?.reduce((acc, cur) => acc + (cur?.cpm ?? 0), 0),
        cpc: data?.reduce((acc, cur) => acc + (cur?.cpc ?? 0), 0),
        ctr: data?.reduce((acc, cur) => acc + (cur?.ctr ?? 0), 0),
        conv_rate: data?.reduce((acc, cur) => acc + (cur?.conv_rate ?? 0), 0),
        interactions: data?.reduce((acc, cur) => acc + (cur?.interactions ?? 0), 0),
        interaction_rate: data?.reduce((acc, cur) => acc + (cur?.interaction_rate ?? 0), 0),
      }
      setCompareCampaignData(obj)
    } else {
      setCompareCampaignData(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  return (
    <>
      <div className='connections-wrapper'>
        {/* <div className='connections-link-tab'>
          <ul className='link-tab'>
            <li><span onClick={() => handleScrollSection('account')}>ACCOUNTS</span></li>
            <li><span onClick={() => handleScrollSection('campaigns')}>Campaigns</span></li>
            <li><span onClick={() => handleScrollSection('keywords')}>Keywords</span></li>
          </ul>
        </div> */}
        <PageTopheader
          urlName={getAccount?.description}
          projectName={project_name}
          bgColor="42.95deg, #1E8D3E 0%, #52BE71 96.67%"
          pageName={<h5><strong>Google</strong> Ads</h5>}
          iconName={<GoogleAdsIcon />}
          calendarComponent={
            <GoogleDateRangePicker
              callback={(start, end, _, periodvalue, selectCustomDate) => {
                setSelectChartStatus({ periodvalue, selectCustomDate });
                setSelectCustomDate({ start, end });
                if (selectChartStatus?.periodvalue === "ALL_TIME") {
                  setSelectStatus({ value: 'All', label: "All" });
                } else {
                  setSelectStatus({ value: 'Active', label: "All Active" })
                }
                setSelectKeywordStatus({ value: 'All', label: "All" })
              }}
            />
          }
        />
        <div className='card'>
          <h6 className='title-text'>CAMPAIGN OPTIMIZATION SCORE</h6>
          <OptimizationScore selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} />
        </div>
        <div className='scroll-block' id='account'>
          <div className='card'>
            <h6 className='title-text'>Account Overview</h6>
            <PerformanceData selectChartStatus={selectChartStatus} campaignDataList={campaignDataGraphList} compareCampaignData={compareCampaignData} />
          </div>
        </div>
        <div className='card'>
          <h6 className='title-text'>Location</h6>
          <LocationData selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} />
        </div>
        <div className='card'>
          <h6 className='title-text'>DEVICES</h6>
          <DevicesData selectChartStatus={selectChartStatus} selectCustomDate={selectCustomDate} />
        </div>
        <div className='mb-4 scroll-block' id='campaigns'>
          <div className='title-list-block'>
            <h5 className="m-0">List of Campaigns</h5>
          </div>
          <div className="gtable keyword-table-block table-column-sticky">
            <CampaignsTable
              data={campaignInfo}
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
              googleCurrency={googleCurrency}
              handleKeywordFilter={handleKeywordFilter}
              selectKeywordStatus={selectKeywordStatus}
              keywordStatusList={keywordStatusList}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default AnalyticsTab
