import React, { useEffect, useState } from 'react';
import AISummaryCard from '../../../components/summary-ai';
import moment from 'moment';
import { GadsCaptain, MetaAdsCaptain, MetaGetAccount } from '../../../services/google-api';
import { Ga4Captain, GaPropertyGet } from '../../../services/google-analytics';
import { errorToast } from '../../../helper';
import { GSCCaptain, GSearchAccount } from '../../../services/google-console';
import { FbMetaCampaigns } from '../../../services/facebook-meta';
import { BacklinkCaptain } from '../../../services/backlink';
import { GoogleAnalyticsIcons, GoogleAdsBigIcons, GSCMenuIcons, MetaAdsBigIcons, BacklinkIcons, KeywordRankingIcons, WebsiteAuditIcons } from '../../../components/icons/icons';
import { AuditCaptain } from '../../../services/website-audit';
import { useDispatch, useSelector } from 'react-redux';
import { getCountriesList, RankingCaptain } from '../../../services/keyword-ranking';
import LocationDatePicker from '../../KeywordRanking/DatePicker';
import { SAVE_LOCATION_INFO } from '../../../redux/constants/actionTypes';

const AiOverviewData = ({ selectedProject, selectPlatForm }) => {
  const { start, end, customlist } = useSelector((state) => state?.dateRange);
  const dispatch = useDispatch();
  const [selectedLocation, setSelectedLocation] = useState("");
  const [openCollapse, setOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);
  const [aiError, setAiError] = useState(null);
  const [countryList, setCountryList] = useState([]);

  const handleSubmit = async (key) => {
    const isOpen = openCollapse === key;

    // Toggle collapse
    if (isOpen) {
      setOpenCollapse(null);
      return;
    }
    setOpenCollapse(key);
    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setAiError(null);

    try {
      let response;
      const startDate = moment().subtract(7, 'days');
      const endDate = moment();
      if (key === 'gads') {
        const payload = {
          dateRange: `CUSTOM ${startDate.format('YYYY-MM-DD')} ${endDate.format('YYYY-MM-DD')}`,
        };
        response = await GadsCaptain(selectedProject?.id, payload);
      } else if (key === 'ga4') {
        let property_id;
        try {
          var { data, status } = await GaPropertyGet(selectedProject?.id);
          if (status === 200) {
            property_id = data?.data?.ga_property_id;
          }
        } catch (error) {
          errorToast(error);
          return null;
        }
        // ✅ GA4 API
        if (property_id) {
          const formData = new FormData();
          formData.append('propertyId', property_id);
          formData.append('startDate', moment(startDate).format('YYYY-MM-DD'));
          formData.append('endDate', moment(endDate).format('YYYY-MM-DD'));
          formData.append('projectId', selectedProject?.id);
          response = await Ga4Captain(selectedProject?.id, formData);
        }
      } else if (key === 'gsc') {
        let property_Url;
        try {
          var { data, status } = await GSearchAccount(selectedProject?.id);
          if (status === 200) {
            if (data?.data?.length > 0) {
              property_Url = data?.data?.[0]?.siteUrl;
            }
          }
        } catch (error) {
          errorToast(error);
          return null;
        }
        // ✅ GA4 API
        if (property_Url) {
          const formData = new FormData();
          formData.append('siteUrl', property_Url);
          formData.append('startDate', moment(startDate).format('YYYY-MM-DD'));
          formData.append('endDate', moment(endDate).format('YYYY-MM-DD'));
          response = await GSCCaptain(selectedProject?.id, formData);
        }
      } else if (key === 'metaAds') {
        let fb_acc_id;
        try {
          var { data, status } = await MetaGetAccount(selectedProject?.id);
          if (status === 200) {
            fb_acc_id = data?.data?.fb_acc_id;
          }
        } catch (error) {
          errorToast(error);
          return null;
        }
        if (fb_acc_id) {
          const payload = {
            account_id: fb_acc_id,
            project_id: selectedProject?.id,
            date_range: "CUSTOM" + ' ' + moment(startDate).format('YYYY-MM-DD') + ' ' + moment(endDate).format('YYYY-MM-DD'),
          }
          var { data, status } = await FbMetaCampaigns(payload);
          if (status === 200) {
            if (data?.data?.length > 0) {
              const finalData = data?.data?.map((item) => {
                const { actions, ads, ...rest } = item;
                return rest;
              });
              const payload = {
                data: finalData
              };
              response = await MetaAdsCaptain(selectedProject?.id, payload);
            }
          }
        }
      } else if (key === 'backlinks') {
        response = await BacklinkCaptain(selectedProject?.id);
      } else if (key === 'website_audit') {
        response = await AuditCaptain(selectedProject?.id);
      } else if (key === 'backlinks') {
        response = await BacklinkCaptain(selectedProject?.id);
      } else if (key === 'is_ranking_setup') {
        const startDate = moment(start || customlist[0]).format("YYYY-MM-DD");
        const endDate = moment(end || customlist?.slice(-1)[0]).format("YYYY-MM-DD");
        const formData = new FormData();
        formData.append('startDate', moment(startDate).format('YYYY-MM-DD'));
        formData.append('endDate', moment(endDate).format('YYYY-MM-DD'));
        formData.append('locationId', selectedLocation?.location_id);
        formData.append('searchEngine', selectedLocation?.search_engine);
        response = await RankingCaptain(selectedProject?.id, formData);
      }
      if (response?.status === 200) {
        setAiData(response?.data?.data);
      }
    } catch (error) {
      console.error("error", error);
      setAiError(error?.response?.data?.message);
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 1000);
    }
  };

  const ErrorData = ({ label, platformKey, selectPlatForm }) => {
    return (
      selectPlatForm?.key === platformKey && (
        <div className="error-message-data text-danger">
          Pls connect with this project {label}
        </div>
      )
    );
  };
  useEffect(() => {
    if (selectedProject) {
      setAiData(null);
      setAiError(null);
      setLoadingMap({});
      setOpenCollapse(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  const getAllCountries = async () => {
    try {
      const { data, status } = await getCountriesList(selectedProject?.id);
      if (status === 200) {
        setCountryList(data?.data);
        if (data?.data?.length > 0) {
          dispatch({ type: SAVE_LOCATION_INFO, payload: { selectLocation: data?.data[0] } });
          setSelectedLocation(data?.data[0]);
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (selectedProject?.is_ranking_setup === 1 && selectPlatForm?.key === "is_ranking_setup") {
      getAllCountries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject, selectPlatForm?.key]);

  return (
    <>
      {selectedProject?.googleAds === 1 && selectPlatForm?.key === "googleAds" ? <div className='summary-ai-wrapper'>
        <div className='logo-icons'>
          <GoogleAdsBigIcons />
        </div>
        <AISummaryCard
          title="Would you like to know your Google Ads performance?"
          openCollapse={openCollapse}
          collapseKey="gads"
          loading={loadingMap["gads"]}
          handleActionBtn={() => handleSubmit("gads")}
          contentText={aiData}
          errorContent={aiError}
        />
      </div> : (selectedProject?.googleAds === 0 && selectPlatForm?.key === "googleAds") && <ErrorData label='Google Ads' platformKey='googleAds' selectPlatForm={selectPlatForm} />
      }

      {selectedProject?.googleAnalytics === 1 && selectPlatForm?.key === "googleAnalytics" ?
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <GoogleAnalyticsIcons />
          </div>
          <AISummaryCard
            title="Do you want a quick summary of your website traffic and user behaviour?"
            openCollapse={openCollapse}
            collapseKey="ga4"
            loading={loadingMap["ga4"]}
            handleActionBtn={() => handleSubmit("ga4")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div> : (selectedProject?.googleAnalytics === 0 && selectPlatForm?.key === "googleAnalytics") && <ErrorData label='Google Analytics' platformKey='googleAnalytics' selectPlatForm={selectPlatForm} />
      }

      {selectedProject?.gsc === 1 && selectPlatForm?.key === "gsc" ?
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <GSCMenuIcons />
          </div>
          <AISummaryCard
            title="Would you like to know how your site is performing on Google search?"
            openCollapse={openCollapse}
            collapseKey="gsc"
            loading={loadingMap["gsc"]}
            handleActionBtn={() => handleSubmit("gsc")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div> : (selectedProject?.gsc === 0 && selectPlatForm?.key === "gsc") && <ErrorData label='Google Search Console' platformKey='gsc' selectPlatForm={selectPlatForm} />
      }

      {selectedProject?.metaAds === 1 && selectPlatForm?.key === "metaAds" ?
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <MetaAdsBigIcons />
          </div>
          <AISummaryCard
            title="Would you like to know your Meta Ads performance?"
            openCollapse={openCollapse}
            collapseKey="metaAds"
            loading={loadingMap["metaAds"]}
            handleActionBtn={() => handleSubmit("metaAds")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div> : (selectedProject?.metaAds === 0 && selectPlatForm?.key === "metaAds") && <ErrorData label='Meta Ads' platformKey='metaAds' selectPlatForm={selectPlatForm} />
      }

      {selectPlatForm?.key === "backlink" ? selectedProject?.backlink === 1 ?
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <BacklinkIcons />
          </div>
          <AISummaryCard
            title="Would you like to review your current backlinks and spot any toxic ones?"
            openCollapse={openCollapse}
            collapseKey="backlinks"
            loading={loadingMap["backlinks"]}
            handleActionBtn={() => handleSubmit("backlinks")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div> : selectedProject?.backlink === 2 ?
          <div className='audit-setting-crawling'>
            <div className='image-block'>
              <img src={require('../../../assets/images/plane-takeoff.webp')} alt="" />
            </div>
            <span>Just a moment! We’re pulling in your backlinks now.</span>
          </div>
          : (selectPlatForm?.key === "backlink" && selectedProject?.backlink === 0) && <ErrorData label='Backlinks' platformKey='backlinks' selectPlatForm={selectPlatForm} />
        : ''}

      {selectPlatForm?.key === "seo_status" ? selectedProject?.seo_status === 2 ?
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <WebsiteAuditIcons />
          </div>
          <AISummaryCard
            title="Do you want a quick action list from your latest SEO audit?"
            openCollapse={openCollapse}
            collapseKey="website_audit"
            loading={loadingMap["website_audit"]}
            handleActionBtn={() => handleSubmit("website_audit")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div> : selectedProject?.seo_status === 1 ? <div className='audit-setting-crawling'>
          <div className='image-block'>
            <img src={require('../../../assets/images/plane-takeoff.webp')} alt="" />
          </div>
          <span>Sit tight! We're auditing your site now. It may take a few hours to crawl your entire website, and once it's complete, we'll notify you via email.</span>
        </div> : selectedProject?.seo_status === 3 ? <div className='audit-setting-crawling'>
          <div className='image-block'>
            <img src={require('../../../assets/images/plane-takeoff.webp')} alt="" />
          </div>
          <span>ReCrawling... </span>
        </div> : (selectPlatForm?.key === "seo_status" && selectedProject?.seo_status === 0) && <ErrorData label='Website Audit' platformKey='website_audit' selectPlatForm={selectPlatForm} />
        : ''}

      {selectedProject?.is_ranking_setup === 1 && selectPlatForm?.key === "is_ranking_setup" ? <>
        <div className='summary-ai-wrapper'>
          <div className='logo-icons'>
            <KeywordRankingIcons />
          </div>
          <div className='location-date-picker'>
            <LocationDatePicker
              countryList={countryList}
              selectedProject={selectedProject}
              aiChatbot={true}
            />
          </div>
          <AISummaryCard
            title="Would you like to check how your keywords are ranking?"
            openCollapse={openCollapse}
            collapseKey="is_ranking_setup"
            loading={loadingMap["is_ranking_setup"]}
            handleActionBtn={() => handleSubmit("is_ranking_setup")}
            contentText={aiData}
            errorContent={aiError}
          />
        </div></> : (selectedProject?.is_ranking_setup === 0 && selectPlatForm?.key === "is_ranking_setup") && <ErrorData label='Ranking' platformKey='is_ranking_setup' selectPlatForm={selectPlatForm} />
      }
    </>
  );
};

export default AiOverviewData;
