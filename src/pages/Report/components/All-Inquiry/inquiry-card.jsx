import { useEffect, useState } from 'react'
import { ReportLoadingMessage, updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSubmitButton, handleCommonSubmit, inquiryData, inquiryTabsData, instaOverviewData, MetricCards, rowLimitData, sortModeList } from '../../data';
import { RankMetrics } from '../../../../services/report-builder';
import { toast } from 'react-toastify';
import CommonInputData from '../common-input';

const InquiryCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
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
          regionActive={false}
          reportData={reportData}
          selectedKeys={selectedKeys}
          activeSections={activeSections}
          setActiveSections={setActiveSections}
          handleChangeFields={handleChangeFields}
        />
        <CommonSelectDropdown
          options={inquiryData}
          label="Filter By:"
          placeholder="Not selected"
          value={inquiryData?.find((el) => el?.value === currentItem?.filter_by) ?? ''}
          onChange={(el) => handleChangeFields('filter_by', el?.value, index)}
        />
        <CommonSelectDropdown
          options={inquiryTabsData}
          label="Tabs:"
          placeholder="Not selected"
          value={currentItem?.tabs ?? ''}
          onChange={(value) => handleChangeFields('tabs', value, index)}
          isMulti
        />
        <CommonSelectDropdown
          options={rowLimitData}
          label="Number of Rows:"
          placeholder="Not selected"
          value={rowLimitData?.find((el) => el?.value === currentItem?.number_row) ?? ''}
          onChange={(el) => handleChangeFields('number_row', el?.value, index)}
        />
        <CommonSelectDropdown
          options={sortModeList}
          label="Sort:"
          placeholder="Not selected"
          value={sortModeList?.find((el) => el?.value === currentItem?.sort_mode) ?? ''}
          onChange={(el) => handleChangeFields('sort_mode', el?.value, index)}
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

export default InquiryCard

