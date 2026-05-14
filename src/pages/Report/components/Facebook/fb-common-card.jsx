import { useEffect, useState } from 'react'
import { errorToast, isArrayValid, ReportLoadingMessage, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, DurationCard, ErrorMessages, FbCitiesCountries, FbEngagementTabsdata, FbFollowertabsData, FbImpressions, FbOverview, RenderSection, rowLimitData } from '../../data';
import CommonInputData from '../common-input';
import { useDispatch, useSelector } from 'react-redux';
import { FacebookOverview } from '../../../../services/google-api';
import { REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';
import { FbMetaInteractions, FbMetaLocation, FbPostData } from '../../../../services/facebook-meta';
import OverviewCards from './overview-cards';
import LocationCards from './location-cards';
import EngagementChart from './engagement-chart';
import FollowUnfollowChart from './follow-unfollow-chart';
import PostTable from './post-table';
import ImpressionChart from './impression-chart';

const FaceBookCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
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
      const { data, status } = await FacebookOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          fb_insight_id: item?.project_con_token?.fb_insight_id ? item?.project_con_token?.fb_insight_id : null,
          fb_insight_token: item?.project_con_token?.fb_insight_token ? item?.project_con_token?.fb_insight_token : null,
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

    if (!selectToken?.fb_insight_id) {
      setProjectToken({
        [ind]: "Facebook"
      });
      return
    };

    const fetchAndUpdate = async (fetchFn, loadingFn, keyName) => {
      try {
        const section = activeSections[ind];
        const updatedSections = [...activeSections];
        if (!['fb_posts'].includes(currentIndexItem?.key)) {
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
        if (selectToken?.fb_insight_token && selectToken?.fb_insight_id) {
          loadingFn(true);
          const payload = {
            access_token: selectToken?.fb_insight_token,
            page_id: selectToken?.fb_insight_id,
            project_id: selectToken?.id,
            date_range: `CUSTOM ${currentItem?.period_from} ${currentItem?.period_to}`,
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
              [keyName]: data,
            };
            const dataMap = {
              'fb_overview': mergedData,
              "fb_page_engagement": data,
              "fb_country_cities": data?.data,
              "fb_follow_unfollow": data,
              "fb_impressions": data,
              "fb_posts": data,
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

    if (currentIndexItem?.key === 'fb_overview') {
      await fetchAndUpdate(FbMetaInteractions, setLoading, 'overviewData');
      await fetchAndUpdate(FbPostData, setLoading, 'postData');
    } else if (['fb_page_engagement', 'fb_follow_unfollow', 'fb_impressions'].includes(currentIndexItem?.key)) {
      await fetchAndUpdate(FbMetaInteractions, setLoading);
    } else if (currentIndexItem?.key === 'fb_country_cities') {
      await fetchAndUpdate(FbMetaLocation, setLoading);
    } else if (currentIndexItem?.key === 'fb_posts') {
      await fetchAndUpdate(FbPostData, setLoading);
    }
  };

  const tabsData = {
    'fb_overview': FbOverview,
    'fb_page_engagement': FbEngagementTabsdata,
    'fb_country_cities': FbCitiesCountries,
    'fb_follow_unfollow': FbFollowertabsData,
    'fb_impressions': FbImpressions,
    'fb_posts': FbOverview,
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
        {!['fb_posts'].includes(currentIndexItem?.key) ?
          <CommonSelectDropdown
            options={tabsData[currentIndexItem?.key]}
            label="Tabs:"
            placeholder="Not selected"
            value={currentItem?.tabs ?? ''}
            errors={currentItem?.errors}
            onChange={(value) => handleChangeFields('tabs', value, index)}
            taberror={
              ['fb_overview', 'fb_country_cities', 'fb_page_engagement'].includes(currentIndexItem?.key) && errorList ? (
                <small className="text-danger">{errorList[index]}</small>
              ) : ''
            }
            isMulti
          /> : ''}
        {['fb_posts'].includes(currentIndexItem?.key) ? <>
          <CommonSelectDropdown
            options={rowLimitData}
            label="Number of Rows:"
            placeholder="Not selected"
            value={rowLimitData?.find((el) => el?.value === currentItem?.row_limit) ?? ''}
            onChange={(el) => handleChangeFields('row_limit', el?.value, index)}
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
          {currentIndexItem?.key === 'fb_overview' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.overviewData?.data || reportSecData[index]?.data?.postData?.stats}
              messageText="Facebook"
            >
              <OverviewCards currentItem={currentItem} data={reportSecData[index]?.data?.overviewData?.data} postData={reportSecData[index]?.data?.postData?.stats} loading={loading} />
            </RenderSection>
          </> : ''}

          {currentIndexItem?.key === 'fb_page_engagement' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.data}
              messageText="Facebook"
            >
              <EngagementChart currentItem={currentItem} data={reportSecData[index]?.data?.data} loading={loading} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'fb_country_cities' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Facebook"
            >
              <LocationCards currentItem={currentItem} data={reportSecData[index]?.data} loading={loading} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'fb_follow_unfollow' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.data}
              messageText="Facebook"
            >
              <FollowUnfollowChart currentItem={currentItem} data={reportSecData[index]?.data?.data} loading={loading} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'fb_impressions' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.data}
              messageText="Facebook"
            >
              <ImpressionChart currentItem={currentItem} data={reportSecData[index]?.data?.data} loading={loading} />
            </RenderSection>
          </> : ''}
          {currentIndexItem?.key === 'fb_posts' ? <>
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.data}
              messageText="Facebook"
            >
              <PostTable currentItem={currentItem} selectedToken={selectedToken} data={reportSecData[index]?.data?.data} loading={loading} />
            </RenderSection>
          </> : ''}
        </>}
      </div>
      }
    </>
  )
}

export default FaceBookCard

