import { useEffect, useState } from 'react'
import { isArrayValid, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, commonDispatch, CommonSubmitButton, DurationCard, handleCommonSubmit, LocationCard, MetricCards, metricsCards, RenderSection } from '../../data';
import { RankMetrics } from '../../../../services/report-builder';
import { toast } from 'react-toastify';
import CommonInputData from '../common-input';
import { useDispatch, useSelector } from 'react-redux';

const KeywordMetrics = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const showClass = selectedKeys[index]?.showClass;
  const currentItem = activeSections?.length > 0 ? activeSections[index]?.items || {} : {};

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
        handleSubmit(index, true);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true]);

  const currentKey = activeSections[index]?.key;

  const handleSubmit = (index, showForMatch) => {
    handleCommonSubmit({
      index,
      showForMatch,
      activeSections,
      setActiveSections,
      setLoading,
      setSelectedKeys,
      apiFunc: RankMetrics,
      onSuccessDataSet: (data) => {
        commonDispatch(dispatch, data, index, currentKey);
      },
      toast,
    });
  };

  return (
    <>
      {showClass === false && <div className='widget-setting-block'>
        <CommonInputData
          label={label}
          index={index}
          regionActive={true}
          reportData={reportData}
          selectedKeys={selectedKeys}
          activeSections={activeSections}
          setActiveSections={setActiveSections}
          handleChangeFields={handleChangeFields}
        />
        <div className='widget-settings-btn'>
          <CommonSubmitButton
            onClick={() => handleSubmit(index, true)}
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
          />
          <CardNotes data={currentItem?.note} />
          <div className='location-duration-block'>
            {isArrayValid(currentItem?.regions)?.map((item) => {
              return (
                <LocationCard
                  engineKey={item?.search_engine}
                  selectedLocation={item}
                />
              );
            })}
            <DurationCard
              currentItem={currentItem}
            />
          </div>
          <RenderSection
            loading={loading}
            hasData={reportSecData[index]?.data}
            messageText="All keyword ranking"
          >
            <div className='row g-3'>
              {isArrayValid(metricsCards)?.map(({ key, title, icon, description }) => (
                <div className='col-md-6 col-lg-3' key={key}>
                  <MetricCards
                    title={title}
                    currentValue={reportSecData[index]?.data?.[key]?.to}
                    previousValue={reportSecData[index]?.data?.[key]?.from}
                    icon={icon}
                    description={description}
                  />
                </div>
              ))}
            </div>
          </RenderSection>
        </>}
      </div>
      }
    </>
  )
}

export default KeywordMetrics

