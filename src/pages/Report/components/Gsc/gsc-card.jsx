import { useEffect, useState } from 'react'
import { errorToast, ReportLoadingMessage, updateReportSectionField, updateSectionToggle } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, CommonSwitchToggle, ga4CompareData, ga4MetricData, ga4SectionDataList, gscSearchTypeData, handleCommonSubmit, MetricCards, pageOfNumberData } from '../../data';
import { RankMetrics } from '../../../../services/report-builder';
import { toast } from 'react-toastify';
import CommonInputData from '../common-input';

const GscCommonCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const [loading, setLoading] = useState(false);
  const [dataList, setDataList] = useState(null);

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
        handleSubmit(index, true);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true]);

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
        setDataList(data)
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
          regionActive={['gsc_pages'].includes(currentIndexItem?.key) ? true : false}
          reportData={reportData}
          selectedKeys={selectedKeys}
          activeSections={activeSections}
          setActiveSections={setActiveSections}
          handleChangeFields={handleChangeFields}
        />
        <CommonSwitchToggle
          label="Compare:"
          id={`compare-${index}`}
          isChecked={currentItem?.compare ?? false}
          onChange={(e) => {
            const isChecked = e.target.checked;
            handleChangeFields('compare', isChecked, index);
            setActiveSections((prev) => updateSectionToggle(prev, index, 'compare_to', isChecked));
          }}
        />

        {currentItem?.compare &&
          <CommonSelectDropdown
            options={ga4CompareData}
            label="Compare to:"
            placeholder="Not selected"
            value={ga4CompareData?.find((el) => el?.value === currentItem?.compare_to) ?? ''}
            onChange={(obj) => handleChangeFields('compare_to', obj?.value, index)}
          />
        }

        <CommonSelectDropdown
          options={gscSearchTypeData}
          label="Search type:"
          placeholder="Not selected"
          value={gscSearchTypeData?.find((el) => el?.value === currentItem?.search_type) ?? ''}
          onChange={(obj) => handleChangeFields('search_type', obj?.value, index)}
        />
        {['gsc_location'].includes(currentIndexItem?.key) ?
          <CommonSelectDropdown
            options={ga4SectionDataList}
            label="Geography chart mode:"
            placeholder="Not selected"
            value={ga4SectionDataList?.find((el) => el?.value === currentItem?.chart_mode) ?? ''}
            onChange={(obj) => handleChangeFields('chart_mode', obj?.value, index)}
          /> :
          <CommonSelectDropdown
            options={pageOfNumberData}
            label="Select No Of Pages:"
            placeholder="Not selected"
            value={pageOfNumberData?.find((el) => el?.value === currentItem?.page_number) ?? ''}
            onChange={(obj) => handleChangeFields('page_number', obj?.value, index)}
          />}

        <div className='widget-settings-btn'>
          <CommonSubmitButton
            onClick={() => handleSubmit(index, true)}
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
          {/* <div className='preview-ai-block'>
          <button className='btn btn-gradient mb-3'><AiIcon /> Generate Summary</button>
          <div className='sort-dec'>
            Lorem ipsum dolor sit amet, consectetur <strong>adipiscing</strong> elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum
            Focus Area: The "Social Media - Mumbai" campaign could be analyzed further to understand its success and optimize it for better performance.
            Optimization Needed: The inactive campaigns may require review and optimization to improve their performance or determine if they are still relevant.
          </div>
        </div> */}
          <div className='row g-3'>
            <div className='col-md-3'>
              <MetricCards
                title="Average Positions"
                currentValue={dataList?.average_positions?.to}
                previousValue={dataList?.average_positions?.from}
                icon={require("../../../../assets/images/report-builder/average-positions.png")}
                description="The average ranking of your webpage in search engine results for selected keywords."
              />
            </div>
            <div className='col-md-3'>
              <MetricCards
                title="Traffic Forecast"
                currentValue={dataList?.traffic_forecast?.to}
                previousValue={dataList?.traffic_forecast?.from}
                icon={require("../../../../assets/images/report-builder/traffic-forecast.png")}
                description="An estimate of the expected website visits based on keyword performance and search trends."
              />
            </div>
            <div className='col-md-3'>
              <MetricCards
                title="% in top 10"
                currentValue={dataList?.top_ten?.to}
                previousValue={dataList?.top_ten?.from}
                icon={require("../../../../assets/images/report-builder/top-10.png")}
                description="The percentage of your keywords that rank within the first 10 search results on Google."
              />
            </div>
            <div className='col-md-3'>
              <MetricCards
                title="SERP Features"
                currentValue={dataList?.serp_feature?.to}
                previousValue={dataList?.serp_feature?.from}
                icon={require("../../../../assets/images/report-builder/traffic-forecast.png")}
                description="Special elements in Google search results like featured snippets, local packs, or videos that go beyond standard listings."
              />
            </div>
          </div>
        </>}
      </div>
      }
    </>
  )
}

export default GscCommonCard

