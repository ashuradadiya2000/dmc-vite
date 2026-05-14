import { useDrop } from 'react-dnd';
import ImageCard from './Formatting/image-card';
import { ReportEditorConfig } from '../../../components/EditorToolbar';
import KeywordMetrics from './Ranking/keyword-metrics-card';
import RankingFluctuation from './Ranking/ranking-fluctuation-card';
import DistributionCard from './Ranking/distribution-card';
import AllKeywordCard from './Ranking/all-keyword-card';
import CommonCard from './Ranking/common-card';
import { DotedIcon } from '../../../components/icons/icons';
import EditableTitle from './Formatting/edit-title';
import { useNavigate, useParams } from 'react-router-dom';
import DraggableSection from './draggable-section';
import { errorToast, isArrayValid, updateReportSectionField } from '../../../helper';
import GadsCommonCard from './Google-Ads/gads-common-card';
import TableContents from './Formatting/table-contents';
import CoverPageHeader from './Formatting/cover-page-header';
import CoverPageSection from './Formatting/cover-page';
import { toast } from 'react-toastify';
import { ReportBuilderStore, UpdateReportBuilder } from '../../../services/report-builder';
import { Spinner } from 'react-bootstrap';
import { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import TextEditorSection from './Formatting/text-editor';
import useMediaQuery from '../../../helper/useMediaQuery';
import Ga4CommonCard from './Analytics/ga4-common-card';
import GscCommonCard from './Gsc/gsc-card';
import MetaAdsCard from './Meta-Ads/metaads-card';
import InquiryCard from './All-Inquiry/inquiry-card';
import { validateSectionsWithScroll } from '../data';
import { CLEAR_REPORT_DATA, MOVE_REPORT_DATA_INDEX, REMOVE_REPORT_DATA_INFO, REPORT_DATA_INFO, } from '../../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';
import FaceBookCard from './Facebook/fb-common-card';
import InstagramCard from './Instagram/insta-common-card';
import LinkedInCard from './LinkedIn/linkedIn-common-card';

const ReportSections = ({ setActiveSections, activeSections, setSelectedKeys, selectedKeys, setActiveCoverSections, activeCoverSections, setPageHeader, pageHeader, setReportData, reportData, updateReportData, loadingData, showSideBar, setShowSideBar }) => {
  const isMobile = useMediaQuery(1100);
  const reportDataList = useSelector(state => state.reportDataList);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { report_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [removeImages, setRemoveImages] = useState([]);
  const sectionRefs = useRef([]);

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, activeSections.length);
    if (activeSections?.length === 0) {
      dispatch({ type: CLEAR_REPORT_DATA });
    }
  }, [activeSections]);

  const [, drop] = useDrop(() => ({
    accept: 'form-item',
    drop: (item) => {
      if (item?.key === 'cover_page') {
        setActiveCoverSections((prev) => [...prev, item]);
      } else {
        let newIndex = null;
        setActiveSections((prev) => {
          const updatedList = item?.key === 'table_contents'
            ? [item, ...prev.filter(sec => sec.key !== 'table_contents')]
            : [...prev, item];

          const indexedList = updatedList?.map((section, idx) => {
            if (section === item) newIndex = idx;
            return { ...section, index: idx };
          });

          const isNewSection = !reportDataList.some(
            d => d.key === item?.key && d.index === newIndex
          );

          if (isNewSection) {
            dispatch({
              type: REPORT_DATA_INFO,
              payload: {
                key: item?.key,
                index: newIndex,
                data: {},
              },
            });
          }

          // ✅ Re-dispatch only existing data if needed (optional)
          reportDataList.forEach((existingDataItem) => {
            const match = indexedList?.find(
              (section) => section.key === existingDataItem.key && section.index === existingDataItem.index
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
              const scrollIndex = newIndex;
              const targetId = `${item.key}${scrollIndex}`;
              const targetElement = document.getElementById(targetId);
              if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }, 100);
          return indexedList;
        });

        setSelectedKeys((prev) => {
          const updatedKeys = item?.key === 'table_contents'
            ? [{ ...item, showClass: false }, ...prev.filter(sec => sec.key !== 'table_contents')]
            : [...prev, { ...item, showClass: false }];
          const indexedList = updatedKeys?.map((section, idx) => ({
            ...section,
            index: idx,
          }));
          return indexedList;
        });
      }
    },
  }));

  const handleRemoveSection = (item, index) => {
    if (item?.key === 'cover_page') {
      setActiveCoverSections(prev => prev.filter((_, i) => i !== index));
      setReportData(prev => {
        const newData = { ...prev };
        delete newData.cover_page;
        return newData;
      });
    } else {
      if (item?.key === 'image') {
        setRemoveImages(prev => [...prev, item]);
      }
      setActiveSections(prev => prev.filter((_, i) => i !== index));
      setSelectedKeys(prev => prev.filter((_, i) => i !== index));
      setReportData(prev => {
        const newData = { ...prev };
        delete newData.header;
        return newData;
      });

      dispatch({
        type: REMOVE_REPORT_DATA_INFO,
        payload: {
          key: item?.key,
          index: item?.index,
        },
      });
    }
  };

  const moveSection = (fromIndex, toIndex) => {
    setActiveSections((prevSections) => {
      if (prevSections[fromIndex]?.key === 'table_contents' || prevSections[toIndex]?.key === 'table_contents') {
        return prevSections;
      }

      const updated = [...prevSections];
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);

      return updated;
    });

    dispatch({
      type: MOVE_REPORT_DATA_INDEX,
      payload: { fromIndex, toIndex },
    });

    setSelectedKeys((prevSections) => {
      if (prevSections[fromIndex]?.key === 'table_contents' || prevSections[toIndex]?.key === 'table_contents') {
        return prevSections;
      }
      const updated = [...prevSections];
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);

      return updated;
    });
  };

  const handleUpdateSection = (ind, showForMatch) => {
    setSelectedKeys(prev =>
      prev.map((section, i) =>
        i === ind ? { ...section, showClass: showForMatch } : section
      )
    );
  };

  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };

  const renderSectionComponent = (item, index, dragHandleRef, i) => {
    const commonProps = { key: item?.key, label: item?.title, selectedItem: item, setActiveSections, activeSections, index, i, selectedKeys, setSelectedKeys, reportData };
    const coverCommonProps = { key: item?.key, setActiveCoverSections, activeCoverSections, index, i, setReportData, reportData, selectedItem: item, activeSections };
    return (
      <div key={item?.key} className="section-box" id={`${item.key}${index}`} ref={el => sectionRefs.current[index] = el}>
        <div className='section-remove-wrapper'>
          <div className='inner-block'>
            {item?.key !== 'cover_page' && item?.key !== 'table_contents' && <div ref={dragHandleRef} style={{ cursor: 'move' }}> <DotedIcon /></div>}
            <span className='section-bar-title'>{item?.label}</span>
            {item?.key !== 'title' && item?.key !== 'table_contents' && <i className="ri-pencil-fill font-size-16" onClick={() => handleUpdateSection(index, item?.key === 'image' ? true : false)}></i>}
            <i className="ri-delete-bin-5-fill font-size-16" onClick={() => handleRemoveSection(item, index)}></i>
          </div>
        </div>
        {(() => {
          switch (item?.key) {
            case 'cover_page':
              return <CoverPageSection {...coverCommonProps} />
            case 'table_contents':
              return <TableContents {...coverCommonProps} />;
            case 'title':
              return <div className='title-card-section'>
                <textarea
                  rows="2"
                  maxLength="150"
                  placeholder="Type something here..."
                  className='form-control'
                  value={activeSections[index]?.items?.title ?? ''}
                  onChange={(e) => handleChangeFields('title', e.target.value, index)}
                >
                </textarea>
              </div>;
            case 'image':
              return <ImageCard {...commonProps} />;
            case 'break_page':
              return <div className='widget-setting-block widget-break-wrapper'></div>;
            case 'text':
              return <div className='widget-setting-block px-0 py-0 border-0'>
                <TextEditorSection
                  config={ReportEditorConfig}
                  value={activeSections[index]?.items?.text_dec ?? ''}
                  onChange={(val) => handleChangeFields('text_dec', val, index)}
                />
              </div>;
            case 'keyword_metrics':
              return <KeywordMetrics {...commonProps} />;
            case 'ranking_fluctuation':
              return <RankingFluctuation {...commonProps} />;
            case 'distribution':
              return <DistributionCard {...commonProps} />
            case 'all_keyword':
              return <AllKeywordCard {...commonProps} />
            case 'serp':
            case 'geo_specific':
            case 'keyword_engagement':
            case 'competitor_ranking':
            case 'keyword_analysis':
            case 'ranking_urls':
              return <CommonCard {...commonProps} />
            case 'ga4_overview':
            case 'ga4_traffic':
            case 'ga4_pages':
            case 'ga4_conversions':
            case 'ga4_audience':
              return <Ga4CommonCard {...commonProps} />
            case 'gsc_metrics':
            case 'gsc_pages':
            case 'gsc_keywords':
            case 'gsc_location':
              return <GscCommonCard {...commonProps} />
            case 'fb_overview':
            case 'fb_page_engagement':
            case 'fb_country_cities':
            case 'fb_follow_unfollow':
            case 'fb_impressions':
            case 'fb_posts':
              return <FaceBookCard {...commonProps} />
            case 'ig_overview':
            case 'ig_insights':
            case 'ig_location_insights':
            case 'ig_age_gender_engaged':
            case 'ig_top_content':
            case 'ig_tagged':
            case 'ig_posts':
              return <InstagramCard {...commonProps} />
            case 'li_overview':
            case 'li_insights':
            case 'li_location':
            case 'li_visitor_demographics':
            case 'li_visitor_metrics':
            case 'li_posts':
              return <LinkedInCard {...commonProps} />
            case 'gads_overview':
            case 'campaigns':
            case 'keywords':
            case 'cities':
            case 'devices':
              return <GadsCommonCard {...commonProps} />
            case 'metaads_overview':
            case 'meta_ads_demographics':
            case 'meta_campaigns':
            case 'meta_ads_reports':
            case 'meta_devices':
              return <MetaAdsCard {...commonProps} />
            case 'leads_table':
              return <InquiryCard {...commonProps} />
            default:
              return null;
          }
        })()}
      </div>
    );
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const payload = {
        ...reportData,
        report_name: reportData?.report_name?.replaceAll(/[\\/]/g, "_"),
        ...(reportData.cover_page && {
          cover_page: {
            company_name: reportData.cover_page.company_name,
            title: reportData.cover_page.title,
            domain: reportData.cover_page.domain,
            logo: reportData.cover_page.logo || null,
          },
        }),
      };
      const { validatedSections, sectionErrors } = validateSectionsWithScroll(activeSections, sectionRefs);

      if (activeSections?.length > 0) {
        setActiveSections(validatedSections);
        const updatedSections = validatedSections?.map(({ label, title, id, index, errors, defultData, data, ...rest }) => rest);

        const tableOfContent = validatedSections?.filter(section => !['table_contents', 'text', 'break_page', 'image'].includes(section?.key))?.map(section => ({ position: section.index, title: section.items?.title ?? null, }))?.filter(Boolean);

        const tableContentStatus = updatedSections?.some(el => el?.parent_key === "table_contents");
        if (tableContentStatus) {
          payload.table_of_content = tableOfContent?.filter(item => !!item.title);
        }
        payload.sections = updatedSections?.filter(item => item?.key !== 'table_contents' && item?.items && Object.keys(item?.items)?.length > 0);
      }
      if (activeSections?.length > 0 && Object.keys(sectionErrors).length === 0) {
        const { data, status } = await ReportBuilderStore(payload);
        if (status === 200) {
          toast.success(data?.message);
          navigate(`/report-page`);
          localStorage.setItem("pdf_gen_id", data?.data?.rbId);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleUpdate = async () => {
    try {
      if (!reportData?.id) return;

      setLoading(true);
      const payload = {
        project_id: reportData.project_id,
        report_name: reportData.report_name?.replaceAll(/[\\/]/g, "_"),
        report_period: reportData.report_period,
        export_format: reportData.export_format,
        scheduling: reportData.scheduling,
        report_date_from: moment(reportData.report_date_from).format("YYYY-MM-DD"),
        report_date_to: moment(reportData.report_date_to).format("YYYY-MM-DD"),
      };

      if (removeImages?.length > 0) {
        payload.removedFiles = removeImages.map(el => el?.items?.image_name);
      }

      if (reportData.header) {
        const { bgColor, textColor, title, logo } = reportData.header;
        payload.header = {
          bgColor,
          textColor,
          title: title ?? null,
          logo: logo ?? null,
          logo_name: updateReportData?.header?.logo_name ?? null,
        };
      }

      if (reportData.cover_page) {
        const { company_name, title, domain, logo } = reportData.cover_page;
        payload.cover_page = {
          company_name,
          title,
          domain,
          logo: logo ?? null,
          logo_name: updateReportData?.cover_page?.logo_name ?? null,
        };
      }
      const { validatedSections, sectionErrors } = validateSectionsWithScroll(activeSections, sectionRefs);
      if (activeSections?.length > 0) {
        setActiveSections(validatedSections);

        const updatedData = validatedSections?.map(({ label, title, id, showClass, errors, index, defultData, data, ...rest }) => rest);

        const tableKeyList = validatedSections?.filter(section => !["table_contents", "text", "break_page", "image"].includes(section?.key))?.map(section => ({ position: section?.index, title: section?.items?.title ?? null, }))?.filter(Boolean);

        const tableContentStatus = updatedData?.some(el => el?.parent_key === "table_contents");
        if (tableContentStatus) {
          payload.table_of_content = tableKeyList?.filter(item => !!item.title);
        }
        payload.sections = updatedData?.filter(item => item.key !== 'table_contents' && item?.items && Object.keys(item?.items)?.length > 0);
      }

      if (Object.keys(sectionErrors).length === 0) {
        const { data, status } = await UpdateReportBuilder(reportData.id, payload);
        if (status === 200) {
          toast.success(data?.message);
          navigate(`/report-page`);
          localStorage.setItem("pdf_gen_id", data?.data?.rbId);
        }
      }
      setLoading(false);
    } catch (error) {

      setLoading(false);
      errorToast(error);
    }
  };

  const handleCancel = () => {
    navigate('/report-page')
    dispatch({ type: CLEAR_REPORT_DATA });
  }

  return (
    <div ref={drop} className={`report-right-screen ${isMobile ? "is_mobile" : ""} ${showSideBar ? "is_active" : ""}`}>
      {isMobile && (
        <div className="mobileDrawer" onClick={() => setShowSideBar(!showSideBar)}>
          <i className={showSideBar ? "ri-arrow-left-double-fill" : "ri-arrow-right-double-fill"}></i>
        </div>
      )}
      <div className='chat-title-heading'>
        <div className="heading editable-title-block">
          <EditableTitle
            setReportData={setReportData}
            reportData={reportData}
          />
        </div>
        <div className='message-btn-action'>
          <button className='btn btn-sm btn-outline-danger min-100' onClick={handleCancel}>Discard</button>

          <button className='btn btn-sm btn-green min-100' disabled={loading} onClick={report_id ? handleUpdate : handleSubmit}>
            Save {loading && <Spinner size='sm' className="ms-2" />}
          </button>
        </div>
      </div>
      <div className='report-card-section'>
        {loadingData ? <div className="page-loading"><Spinner animation="border" variant="secondary" /></div> : <>
          {isArrayValid(activeCoverSections)?.length > 0 && (
            <DraggableSection
              key={`${activeCoverSections[0].key}-0`}
              id={activeCoverSections[0]?.key}
              index={0}
              moveSection={moveSection}
            >
              {(dragHandleRef) => (
                <div className="cover-page-block">
                  {renderSectionComponent(activeCoverSections[0], 0, dragHandleRef)}
                </div>
              )}
            </DraggableSection>
          )}

          {isArrayValid(activeSections)?.length > 0 && (
            <DraggableSection
              key={`${activeSections[0].key}-0`}
              id={activeSections[0]?.key}
              index={0}
              moveSection={moveSection}
            >
              {(dragHandleRef) => (
                <div className="main-report-page">
                  <CoverPageHeader setPageHeader={setPageHeader} pageHeader={pageHeader} setReportData={setReportData} reportData={reportData} />
                  <div className="added-sections">
                    {renderSectionComponent(activeSections[0], 0, dragHandleRef)}
                    {activeSections?.slice(1)?.map((item, index) => (
                      <DraggableSection
                        key={`${item.key}-${index + 1}`}
                        id={item?.key}
                        index={index + 1}
                        moveSection={moveSection}
                      >
                        {(dragHandleRef) => renderSectionComponent(item, index + 1, dragHandleRef, index)}
                      </DraggableSection>
                    ))}
                  </div>
                </div>
              )}
            </DraggableSection>
          )}
        </>}
      </div>
    </div>
  );
};

export default ReportSections;
