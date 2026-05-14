import { useEffect, useState } from 'react'
import { errorToast, isArrayValid, ReportLoadingMessage, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, DurationCard, ErrorMessages, FbCitiesCountries, LinkedinMetricsTab, LinkedinOverview, RenderSection, rowLimitData } from '../../data';
import CommonInputData from '../common-input';
import { useDispatch, useSelector } from 'react-redux';
import { REMOVE_REPORT_DATA_INFO, REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';
import { FacebookOverview } from '../../../../services/google-api';
import LinkedinOverviewCards from './overview-cards';
import { InsightsPage, InsightsPostData, LinkedinInteractions, LinkedinPostData } from '../../../../services/linkedin';
import moment from 'moment';
import InsightsChart from './insights-chart';
import LocationCards from '../Facebook/location-cards';
import DeviceCharts from './device-chart';
import VisitorMetricsCharts from './visitor-metrics-chart';
import PostTable from './post-table';

const LinkedInCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const [tokenData, setTokenData] = useState([]);
  const [errorList, setErrorList] = useState(null);
  const [projectToken, setProjectToken] = useState({});
  const [selectedToken, setSelectedToken] = useState("");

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
      getFbProjectDetails();
    }, 200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getFbProjectDetails = async () => {
    try {
      const { data, status } = await FacebookOverview('linkedin_access_token');
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          linkedin_page_id: item?.project_con_token?.linkedin_page_id ? item?.project_con_token?.linkedin_page_id : null,
          linkedin_access_token: item?.project_con_token?.linkedin_access_token ? item?.project_con_token?.linkedin_access_token : null,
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

    setSelectedToken(selectToken);
    if (!selectToken?.linkedin_page_id) {
      setProjectToken({
        [ind]: "Linkedin"
      });
      return
    };

    const fetchAndUpdate = async (fetchFn, loadingFn, keyName) => {
      try {
        const section = activeSections[ind];
        const updatedSections = [...activeSections];
        if (['li_overview', 'li_location'].includes(currentIndexItem?.key)) {
          let errors = {};

          if (!Array.isArray(section?.items?.tabs) || section?.items?.tabs?.length === 0) {
            errors.tabs = 'Please select at least one.';
          }

          const { errors: existingErrors, defultData, ...restItems } = section?.items;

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
        if (selectToken?.linkedin_page_id) {
          loadingFn(true);
          let response;
          if (currentKey?.key === 'li_posts') {
            response = await fetchFn(selectToken?.id, 0, currentKey?.items?.number_row ?? 10, selectToken?.linkedin_page_id);
          } else {
            response = await fetchFn(selectToken?.id, moment(currentItem?.period_from).format('YYYY-MM-DD'), moment(currentItem?.period_to).format('YYYY-MM-DD'), selectToken?.linkedin_page_id);
          }
          const { data, status } = response || {};
          if (status === 200 && data) {
            if (currentKey && !keyName) {
              dispatch({
                type: REMOVE_REPORT_DATA_INFO,
                payload: {
                  key: currentKey.key,
                  index: currentKey.index,
                  data: {},
                },
              });
            }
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
              'li_overview': mergedData,
              'li_insights': mergedData,
              'li_location': data?.data,
              'li_visitor_demographics': data?.data,
              'li_visitor_metrics': data?.data,
              'li_posts': data,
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

    if (['li_overview', 'li_insights'].includes(currentIndexItem?.key)) {
      await fetchAndUpdate(LinkedinInteractions, setLoading, 'overviewData');
      await fetchAndUpdate(InsightsPostData, setLoading, 'postData');
    } else if (['li_location', 'li_visitor_demographics', 'li_visitor_metrics'].includes(currentIndexItem?.key)) {
      await fetchAndUpdate(InsightsPage, setLoading);
    } else if (currentIndexItem?.key === 'li_posts') {
      await fetchAndUpdate(LinkedinPostData, setLoading);
    }
  };

  const tabsData = {
    'li_overview': LinkedinOverview,
    'li_location': FbCitiesCountries,
  }

  const cardProps = { loading, currentItem, messageText: "Linkedin", selectedToken }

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
        />
        {['li_overview', 'li_location'].includes(currentIndexItem?.key) && <CommonSelectDropdown
          options={tabsData[currentIndexItem?.key]}
          label="Tabs:"
          placeholder="Not selected"
          value={currentItem?.tabs ?? ''}
          errors={currentItem?.errors}
          onChange={(value) => handleChangeFields('tabs', value, index)}
          taberror={
            ['li_overview', 'li_location'].includes(currentIndexItem?.key) && errorList ? (
              <small className="text-danger">{errorList[index]}</small>
            ) : ''
          }
          isMulti
        />
        }
        {['li_visitor_metrics'].includes(currentIndexItem?.key) ? <>
          <CommonSelectDropdown
            options={LinkedinMetricsTab}
            label="Metrics:"
            placeholder="Not selected"
            value={LinkedinMetricsTab?.find((el) => el?.value === currentItem?.metrics_tab) ?? ''}
            onChange={(el) => handleChangeFields('metrics_tab', el?.value, index)}
          />
        </> : ''}
        {['li_posts'].includes(currentIndexItem?.key) ? <>
          <CommonSelectDropdown
            options={rowLimitData}
            label="Number of Rows:"
            placeholder="Not selected"
            value={rowLimitData?.find((el) => el?.value === currentItem?.number_row) ?? ''}
            onChange={(el) => handleChangeFields('number_row', el?.value, index)}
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
      {showClass === true && <div className='report-preview-block'>
        {loading ? <ReportLoadingMessage /> : <>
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
          {currentIndexItem?.key === 'li_overview' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.overviewData || reportSecData[index]?.data?.postData}
            >
              <LinkedinOverviewCards {...cardProps} data={reportSecData[index]?.data?.overviewData} postData={reportSecData[index]?.data?.postData} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'li_insights' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.overviewData || reportSecData[index]?.data?.postData}
            >
              <InsightsChart {...cardProps} data={reportSecData[index]?.data?.overviewData} postData={reportSecData[index]?.data?.postData} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'li_location' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.country_data || reportSecData[index]?.data?.region_data}
            >
              <LocationCards {...cardProps} data={reportSecData[index]?.data} linkdinPage={true} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'li_visitor_demographics' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.device_data}
            >
              <DeviceCharts {...cardProps} data={reportSecData[index]?.data?.device_data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'li_visitor_metrics' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data}
            >
              <VisitorMetricsCharts {...cardProps} data={reportSecData[index]?.data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'li_posts' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data}
            >
              <PostTable {...cardProps} data={reportSecData[index]?.data} />
            </RenderSection>
          </> : ''}
        </>}
      </div>
      }
    </>
  )
}

export default LinkedInCard

