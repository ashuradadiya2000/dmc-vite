import { useEffect, useState } from 'react'
import { errorToast, getGA4ComparisonRange, isArrayValid, textCapitalize, updateReportSectionField, updateSectionToggle } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, CommonSwitchToggle, DurationCard, ErrorMessages, ga4AudienceData, ga4CompareData, ga4MetricData, ga4PagesData, RenderSection } from '../../data';
import CommonInputData from '../common-input';
import { GaChannelGroup, GaConversion, GaCountries, GaLandingPage, GaMetrics, GaOverview, GaSourceMedium } from '../../../../services/google-analytics';
import moment from 'moment';
import OverviewCard from './overview-card';
import CommonGroupTable from './common-group-table';
import { useDispatch, useSelector } from 'react-redux';
import { REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';

const Ga4CommonCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const [tokenData, setTokenData] = useState([]);
  const [projectToken, setProjectToken] = useState({});
  const [compareTo, setCompareTo] = useState(null);
  const [conversionsList, setConversionsList] = useState([]);
  const [conversionsData, setConversionsData] = useState(null);
  const [errorList, setErrorList] = useState(null);
  const [conversionsLoading, setConversionsLoading] = useState(false);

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
      getGa4ProjectDetails();
    }, 200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getGa4ProjectDetails = async () => {
    try {
      setConversionsLoading(true);
      const { data, status } = await GaOverview();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          property_id: item?.project_con_token?.ga_property_id ? item?.project_con_token?.ga_property_id : null,
          account_id: item?.project_con_token?.ga_account_id ? item?.project_con_token?.ga_account_id : null,
          ...item
        }));
        const sortData = arrList?.sort((a, b) => b?.property_id - a?.property_id)
        setTokenData(sortData);
      }
      setConversionsLoading(false);
    } catch (error) {
      setConversionsLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (currentIndexItem?.key === 'ga4_conversions') {
      setTimeout(() => {
        const selectToken = tokenData?.find(el => el?.id === currentItem?.project_id);
        if (selectToken?.project_con_token_count === 0) {
          setProjectToken({
            [index]: "Google Analytics"
          });
          setActiveSections((prev) => prev.map((section, i) => i === index ? { ...section, items: { ...section.items, metric: [], errors: {}, }, } : section));
          return
        } else {
          setProjectToken({});
        }
        if (selectToken?.property_id && selectToken?.id) {
          getConversion(selectToken);
        }
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokenData, currentItem?.project_id, currentItem?.period_from]);

  const getConversion = async (selectItem) => {
    setConversionsList([]);
    try {
      setConversionsLoading(true);
      const formData = new FormData();
      formData.append('propertyId', selectItem?.property_id);
      formData.append('startDate', moment(currentItem?.period_from).format('YYYY-MM-DD'));
      formData.append('endDate', moment(currentItem?.period_to).format('YYYY-MM-DD'));
      formData.append('projectId', selectItem?.id);
      const { data, status } = await GaConversion(formData);
      if (status === 200) {
        setConversionsData(data?.data);
        setProjectToken({});
        const arrayMerged = [].concat(...Object.values(data?.data?.currentConversions));
        if (arrayMerged?.length > 0) {
          const uniqueData = Object.values(arrayMerged?.reduce((acc, obj) => {
            acc[obj?.dimensionValue] = obj;
            return acc;
          }, {}));
          const transformed = uniqueData?.map(item => ({
            value: item?.dimensionValue,
            label: textCapitalize(item?.dimensionValue?.replaceAll('_', ' '))
          }));
          let metricValue = currentItem?.metric;
          if (!Array.isArray(metricValue) || metricValue.length === 0) {
            if (transformed.length >= 2) {
              metricValue = [transformed[0], transformed[1]];
            } else if (transformed.length === 1) {
              metricValue = [transformed[0]];
            } else {
              metricValue = [];
            }
          }
          handleChangeFields('metric', metricValue, index);
          setConversionsList(transformed);
        } else {
          setActiveSections((prev) => prev.map((section, i) => i === index ? { ...section, items: { ...section.items, metric: [], errors: {}, }, } : section));
        }
      }
      setConversionsLoading(false);
    } catch (error) {
      setConversionsLoading(false);
      errorToast(error);
    }
  };

  useEffect(() => {
    if (selectedKeys[index]?.defultData === true) {
      setTimeout(() => {
        handleSubmit(index, true, tokenData);
      }, 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true, tokenData]);

  const handleSubmit = async (ind, showForMatch, itemData) => {
    const selectToken = itemData?.find(el => el?.id === currentItem?.project_id);
    if (!selectToken?.property_id) {
      setProjectToken({
        [ind]: "Google Analytics"
      });
      return
    };

    setErrorList((prev) => {
      const updated = { ...prev };
      delete updated[index];
      return updated;
    });

    const fetchAndUpdate = async (fetchFn, loadingFn, keyName) => {
      try {
        const section = activeSections[ind];
        const updatedSections = [...activeSections];
        if (!['ga4_traffic', 'ga4_pages', 'ga4_audience'].includes(currentIndexItem?.key)) {

          let errors = {};

          if (!Array.isArray(section?.items?.metric) || section.items.metric.length === 0) {
            errors.metric = 'Please select at least one.';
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
        if (selectToken?.property_id && selectToken?.id) {
          loadingFn(true);
          const formData = new FormData();
          formData.append('propertyId', selectToken?.property_id);
          formData.append('startDate', moment(currentItem?.period_from).format('YYYY-MM-DD'));
          formData.append('endDate', moment(currentItem?.period_to).format('YYYY-MM-DD'));
          formData.append('projectId', selectToken?.id);
          if (['ga4_traffic', 'ga4_pages', 'ga4_audience'].includes(currentIndexItem?.key)) {
            formData.append('preStartDate', moment(currentItem?.pre_period_from).format('YYYY-MM-DD'));
            formData.append('preEndDate', moment(currentItem?.pre_period_to).format('YYYY-MM-DD'));
          }
          const { data, status } = await fetchFn(formData);
          if (status === 200 && data) {
            setProjectToken({});
            const existingData = updatedSections[ind]?.data || {};
            const mergedData = {
              ...existingData,
              [keyName]: data?.data,
            };
            updateSelectionStates(ind, showForMatch, updatedSections, keyName ? mergedData : data?.data);
          }
        }
        loadingFn(false);
      } catch (error) {

        errorToast(error);
      } finally {
        loadingFn(false);
      }
    };

    const updateSelectionStates = (ind, showForMatch, updatedSections, cardData = {}) => {
      const currentKey = activeSections[ind];

      setSelectedKeys(prev =>
        prev.map((item, i) =>
          i === ind ? { ...item, showClass: showForMatch, defultData: false } : item
        )
      );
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
            data: cardData,
          },
        });
      }
      setActiveSections(updatedSections);
    };

    if (currentIndexItem?.key === 'ga4_overview') {
      await fetchAndUpdate(GaMetrics, setLoading);
    }
    if (currentIndexItem?.key === 'ga4_traffic') {
      await fetchAndUpdate(GaChannelGroup, setLoading, 'channel_group');
      await fetchAndUpdate(GaSourceMedium, setLoading, 'source_medium');
      setCompareTo(null);
    }

    if (currentIndexItem?.key === 'ga4_pages') {
      await fetchAndUpdate(GaLandingPage, setLoading);
      setCompareTo(null);
    }

    if (currentIndexItem?.key === 'ga4_conversions') {
      await fetchAndUpdate(GaConversion, setLoading);
    }

    if (currentIndexItem?.key === 'ga4_audience') {
      await fetchAndUpdate(GaCountries, setLoading);
    }
  };

  const tabsData = {
    'ga4_overview': ga4MetricData,
    'ga4_traffic': ga4MetricData,
    'ga4_pages': ga4PagesData,
    'ga4_conversions': conversionsList,
    'ga4_audience': ga4AudienceData,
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
          currentIndexItem={currentIndexItem?.key === 'ga4_conversions' ? true : false}
        />

        {!['ga4_overview'].includes(currentIndexItem?.key) &&
          <CommonSwitchToggle
            label="Compare:"
            id={`compare-${index}`}
            isChecked={currentItem?.compare}
            onChange={(e) => {
              const isChecked = e.target.checked;
              handleChangeFields('compare', isChecked, index);
              if (isChecked === true) {
                handleChangeFields('pre_time_period', compareTo ?? "previous_period", index);
                const compareDate = getGA4ComparisonRange(currentItem?.period_from, currentItem?.period_to, compareTo ?? "previous_period");
                handleChangeFields('pre_period_from', compareDate?.startDate, index);
                handleChangeFields('pre_period_to', compareDate?.endDate, index);
              } else {
                setActiveSections((prev) => updateSectionToggle(prev, index, 'pre_time_period', isChecked));
                setActiveSections((prev) => updateSectionToggle(prev, index, 'pre_period_from', isChecked));
                setActiveSections((prev) => updateSectionToggle(prev, index, 'pre_period_to', isChecked));
              }
            }}
          />
        }

        {currentItem?.compare &&
          <CommonSelectDropdown
            options={ga4CompareData}
            label="Compare to:"
            placeholder="Not selected"
            value={ga4CompareData?.find((el) => el?.value === currentItem?.pre_time_period) ?? ''}
            onChange={(obj) => {
              handleChangeFields('pre_time_period', obj?.value, index);
              const compareDates = getGA4ComparisonRange(currentItem?.period_from, currentItem?.period_to, obj?.value);
              handleChangeFields('pre_period_from', compareDates?.startDate, index);
              handleChangeFields('pre_period_to', compareDates?.endDate, index);
              setCompareTo(obj?.value);
            }}
          />
        }

        {!['ga4_pages'].includes(currentIndexItem?.key) && <CommonSelectDropdown
          options={tabsData[currentIndexItem?.key]}
          mandatory="*"
          label="Metric:"
          placeholder="Not selected"
          value={currentItem?.metric ?? []}
          taberror={<>
            {currentIndexItem?.key === 'ga4_conversions' && errorList && (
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

            if (currentIndexItem?.key === 'ga4_conversions') {
              if (Array.isArray(value) && value.length <= 4) {
                handleChangeFields('metric', value, index);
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
              handleChangeFields('metric', value, index);
            }
          }}
          errors={currentItem?.errors}
          isMulti={!['ga4_traffic', 'ga4_audience'].includes(currentIndexItem?.key)}
          isLoading={conversionsLoading}
        />}
        {['ga4_traffic', 'ga4_audience', 'ga4_conversions'].includes(currentIndexItem?.key) &&
          <CommonSwitchToggle
            label="Show Charts:"
            id={`charts-${index}`}
            isChecked={currentItem?.show_charts}
            onChange={(e) => {
              const isChecked = e.target.checked;
              handleChangeFields('show_charts', isChecked, index);
            }}
          />
        }
        {['ga4_traffic', 'ga4_audience'].includes(currentIndexItem?.key) &&
          <CommonSwitchToggle
            label="Show Table:"
            id={`table-${index}`}
            isChecked={currentItem?.show_table}
            onChange={(e) => {
              const isChecked = e.target.checked;
              handleChangeFields('show_table', isChecked, index);
            }}
          />
        }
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
        {<>
          <CardTitleUrl
            index={index}
            activeSections={activeSections}
            customText={currentIndexItem?.key === 'ga4_traffic' ? "by Default Channel" : ''}
          />
          <CardNotes data={currentItem?.note} />
          {!['ga4_traffic', 'ga4_pages', 'ga4_conversions', 'ga4_audience'].includes(currentIndexItem?.key) && <div className='location-duration-block'>
            <DurationCard
              currentItem={currentItem}
              currentKey="analytics"
            />
          </div>}
          {currentIndexItem?.key === 'ga4_overview' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Google Analytics"
            >
              <OverviewCard
                data={reportSecData[index]?.data}
                currentItem={currentItem}
                loading={loading}
              />
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'ga4_traffic' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data?.channel_group || reportSecData[index]?.data?.source_medium}
              messageText="Google Analytics"
            >
              <CommonGroupTable
                data={reportSecData[index]?.data?.channel_group}
                currentData={reportSecData[index]?.data?.channel_group?.currentDefaultChannelGroup}
                previousData={reportSecData[index]?.data?.channel_group?.preDefaultChannelGroup}
                currentItem={currentItem}
                loading={loading}
                currentIndexItem={currentIndexItem}
              />

              <CardTitleUrl
                index={index}
                activeSections={activeSections}
                customText="by Source / Medium"
              />
              <CommonGroupTable
                data={reportSecData[index]?.data?.source_medium}
                currentData={reportSecData[index]?.data?.source_medium?.currentSourceOrMedium}
                previousData={reportSecData[index]?.data?.source_medium?.preSourceOrMedium}
                currentItem={currentItem}
                loading={loading}
                currentIndexItem={currentIndexItem}
              />
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'ga4_pages' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Google Analytics"
            >
              <CommonGroupTable
                data={reportSecData[index]?.data}
                currentData={reportSecData[index]?.data?.currentLandingPage}
                previousData={reportSecData[index]?.data?.preLandingPage}
                currentItem={currentItem}
                loading={loading}
                currentIndexItem={currentIndexItem}
                show_table={true}
              />
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'ga4_conversions' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Google Analytics"
            >
              <CommonGroupTable
                data={reportSecData[index]?.data}
                currentData={reportSecData[index]?.data?.currentConversions}
                previousData={reportSecData[index]?.data?.preConversions}
                currentItem={currentItem}
                loading={loading}
                currentIndexItem={currentIndexItem}
                show_table={true}
              />
            </RenderSection>
            : ''}
          {currentIndexItem?.key === 'ga4_audience' ?
            <RenderSection
              loading={loading}
              hasData={reportSecData[index]?.data}
              messageText="Google Analytics"
            >
              <CommonGroupTable
                data={reportSecData[index]?.data}
                currentData={reportSecData[index]?.data?.currentCountries}
                previousData={reportSecData[index]?.data?.preCountries}
                currentItem={currentItem}
                loading={loading}
                currentIndexItem={currentIndexItem}
              />
            </RenderSection>
            : ''}
        </>}
      </div>
      }
    </>
  )
}

export default Ga4CommonCard

