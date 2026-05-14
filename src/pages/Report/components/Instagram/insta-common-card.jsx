import { useEffect, useState } from 'react'
import { errorToast, isArrayValid, ReportLoadingMessage, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, DurationCard, ErrorMessages, FbCitiesCountries, InstaOverviewTabsdata, RenderSection, rowLimitData } from '../../data';
import CommonInputData from '../common-input';
import { useDispatch, useSelector } from 'react-redux';
import { REMOVE_REPORT_DATA_INFO, REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';
import { InstaInteractions, InstaLocation, InstaPostData, InstaTaggedPost } from '../../../../services/instagram';
import { FacebookOverview } from '../../../../services/google-api';
import InstaOverviewCards from './overview-cards';
import InsightsChart from './insights-chart';
import AgeGenderChart from './age-gender-chart';
import LocationCards from '../Facebook/location-cards';
import TaggedCard from './tagged-card';
import TopContent from './top-content';
import PostTableData from './postdata-table';

const InstagramCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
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
      const { data, status } = await FacebookOverview('insta_access_token');
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          insta_acc_id: item?.project_con_token?.insta_acc_id ? item?.project_con_token?.insta_acc_id : null,
          insta_access_token: item?.project_con_token?.insta_access_token ? item?.project_con_token?.insta_access_token : null,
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
    if (!selectToken?.insta_acc_id) {
      setProjectToken({
        [ind]: "instagram"
      });
      return
    };

    const fetchAndUpdate = async (fetchFn, loadingFn, keyName) => {
      try {
        const section = activeSections[ind];
        const updatedSections = [...activeSections];
        if (['ig_overview', 'ig_location_insights'].includes(currentIndexItem?.key)) {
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
        if (selectToken?.insta_acc_id) {
          loadingFn(true);
          const payload = {
            project_id: selectToken?.id,
            account_id: selectToken?.insta_acc_id,
            date_range: `CUSTOM ${currentItem?.period_from} ${currentItem?.period_to}`,
          }
          const { data, status } = await fetchFn(payload);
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
              [keyName]: data,
            };

            const dataMap = {
              'ig_overview': mergedData,
              "ig_insights": data?.data,
              "ig_location_insights": data?.data,
              "ig_age_gender_engaged": data?.data,
              "ig_top_content": data,
              "ig_tagged": data,
              "ig_posts": data,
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
                  data: JSON.parse(JSON.stringify(dataMap[currentKey.key])),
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

    if (currentIndexItem?.key === 'ig_overview') {
      await fetchAndUpdate(InstaInteractions, setLoading, 'overviewData');
      await fetchAndUpdate(InstaPostData, setLoading, 'postData');
    } else if (currentIndexItem?.key === 'ig_insights') {
      await fetchAndUpdate(InstaInteractions, setLoading);
    } else if (['ig_location_insights', 'ig_age_gender_engaged'].includes(currentIndexItem?.key)) {
      await fetchAndUpdate(InstaLocation, setLoading);
    } else if (['ig_top_content', 'ig_posts'].includes(currentIndexItem?.key)) {
      await fetchAndUpdate(InstaPostData, setLoading);
    } else if (currentIndexItem?.key === 'ig_tagged') {
      await fetchAndUpdate(InstaTaggedPost, setLoading);
    } else if (currentIndexItem?.key === 'ig_tagged') {
      await fetchAndUpdate(InstaTaggedPost, setLoading);
    }
  };

  const tabsData = {
    'ig_overview': InstaOverviewTabsdata,
    'ig_location_insights': FbCitiesCountries,
  }

  const cardProps = { loading, currentItem, messageText: "Instagram", selectedToken }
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
        {['ig_overview', 'ig_location_insights'].includes(currentIndexItem?.key) && <CommonSelectDropdown
          options={tabsData[currentIndexItem?.key]}
          label="Tabs:"
          placeholder="Not selected"
          value={currentItem?.tabs ?? ''}
          errors={currentItem?.errors}
          onChange={(value) => handleChangeFields('tabs', value, index)}
          taberror={
            ['ig_overview', 'ig_location_insights'].includes(currentIndexItem?.key) && errorList ? (
              <small className="text-danger">{errorList[index]}</small>
            ) : ''
          }
          isMulti
        />
        }
        {['ig_posts'].includes(currentIndexItem?.key) ? <>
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
          {currentIndexItem?.key === 'ig_overview' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.overviewData?.data || reportSecData[index]?.data?.postData?.stats}
            >
              <InstaOverviewCards {...cardProps} data={reportSecData[index]?.data?.overviewData?.data} postData={reportSecData[index]?.data?.postData?.stats} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_insights' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.daily}
            >
              <InsightsChart {...cardProps} data={reportSecData[index]?.data?.daily} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_location_insights' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.city_data || reportSecData[index]?.data?.country_age_data}
            >
              <LocationCards {...cardProps} data={reportSecData[index]?.data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_age_gender_engaged' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.gender_age_data}
            >
              <AgeGenderChart {...cardProps} data={reportSecData[index]?.data?.gender_age_data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_top_content' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.data}
            >
              <TopContent {...cardProps} data={reportSecData[index]?.data?.data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_tagged' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.data}
            >
              <TaggedCard {...cardProps} data={reportSecData[index]?.data?.data} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'ig_posts' ? <>
            <RenderSection
              {...cardProps}
              hasData={reportSecData[index]?.data?.data}
            >
              <PostTableData {...cardProps} data={reportSecData[index]?.data?.data} />
            </RenderSection>
          </> : ''}
        </>}
      </div>
      }
    </>
  )
}

export default InstagramCard

