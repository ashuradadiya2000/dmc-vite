import { useEffect, useState } from 'react'
import { errorToast, isArrayValid, periodDataList, ReportLoadingMessage, transformObjectToList, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, commonDispatch, CommonSelectDropdown, CommonSubmitButton, DurationCard, ErrorMessages, GadsCampaignStatus, GadscommonTabData, GadsKeywordStatus, GadsKeywordTabData, GadsTableData, GadsTabsData, handleCommonSubmit, RenderSection, rowLimitData, sortModeList } from '../../data';
import CampaignsTable from './campaigns-table';
import KeywordTable from './keyword-table';
import LocationChartData from './location-chart';
import DevicesChartData from './devices-chart';
import CommonInputData from '../common-input';
import { toast } from 'react-toastify';
import OverviewChartData from './overview-chart';
import { ReportGadsCampaigns, ReportGadsCities, ReportGadsDevices, ReportGadsKeywords, ReportGadsOverview } from '../../../../services/report-builder';
import { GAdsOverview } from '../../../../services/google-console';
import { useDispatch, useSelector } from 'react-redux';

const GadsCommonCard = ({ reportData, label, setActiveSections, activeSections, index, selectedItem, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const [errorList, setErrorList] = useState(null);
  const [tokenData, setTokenData] = useState([]);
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
    if (selectedKeys[index]?.defultData === true) {
      setTimeout(() => {
        handleSubmit(index, true, tokenData);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true, tokenData]);

  const tabsData = {
    'gads_overview': GadsTabsData?.filter(el => el?.value !== 'roas'),
    'campaigns': GadsTableData?.filter(el => selectedItem?.key === 'campaigns' ? el?.value !== 'cpv' : el?.value !== 'ctr'),
    'keywords': GadsKeywordTabData,
    'cities': GadscommonTabData,
    'devices': GadscommonTabData,
  }

  const statusData = {
    'campaigns': GadsCampaignStatus,
    'keywords': GadsKeywordStatus,
  }

  const apiList = {
    gads_overview: {
      apiFunc: ReportGadsOverview,
      onSuccessDataSet: (data, index, key) => {
        setProjectToken({});
        commonDispatch(dispatch, data, index, key);
      },
    },
    campaigns: {
      apiFunc: ReportGadsCampaigns,
      onSuccessDataSet: (data, index, key) => {
        setProjectToken({});
        commonDispatch(dispatch, data, index, key);
      },
    },
    keywords: {
      apiFunc: ReportGadsKeywords,
      onSuccessDataSet: (data, index, key) => {
        setProjectToken({});
        commonDispatch(dispatch, data, index, key);
      },
    },
    cities: {
      apiFunc: ReportGadsCities,
      onSuccessDataSet: (data, index, key) => {
        setProjectToken({});
        if (data?.currency) {
          const locationList = transformObjectToList(data?.data, 'location_name');
          const objData = { locationList, currency: data?.currency }
          commonDispatch(dispatch, objData, index, key);
        }
      },
    },
    devices: {
      apiFunc: ReportGadsDevices,
      onSuccessDataSet: (data, index, key) => {
        setProjectToken({});
        if (data?.currency) {
          const deviceList = transformObjectToList(data?.data, 'device');
          const objData = { deviceList, currency: data?.currency }
          commonDispatch(dispatch, objData, index, key);
        }
      },
    },
  };

  useEffect(() => {
    setTimeout(() => {
      getGAdsProjectDetails();
    }, 200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getGAdsProjectDetails = async () => {
    try {
      const { data, status } = await GAdsOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          g_ads_currency: item?.project_con_token?.g_ads_currency ? item?.project_con_token?.g_ads_currency : null,
          g_ads_customer_id: item?.project_con_token?.g_ads_customer_id ? item?.project_con_token?.g_ads_customer_id : null,
          g_ads_manager_id: item?.project_con_token?.g_ads_manager_id ? item?.project_con_token?.g_ads_manager_id : null,
          ...item
        }));
        setTokenData(arrList);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleSubmit = (index, showForMatch, itemData) => {
    const selectToken = itemData?.find(el => el?.id === currentItem?.project_id);
    if (!selectToken?.g_ads_customer_id) {
      setProjectToken({
        [index]: "Google ADS"
      });
      return
    };
    const config = apiList[selectedItem?.key];
    setErrorList((prev) => {
      const updated = { ...prev };
      delete updated[index];
      return updated;
    });
    if (!config) return;

    handleCommonSubmit({
      index,
      showForMatch,
      activeSections,
      setActiveSections,
      setLoading,
      setSelectedKeys,
      apiFunc: config.apiFunc,
      onSuccessDataSet: (data, ind, key) => {
        if (data) {
          config.onSuccessDataSet(data, ind, key)
        } else {
          commonDispatch(dispatch, '', ind, key);
        }
      },
      toast,
    });
  };

  const reportTableData = reportSecData[index]?.data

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
          mandatory="*"
          options={tabsData[selectedItem?.key]}
          label="Tabs:"
          placeholder="Not selected"
          value={Array.isArray(currentItem?.tabs) ? currentItem.tabs : []}
          errors={currentItem?.errors}
          taberror={<>
            {currentIndexItem?.key === 'gads_overview' && errorList && (
              <small className="text-danger">{errorList[index]}</small>
            )}
          </>}
          onChange={(value) => {
            const updatedSections = [...activeSections];

            if (value.length > 0) {
              updatedSections[index] = {
                ...updatedSections[index],
                items: {
                  ...updatedSections[index].items,
                  errors: {},
                },
              };
              setActiveSections(updatedSections);
            }

            if (currentIndexItem?.key === 'gads_overview') {
              if (Array.isArray(value) && value.length <= 4) {
                handleChangeFields('tabs', value, index);
                setErrorList((prev) => {
                  const updated = { ...prev };
                  delete updated[index];
                  return updated;
                });
              } else {
                setErrorList((prev) => ({
                  ...prev,
                  [index]: "Maximum 4 options can be selected"
                }));
              }
            } else {
              handleChangeFields('tabs', value, index);
            }
          }}

          isMulti
        />
        {!['gads_overview', 'cities', 'devices'].includes(currentIndexItem?.key) ? <>
          <CommonSelectDropdown
            options={rowLimitData?.filter(el => el?.value !== '5')}
            label="Number of Rows:"
            placeholder="Not selected"
            value={rowLimitData?.find((el) => el?.value === currentItem?.row_limit) ?? ''}
            onChange={(el) => handleChangeFields('row_limit', el?.value, index)}
          />
          <CommonSelectDropdown
            options={statusData[selectedItem?.key]}
            label="Status:"
            placeholder="Select Status"
            value={statusData[selectedItem?.key]?.find((el) => el?.value == currentItem?.status) ?? ''}
            onChange={(el) => handleChangeFields('status', el?.value, index)}
          />
          <CommonSelectDropdown
            options={tabsData[currentIndexItem?.key]}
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
      </div>}

      {showClass === true && <div className='report-preview-block'>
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

        {currentIndexItem?.key === 'gads_overview' ? (
          <RenderSection
            loading={loading}
            hasData={reportTableData}
            messageText="Google Ads"
          >
            <div className='analytics-card'>
              <div className='card mb-0'>
                <h6 className='title-text'>Account Overview</h6>
                <OverviewChartData
                  data={reportTableData}
                  currentItem={currentItem}
                />
              </div>
            </div>
          </RenderSection>
        ) : ''}
        {currentIndexItem?.key === 'campaigns' ?
          <RenderSection
            loading={loading}
            hasData={reportTableData?.data}
            messageText="Google Ads"
          >
            <CampaignsTable
              data={reportTableData?.data ?? []}
              googleCurrency={reportTableData?.currency}
              loading={loading}
              currentItem={currentItem}
            />
          </RenderSection>
          : ''}

        {currentIndexItem?.key === 'keywords' ?
          <RenderSection
            loading={loading}
            hasData={reportTableData?.data}
            messageText="Google Ads"
          >
            <KeywordTable
              data={reportTableData?.data ?? []}
              googleCurrency={reportTableData?.currency}
              loading={loading}
              currentItem={currentItem} />
          </RenderSection>
          : ''}

        {currentIndexItem?.key === 'cities' ?
          <RenderSection
            loading={loading}
            hasData={reportTableData?.locationList}
            messageText="Google Ads"
          >
            <div className='analytics-card'>
              <div className='card mb-0'>
                <h6 className='title-text'>Location</h6>
                <LocationChartData data={reportTableData?.locationList ? reportTableData?.locationList : []} currentItem={currentItem} loading={loading} googleCurrency={reportTableData?.currency} />
              </div>
            </div>
          </RenderSection>
          : ''}
        {currentIndexItem?.key === 'devices' ?
          <RenderSection
            loading={loading}
            hasData={reportTableData?.deviceList}
            messageText="Google Ads"
          >
            <div className='analytics-card'>
              <div className='card mb-0'>
                <h6 className='title-text'>Devices</h6>
                <DevicesChartData data={reportTableData?.deviceList ? reportTableData?.deviceList : []} currentItem={currentItem} loading={loading} googleCurrency={reportTableData?.currency} />
              </div>
            </div>
          </RenderSection> : ''}
      </div>}
    </>
  )
}

export default GadsCommonCard

