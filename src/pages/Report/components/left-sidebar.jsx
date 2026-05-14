import { useEffect, useState } from 'react'
import { AiGradientIcon, DotedIcon, ReportBackIcon, SectionSettingsIcon, SingleDotedIcon } from '../../../components/icons/icons'
import SearchSelect from '../../../components/select'
import { useDispatch, useSelector } from 'react-redux';
import { ProjectDropdown } from '../../AgencyDashboard/components/project-chart/common-chart';
import { useNavigate } from 'react-router-dom';
import { CommonSelectDropdown, exportFormatData, formattingData, sectionsDataList } from '../data';
import { ConnectionFlags, isArrayValid, periodDataList } from '../../../helper';
import { Accordion, Collapse } from 'react-bootstrap';
import { FormattingSidebarItem, SectionsSidebarItem } from './sidebar-list';
import AddPlusIcon from '../../../assets/images/add-plus-icons.png';
import moment from 'moment';
import CommonDateRangePicker from './datepicker';
import { REPORT_DATA_INFO } from '../../../redux/constants/actionTypes';

const ReportLeftSidebar = ({ setSelectedKeys, selectedKeys, setActiveSections, activeCoverSections, setActiveCoverSections, setReportData, reportData, connectionFlag, flagLoading, FetchAllConnection }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const reportDataList = useSelector(state => state.reportDataList);
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const singleSelectKeys = ['cover_page', 'table_contents'];
  const [openCollapse, setOpenCollapse] = useState('facebook');

  const handleCollapse = (key) => {
    if (openCollapse === key) {
      setOpenCollapse(null);
    } else {
      setOpenCollapse(key);
    }
  }

  const handleAddSection = (item, parent_key) => {
    if (item?.key === 'cover_page') {
      setActiveCoverSections((prev) => [...prev, item]);
    } else {
      const newSection = { ...item, parent_key };
      let newIndex = null;
      setActiveSections((prev) => {
        const filtered = item?.key === 'table_contents'
          ? prev.filter(sec => sec.key !== 'table_contents')
          : [...prev];

        const updatedList = item?.key === 'table_contents'
          ? [newSection, ...filtered]
          : [...filtered, newSection];

        const indexed = updatedList?.map((sec, idx) => {
          // Capture index of the newly added section

          if (sec === newSection) {
            newIndex = idx;
          }
          return { ...sec, index: idx };
        });

        const finalIndex = item.key === 'table_contents' ? 0 : newIndex;

        const isNewSection = !reportDataList.some(
          d => d.key === newSection.key && d.index === finalIndex
        );

        if (isNewSection) {
          dispatch({
            type: REPORT_DATA_INFO,
            payload: {
              key: newSection.key,
              index: finalIndex,
              data: {},
            },
          });
        }

        // Rehydrate previously stored data
        reportDataList.forEach((existingDataItem) => {
          const match = indexed.find(
            (section) =>
              section.key === existingDataItem.key &&
              section.index === existingDataItem.index
          );
          if (match) {
            dispatch({
              type: REPORT_DATA_INFO,
              payload: {
                key: existingDataItem.key,
                index: existingDataItem.index,
                data: existingDataItem.data,
              },
            });
          }
        });

        setTimeout(() => {
          if (newIndex !== null) {
            const scrollIndex = newIndex; // 🔁 scroll to next element if needed
            const targetId = `${item.key}${scrollIndex}`;
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }, 100);

        return indexed;
      });
      setSelectedKeys((prev) => {
        const newKey = { ...item, parent_key, showClass: false };
        const updatedList = item?.key === 'table_contents'
          ? [newKey, ...prev.filter(sec => sec.key !== 'table_contents')]
          : [...prev, newKey];

        // Optional: add index to each selectedKey as well
        return updatedList.map((sec, idx) => ({
          ...sec,
          index: idx,
        }));
      });
    }
  }

  const handleChangeFields = (fieldName, value) => {
    setReportData(prev => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  useEffect(() => {
    const updateDefaultField = (fieldName, list, index = 0, valueKey = 'project_id') => {
      if (!reportData?.[fieldName] && list?.length > index) {

        const defaultValue = list[index]?.[valueKey];
        setReportData(prev => ({
          ...prev,
          [fieldName]: defaultValue,
        }));
      }
    };

    updateDefaultField('project_id', projectDataList, 0, 'project_id');
    updateDefaultField('url', projectDataList, 0, 'url');
    updateDefaultField('report_period', periodDataList, 5, 'value');
    updateDefaultField('report_date_from', periodDataList, 5, 'startDate');
    updateDefaultField('report_date_to', periodDataList, 5, 'endDate');
    updateDefaultField('export_format', exportFormatData, 0, 'value');

  }, [projectDataList, exportFormatData, periodDataList]);

  return (
    <>
      <button className='btn back-btn' onClick={() => navigate('/report-page')}><ReportBackIcon />Back</button>
      <div className='form-group'>
        <label className="form-label">Project:</label>
        <ProjectDropdown
          projectData={projectDataList}
          value={projectDataList?.find((el) => el?.project_id === reportData?.project_id) ?? ''}
          onChange={(obj) => {
            handleChangeFields('project_id', obj?.project_id);
            handleChangeFields('url', obj?.url);
            FetchAllConnection(obj?.project_id);
          }}
        />
      </div>
      <CommonSelectDropdown
        options={periodDataList}
        label="Report Period:"
        placeholder="Select Period"
        value={periodDataList?.find((el) => el?.value === reportData?.report_period) ?? ''}
        onChange={(obj) => {
          handleChangeFields('report_period', obj?.value);
          if (obj?.value === "custom") {
            const defaultStart = moment().subtract(7, "days").toDate();
            const defaultEnd = moment().subtract(1, "day").toDate();
            handleChangeFields('report_date_from', moment(new Date(defaultStart)).format('YYYY-MM-DD'));
            handleChangeFields('report_date_to', moment(new Date(defaultEnd)).format('YYYY-MM-DD'));
          } else {
            handleChangeFields('report_date_from', obj?.startDate);
            handleChangeFields('report_date_to', obj?.endDate);
          }
        }}
      />
      {reportData?.report_period === "custom" && <div className='form-group'>
        <label className="form-label"> <span>Custom Range:</span> </label>
        <div className='select-widget-settings'>
          <CommonDateRangePicker
            position={true}
            callback={(start, end) => {
              const formatDate = (date) => moment(date)?.format('YYYY-MM-DD');
              handleChangeFields('report_date_from', formatDate(start));
              handleChangeFields('report_date_to', formatDate(end));
            }}
            startDate={reportData?.report_date_from}
            endDate={reportData?.report_date_to}
          />
        </div>
      </div>}
      <div className='form-group'>
        <label className="form-label">Export Format:</label>
        <SearchSelect
          options={exportFormatData || []}
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value}
          placeholder="Select Format"
          value={exportFormatData?.find((el) => el?.value === reportData?.export_format) ?? ''}
          onChange={(obj) => handleChangeFields('export_format', obj?.value)}
          formatOptionLabel={obj => (
            <div className="project-item text-capitalize">
              {obj?.icons}
              {obj?.label}
            </div>
          )}
          className="project-dropdown-menu"
        />
      </div>
      {/* <div className='schedule-report-settings'>
        <Form.Check
          label="Schedule report"
          type="switch"
          id="scheduling"
          checked={reportData?.scheduling === 1 ? true : false}
          value={reportData?.scheduling === 1}
          onChange={(e) => handleChangeFields('scheduling', e.target.checked ? 1 : 0)}
        />
      </div> */}
      <div className='form-group'>
        <Accordion className='report-collapse-section'>
          <Accordion.Item eventKey="formatting">
            <Accordion.Header><label className="form-label mb-0"><strong>Formatting:</strong></label></Accordion.Header>
            <Accordion.Body className='p-0 pt-2'>
              <ul className='formatting-list ps-0'>
                {isArrayValid(formattingData)?.map((item, i) => {
                  const isDisabled = singleSelectKeys.includes(item?.key) && selectedKeys.some(selected => selected.key === item.key) || activeCoverSections?.some(selected => selected.key === item.key);
                  return (
                    <FormattingSidebarItem item={item} index={i} isDisabled={isDisabled} handleOnClick={() => handleAddSection(item, item?.parent_key)} />
                  );
                })}
              </ul>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
      <div className='form-group'>
        <label className="form-label">Sections:</label>
        <Accordion className='report-collapse-section'>
          {isArrayValid(sectionsDataList)?.map((item, index) => {
            return (
              <Accordion.Item eventKey={index}>
                <Accordion.Header><SectionSettingsIcon />{item?.sections_title}
                  {item?.parent_key !== 'social_media' && <ConnectionFlags loading={flagLoading} isStatus={connectionFlag?.[item?.flag_key]} />}
                </Accordion.Header>
                <Accordion.Body>
                  <ul className='collapse-section-list'>
                    <li>
                      <i className="defult-icon"><AiGradientIcon /></i>
                      <i className="hover-icon">
                        <img src={AddPlusIcon} alt="add" />
                      </i>
                      <span>{item?.ai_title}</span>
                    </li>
                    {item?.parent_key === 'social_media' ?
                      isArrayValid(item?.itemList)?.map((el, i) => {
                        return (
                          <div className='inner-collapse-block' key={i}>
                            <div className={`title-text accordion-button ${openCollapse == el?.key ? '' : 'collapsed'}`} onClick={() => handleCollapse(el?.key)}>
                              <i className="defult-icon"><DotedIcon /></i>{el?.label}<ConnectionFlags loading={flagLoading} isStatus={connectionFlag?.[el?.flag_key]} />
                            </div>
                            <Collapse in={openCollapse == el?.key} timeout={300}>
                              <ul>
                                {isArrayValid(el?.items)?.map((ele, ind) => {
                                  return (
                                    <>
                                      <SectionsSidebarItem item={ele} parent_key={el?.parent_key} index={ind} handleOnClick={() => handleAddSection(ele, el?.parent_key)} customIcon={<SingleDotedIcon />} />
                                    </>
                                  );
                                })}
                              </ul>
                            </Collapse>
                          </div>
                        );
                      })
                      :
                      isArrayValid(item?.itemList)?.map((el, i) => {
                        return (
                          <SectionsSidebarItem item={el} parent_key={item?.parent_key} index={i} handleOnClick={() => handleAddSection(el, item?.parent_key)} />
                        );
                      })}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      </div>
    </>
  )
}

export default ReportLeftSidebar
