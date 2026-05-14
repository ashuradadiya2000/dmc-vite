import React, { useEffect, useState } from 'react'
import ReportLeftSidebar from './components/left-sidebar'
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import ReportSections from './components/report-section';
import { formattingData, sectionsDataList } from './data';
import { useParams } from 'react-router-dom';
import { GetReportBuilderDetails } from '../../services/report-builder';
import useMediaQuery from '../../helper/useMediaQuery';
import { useDispatch, useSelector } from 'react-redux';
import { errorToast, isArrayValid } from '../../helper';
import { CLEAR_REPORT_DATA, REPORT_DATA_INFO } from '../../redux/constants/actionTypes';
import { ProjectAllConnection } from '../../services/projects';

const CreateReport = () => {
  const dispatch = useDispatch();
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const { report_id } = useParams();
  const isMobile = useMediaQuery(1100);
  const [loading, setLoading] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState([]);
  const [activeSections, setActiveSections] = useState([]);
  const [reportData, setReportData] = useState(null);
  const [updateReportData, setUpdateReportData] = useState(null);
  const [activeCoverSections, setActiveCoverSections] = useState([]);
  const [showSideBar, setShowSideBar] = useState(false);
  const [connectionFlag, setConnectionFlag] = useState("");
  const [flagLoading, setFlagLoading] = useState(false);

  const [pageHeader, setPageHeader] = useState({
    title: 'DM Cockpit',
    textColor: '#ffffff',
    bgColor: '#2d023d',
    logo: null,
  });

  useEffect(() => {
    if (isMobile) {
      setShowSideBar(false);
    } else {
      setShowSideBar(true);
    }
  }, [isMobile]);

  const fetchReportDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetReportBuilderDetails(atob(report_id));
      if (status === 200) {
        dispatch({ type: CLEAR_REPORT_DATA });
        const report = data?.data;
        if (report?.project_id) {
          FetchAllConnection(report?.project_id);
        }
        setUpdateReportData(report);
        setPageHeader(report?.header)
        const projectUrl = projectDataList?.find(item => item?.id === report?.project_id);
        setReportData({
          ...report,
          url: projectUrl?.url ?? null
        });

        const table_contents = {
          "index": 0,
          "parent_key": "table_contents",
          "key": "table_contents",
          "label": "Table of contents",
        }

        const filterDate = isArrayValid(report?.sections)?.map((section, index) => {
          const matchedSection = sectionsDataList?.find(s =>
            s.itemList.some(item =>
              item.key === section.key || item?.items?.some(sub => sub.key === section.key)
            )
          );

          const matchedLabel = matchedSection?.itemList?.flatMap(item => [item, ...(item.items || [])])?.find(item => item.key === section.key)?.label;

          const matchedFormatting = formattingData?.find(el => el.key === section.key);

          return {
            ...section,
            label: matchedLabel || matchedFormatting?.label,
            showClass: true,
            id: report?.id,
            index: report?.table_of_content ? index + 1 : index,
            defultData: true,
          };
        }) || [];

        setActiveSections(prev => [...prev, ...(report?.table_of_content ? [table_contents] : ''), ...filterDate]);
        const reduxdata = [...(report?.table_of_content ? [table_contents] : ''), ...filterDate]
        const allowedKeys = ["table_contents", "title", "text", "image"];

        reduxdata?.forEach((item) => {
          if (allowedKeys.includes(item.key)) {
            dispatch({
              type: REPORT_DATA_INFO,
              payload: {
                key: item.key,
                index: item.index,
                data: item.items ?? {},
              },
            });
          }
        });
        setSelectedKeys(prev => [...prev, ...(report?.table_of_content ? [table_contents] : ''), ...filterDate]);
        if (report?.cover_page) {
          setActiveCoverSections([
            {
              items: report?.cover_page,
              parent_key: 'cover_page',
              key: 'cover_page',
              label: 'Cover page',
            }
          ]);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (report_id) {
      fetchReportDetails();
    } else if (projectDataList?.length > 0) {
      FetchAllConnection(projectDataList[0]?.project_id);
    }
  }, [report_id]);

  const FetchAllConnection = async (project_id) => {
    try {
      setFlagLoading(true);
      const { data, status } = await ProjectAllConnection(project_id);
      if (status === 200) {
        setConnectionFlag(data?.data);
      }
      setFlagLoading(false);
    } catch (error) {
      setFlagLoading(false);
    }
  };

  return (
    <>
      <div className='create-report-wrapper'>
        <DndProvider backend={HTML5Backend}>
          <div className={`report-left-screen ${isMobile ? "is_mobile" : ""} ${showSideBar ? "is_active" : ""}`}>
            <ReportLeftSidebar
              setSelectedKeys={setSelectedKeys}
              selectedKeys={selectedKeys}
              activeSections={activeSections}
              setActiveSections={setActiveSections}
              activeCoverSections={activeCoverSections}
              setActiveCoverSections={setActiveCoverSections}
              setReportData={setReportData}
              reportData={reportData}
              connectionFlag={connectionFlag}
              flagLoading={flagLoading}
              FetchAllConnection={FetchAllConnection}
            />
          </div>
          <ReportSections
            activeSections={activeSections}
            setActiveSections={setActiveSections}
            setSelectedKeys={setSelectedKeys}
            selectedKeys={selectedKeys}
            setActiveCoverSections={setActiveCoverSections}
            activeCoverSections={activeCoverSections}
            setPageHeader={setPageHeader}
            pageHeader={pageHeader}
            setReportData={setReportData}
            reportData={reportData}
            updateReportData={updateReportData}
            loadingData={loading}
            showSideBar={showSideBar}
            setShowSideBar={setShowSideBar}
          />
        </DndProvider>
      </div>
    </>
  )
}

export default CreateReport
