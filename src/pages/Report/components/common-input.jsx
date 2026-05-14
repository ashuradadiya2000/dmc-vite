import { useEffect, useState, useCallback } from 'react';
import { CommonSelectDropdown, ProjectSelectDropdown, SearchEngineDropdown, SectionInputBox } from '../data';
import CommonDateRangePicker from './datepicker';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { defaultsSelectedReportItem, errorToast, getGA4ComparisonRange, periodDataList, rankingPeriodDateList, useToggle } from '../../../helper';
import { ProjectCountryList } from '../../../services/projects';
import RankingDateRangePicker from './datepicker/ranking-datepicker';
import TextEditorSection from './Formatting/text-editor';
import { ReportEditorConfig } from '../../../components/EditorToolbar';

const CommonInputData = ({ label, index, regionActive, reportData, selectedKeys, activeSections, setActiveSections = () => { }, handleChangeFields, setProjectToken = () => { }, currentIndexItem }) => {
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const [passwordType, togglePasswordType] = useToggle(false);
  const [isHiddenProject, setIsHiddenProject] = useState(false);
  const [regionList, setRegionList] = useState([]);
  const [regionLoading, setRegionLoading] = useState(false);

  const projectId = activeSections?.length > 0 ? activeSections[index]?.items?.project_id : '';
  const showClass = selectedKeys[index]?.showClass;
  const currentItem = activeSections?.length > 0 ? activeSections[index]?.items || {} : {};

  const toggleVisibility = () => setIsHiddenProject((prev) => !prev);

  // Initialize default section values when reportData or label changes
  useEffect(() => {
    setActiveSections((prev) =>
      prev.map((section) => {
        const shouldUpdate = !section?.items?.project_id || !section?.items?.time_period || !section?.id;
        return shouldUpdate ? defaultsSelectedReportItem(section, { label, reportData }) : section;
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportData, label]);

  const fetchRegions = useCallback(async (project_id) => {
    try {
      setRegionLoading(true);
      const { data, status } = await ProjectCountryList(project_id);
      setRegionList(status === 200 && Array.isArray(data?.data) ? data?.data : []);
    } catch (error) {
      errorToast(error);
    } finally {
      setRegionLoading(false);
    }
  }, []);

  useEffect(() => {
    if (projectId && showClass === false && regionActive) {
      const timer = setTimeout(() => fetchRegions(projectId), 300);
      return () => clearTimeout(timer);
    }
  }, [projectId, showClass, regionActive, fetchRegions]);

  return (
    <>
      <SectionInputBox
        toggleVisibility={togglePasswordType}
        isHidden={passwordType}
        value={currentItem?.title || ''}
        onChange={(e) => handleChangeFields('title', e.target.value, index)}
      />

      <div className="form-group">
        <label className="form-label"><span>Note:</span></label>
        <div className="select-widget-settings">
          {/* <input
            type="text"
            className="form-control"
            placeholder="Type something here..."
            value={currentItem?.note || ''}
            onChange={(e) => handleChangeFields('note', e.target.value, index)}
          /> */}
          <TextEditorSection
            placeholder="Type something here.."
            config={ReportEditorConfig}
            value={currentItem?.note ?? ''}
            onChange={(val) => handleChangeFields('note', val, index)}
          />
        </div>
      </div>

      <ProjectSelectDropdown
        projectData={projectDataList}
        value={projectDataList?.find((el) => el.project_id === projectId) || ''}
        onChange={(value) => {
          handleChangeFields('project_id', value?.project_id, index);
          handleChangeFields('url', value?.url, index);
          if (activeSections[index]?.parent_key !== "ranking") {
            setProjectToken({});
          }
          if (regionActive) {
            setActiveSections((prev) => prev.map((section, i) => i === index ? { ...section, items: { ...section.items, regions: [], errors: {} } } : section));
          }
          if (currentIndexItem) {
            setActiveSections((prev) => prev.map((section, i) => i === index ? { ...section, items: { ...section.items, metric: [], errors: {} } } : section));
          }
        }}
        isHidden={isHiddenProject}
        toggleVisibility={toggleVisibility}
      />

      <CommonSelectDropdown
        mandatory="*"
        options={activeSections[index]?.key === 'all_keyword' ? rankingPeriodDateList : periodDataList}
        label="Section Period:"
        placeholder="Select Period"
        value={(activeSections?.[index]?.key === 'all_keyword' ? rankingPeriodDateList : periodDataList)?.find(el => el?.value === currentItem?.time_period) || ''}
        onChange={(obj) => {
          if (currentIndexItem) {
            setActiveSections((prev) => prev.map((section, i) => i === index ? { ...section, items: { ...section.items, metric: [], errors: {} } } : section));
          }
          handleChangeFields('time_period', obj?.value, index);
          if (obj?.value === "custom") {
            const defaultStart = moment().subtract(7, "days").toDate();
            const defaultEnd = moment().subtract(1, "day").toDate();
            handleChangeFields('period_from', moment(new Date(defaultStart)).format('YYYY-MM-DD'), index);
            handleChangeFields('period_to', moment(new Date(defaultEnd)).format('YYYY-MM-DD'), index);
          } else {
            handleChangeFields('compare_by', false, index);
            handleChangeFields('period_from', obj?.startDate, index);
            handleChangeFields('period_to', obj?.endDate, index);
            const compareDate = getGA4ComparisonRange(obj?.startDate, obj?.endDate, currentItem?.compare_to);
            handleChangeFields('pre_period_from', compareDate?.startDate, index);
            handleChangeFields('pre_period_to', compareDate?.endDate, index);
          }
        }}
      />

      {currentItem?.time_period === 'custom' && (
        <div className="form-group">
          <label className="form-label"><span>Custom Range:</span></label>
          <div className="select-widget-settings">
            {activeSections[index]?.key === 'all_keyword' ?
              <RankingDateRangePicker
                callback={(start, end, custom) => {
                  if (custom && Array.isArray(start)) {
                    const [startDate] = start;
                    const lastDate = start[start.length - 1] ?? startDate;

                    handleChangeFields('compare_by', true, index);
                    handleChangeFields('period_from', moment(startDate).format('YYYY-MM-DD'), index);
                    handleChangeFields('period_to', moment(lastDate).format('YYYY-MM-DD'), index);
                  } else {
                    handleChangeFields('compare_by', false, index);
                    handleChangeFields('period_from', moment(start).format('YYYY-MM-DD'), index);
                    handleChangeFields('period_to', moment(end).format('YYYY-MM-DD'), index);
                  }
                }}
                compare_by={currentItem?.compare_by}
                startDate={currentItem?.period_from}
                endDate={currentItem?.period_to}
              /> :
              <CommonDateRangePicker
                callback={(start, end) => {
                  handleChangeFields('period_from', moment(start).format('YYYY-MM-DD'), index);
                  handleChangeFields('period_to', moment(end).format('YYYY-MM-DD'), index);
                  const compareDate = getGA4ComparisonRange(moment(start).format('YYYY-MM-DD'), moment(end).format('YYYY-MM-DD'), currentItem?.compare_to);
                  handleChangeFields('pre_period_from', compareDate?.startDate, index);
                  handleChangeFields('pre_period_to', compareDate?.endDate, index);
                }}
                startDate={currentItem?.period_from}
                endDate={currentItem?.period_to}
                sectionKey={activeSections[index]}
              />
            }
          </div>
        </div>
      )}

      {regionActive &&
        <SearchEngineDropdown
          options={regionList}
          value={currentItem?.regions || []}
          onChange={(value) => handleChangeFields('regions', value, index)}
          errors={currentItem?.errors}
          isLoading={regionLoading}
        />
      }
      {/* {ga4Services &&
        <CommonSelectDropdown
          options={ga4ServicesData}
          label="Statistics & Analytics Services:"
          placeholder="Not selected"
          value={ga4ServicesData?.find((el) => el?.value === currentItem?.services) ?? ''}
          onChange={(obj) => handleChangeFields('services', obj?.value, index)}
        />
      } */}
    </>
  );
};

export default CommonInputData;
