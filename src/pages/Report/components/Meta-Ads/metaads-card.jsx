import { useEffect, useState } from 'react'
import { errorToast, isArrayValid, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, DurationCard, ErrorMessages, metaAdsRowData, MetaAudienceTabsdata, MetaCampaignsTabsdata, MetaDevicesTabsdata, MetaOverviewTabsdata, MetaReportsTabsdata, RenderSection, sortModeList } from '../../data';
import CommonInputData from '../common-input';
import { FbMetaOverview } from '../../../../services/google-api';
import { FbMetaCampaigns, FbMetaCampaignsOverview, FbMetaGraphInsights } from '../../../../services/facebook-meta';
import MatixCards from './matix-cards';
import OverChartData from './overview-chart';
import CampaignsTable from './campaigns-table';
import ReportsTable from './reports-table';
import DemographicsData from './age-chart';
import PlatFormChartData from './platform-chart';
import { useDispatch, useSelector } from 'react-redux';
import { REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';

const MetaAdsCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const [tokenData, setTokenData] = useState([]);
  const [errorList, setErrorList] = useState(null);
  const [projectToken, setProjectToken] = useState({});

  const showClass = selectedKeys[index]?.showClass;
  const currentItem = activeSections?.length > 0 ? activeSections[index]?.items || {} : {};
  const currentIndexItem = activeSections?.length > 0 ? activeSections[index] || {} : {};

  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };

  useEffect(() => {
    setTimeout(() => {
      getMetaAdsProjectDetails();
    }, 200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getMetaAdsProjectDetails = async () => {
    try {
      const { data, status } = await FbMetaOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          fb_acc_id: item?.project_con_token?.fb_acc_id ? item?.project_con_token?.fb_acc_id : null,
          ...item
        }));
        setTokenData(arrList);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  useEffect(() => {
    if (selectedKeys[index]?.defultData === true) {
      setTimeout(() => {
        handleSubmit(index, true, tokenData);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true, tokenData]);

  const handleSubmit = async (ind, showForMatch, itemData) => {
    const selectToken = itemData?.find(el => el?.id === currentItem?.project_id);
    if (!selectToken?.fb_acc_id) {
      setProjectToken({
        [ind]: "Meta ADS"
        // This project is not connect with Meta ADS
      });
      return
    };

    const fetchAndUpdate = async (fetchFn, loadingFn, custom, keyName) => {
      try {
        const section = activeSections[ind];
        const updatedSections = [...activeSections];
        if (!['meta_ads_demographics'].includes(currentIndexItem?.key)) {
          let errors = {};

          if (!Array.isArray(section?.items?.tabs) || section.items.tabs.length === 0) {
            errors.tabs = 'Please select at least one.';
          }

          const { errors: existingErrors, defultData, ...restItems } = section.items;

          updatedSections[ind] = {
            ...section,
            items: {
              ...restItems,
              ...(Object.keys(errors).length > 0 && { errors }),
            },
          };

          setActiveSections(updatedSections);

          if (Object.keys(errors).length > 0) return;
        }
        const currentKey = updatedSections[ind];
        if (selectToken?.fb_acc_id && selectToken?.id) {
          loadingFn(true);
          const payload = {
            account_id: selectToken?.fb_acc_id,
            project_id: selectToken?.id,
            date_range: custom ? `CUSTOM ${currentItem?.period_from} ${currentItem?.period_to}` : 'maximum',
          }
          const { data, status } = await fetchFn(payload);
          if (status === 200 && data) {
            setProjectToken({});
            setErrorList(null);
            setSelectedKeys((prev) =>
              prev.map((item, i) =>
                i === ind ? { ...item, showClass: showForMatch, defultData: false } : item
              )
            );
            const existingData = updatedSections[ind]?.data || {};

            const mergedData = {
              ...existingData,
              [keyName]: data?.data,
            };

            const dataMap = {
              'metaads_overview': mergedData,
              "meta_campaigns": data,
              "meta_ads_reports": data,
              "meta_ads_demographics": data?.data?.ag,
              "meta_devices": data?.data?.pf,
            };

            updatedSections[ind] = {
              ...updatedSections[ind],
              defultData: true,
              items: {
                ...updatedSections[ind].items,
                errors: {},
              },
            };

            if (currentKey) {
              dispatch({
                type: REPORT_DATA_INFO,
                payload: {
                  key: currentKey.key,
                  index: currentKey.index,
                  data: dataMap[currentKey.key],
                },
              });
            }
            setActiveSections(updatedSections);
          }
        } else if (currentKey) {
          dispatch({
            type: REPORT_DATA_INFO,
            payload: {
              key: currentKey.key,
              index: currentKey.index,
              data: {},
            },
          });
        }
        loadingFn(false);
      } catch (error) {

        errorToast(error);
      } finally {
        loadingFn(false);
      }
    };

    if (currentIndexItem?.key === 'metaads_overview') {
      await fetchAndUpdate(FbMetaCampaignsOverview, setLoading, '', 'chartData');
      await fetchAndUpdate(FbMetaCampaignsOverview, setLoading, 'custom', 'matixData');
    }
    if (currentIndexItem?.key === 'meta_campaigns') {
      await fetchAndUpdate(FbMetaCampaigns, setLoading, 'custom');
    }
    if (currentIndexItem?.key === 'meta_ads_reports') {
      await fetchAndUpdate(FbMetaCampaigns, setLoading, 'custom');
    }
    if (currentIndexItem?.key === 'meta_ads_demographics') {
      await fetchAndUpdate(FbMetaGraphInsights, setLoading, 'custom');
    }
    if (currentIndexItem?.key === 'meta_devices') {
      await fetchAndUpdate(FbMetaGraphInsights, setLoading, 'custom');
    }
  };

  const tabsData = {
    'metaads_overview': MetaOverviewTabsdata,
    'meta_campaigns': MetaCampaignsTabsdata,
    'meta_ads_reports': MetaReportsTabsdata,
    'meta_ads_demographics': MetaAudienceTabsdata,
    'meta_devices': MetaDevicesTabsdata,
  }

  return (
    <>
      {showClass === false && <div className='widget-setting-block'>
        <CommonInputData
          label={label}
          index={index}
          regionActive={false}
          reportData={reportData}
          selectedKeys={selectedKeys}
          activeSections={activeSections}
          setActiveSections={setActiveSections}
          handleChangeFields={handleChangeFields}
          setProjectToken={setProjectToken}
        />
        <CommonSelectDropdown
          options={tabsData[currentIndexItem?.key]}
          label="Tabs:"
          placeholder="Not selected"
          errors={currentItem?.errors}
          value={currentItem?.tabs ?? ''}
          isMulti={!['meta_ads_demographics'].includes(currentIndexItem?.key)}
          taberror={
            ['metaads_overview', 'meta_devices'].includes(currentIndexItem?.key) && errorList ? (
              <small className="text-danger">{errorList[index]}</small>
            ) : ''
          }
          onChange={(value) => {
            const updatedSections = [...activeSections];

            // Reset errors for this tab selection
            if (value?.length > 0) {
              updatedSections[index] = {
                ...updatedSections[index],
                items: {
                  ...updatedSections[index].items,
                  errors: {},
                },
              };
              setActiveSections(updatedSections);
            }

            const key = currentIndexItem?.key;

            // Define max selections for specific keys
            const maxSelections = {
              metaads_overview: 4,
              meta_devices: 2,
            };

            const limit = maxSelections[key];

            if (limit) {
              if (Array.isArray(value) && value.length <= limit) {
                handleChangeFields('tabs', value, index);
                setErrorList((prev) => {
                  const updated = { ...prev };
                  delete updated[index];
                  return updated;
                });
              } else {
                setErrorList((prev) => ({
                  ...prev,
                  [index]: `Maximum ${limit} options can be selected`,
                }));
              }
            } else {
              handleChangeFields('tabs', value, index);
            }
          }}
        />
        {['meta_campaigns'].includes(currentIndexItem?.key) ? <>
          <CommonSelectDropdown
            options={metaAdsRowData}
            label="Number of Rows:"
            placeholder="Not selected"
            value={metaAdsRowData?.find((el) => el?.value === currentItem?.row_limit) ?? ''}
            onChange={(el) => handleChangeFields('row_limit', el?.value, index)}
          />
          <CommonSelectDropdown
            options={tabsData[currentIndexItem?.key]?.filter(el => el?.value !== 'lead')}
            label="Sort by:"
            placeholder="Select Sort by"
            value={tabsData[currentIndexItem?.key]?.find((el) => el?.value == currentItem?.sort_by) ?? ''}
            onChange={(el) => handleChangeFields('sort_by', el?.value, index)}
          />
          <CommonSelectDropdown
            options={sortModeList}
            label="Sort:"
            placeholder="Not selected"
            value={sortModeList?.find((el) => el?.value === currentItem?.sort_mode) ?? ''}
            onChange={(el) => handleChangeFields('sort_mode', el?.value, index)}
          />
        </> : ''}
        <ErrorMessages
          messageText={projectToken[index]}
        />
        <div className='widget-settings-btn'>
          <CommonSubmitButton
            onClick={() => handleSubmit(index, true, tokenData)}
            loading={loading}
          />
        </div>
      </div>
      }
      {showClass === true && <div className='report-preview-block '>
        {<>
          <CardTitleUrl
            index={index}
            activeSections={activeSections}
          />
          <CardNotes data={currentItem?.note} />
          <div className='location-duration-block'>
            <DurationCard
              currentItem={currentItem}
            />
          </div>
          {currentIndexItem?.key === 'metaads_overview' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.chartData || reportSecData[index]?.data?.matixData}
              messageText="Meta Ads"
            >
              <MatixCards currentItem={currentItem} data={reportSecData[index]?.data?.matixData} loading={loading} />
              <div className='analytics-card'>
                <div className='card mb-0'>
                  <h6 className='title-text'>Account Overview</h6>
                  <OverChartData
                    currentItem={currentItem}
                    data={reportSecData[index]?.data?.chartData}
                  />
                </div>
              </div>
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'meta_campaigns' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.data}
              messageText="Meta Ads"
            >
              <div className='analytics-card'>
                <CampaignsTable
                  currentItem={currentItem}
                  data={reportSecData[index]?.data?.data?.length > 0 ? reportSecData[index]?.data?.data : []}
                  loading={loading}
                />
              </div>
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'meta_ads_reports' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.top_ads}
              messageText="Meta Ads"
            >
              <div className='analytics-card'>
                <ReportsTable
                  currentItem={currentItem}
                  data={reportSecData[index]?.data?.top_ads?.length > 0 ? reportSecData[index]?.data?.top_ads : []}
                  loading={loading}
                />
              </div>
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'meta_ads_demographics' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Meta Ads"
            >
              <div className='analytics-card'>
                <div className='card mb-0'>
                  <h6 className='title-text'>Audience Demographics</h6>
                  <div className='card-body p-3'>
                    <DemographicsData
                      data={reportSecData[index]?.data}
                      loading={loading}
                      currentItem={currentItem}
                    />
                  </div>
                </div>
              </div>
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'meta_devices' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Meta Ads"
            >
              <div className='analytics-card'>
                <div className='card mb-0'>
                  <h6 className='title-text'>Platform Demographics</h6>
                  <div className='card-body p-3'>
                    <PlatFormChartData
                      data={reportSecData[index]?.data}
                      loading={loading}
                      currentItem={currentItem}
                    />
                  </div>
                </div>
              </div>
            </RenderSection>
          </> : ''}
        </>}
      </div>
      }
    </>
  )
}

export default MetaAdsCard

