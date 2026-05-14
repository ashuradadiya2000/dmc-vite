import React, { useState, useEffect } from 'react';
import { keywordData } from '../data.js';
import { Modal, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import PositionsCharts from './components/Charts/index.js';
import PositionsFilter from '../../../../pages/KeywordRanking/Details/components/PositionsFilter.js';
import KeywordTable from './components/keyword-table.js';
import { isArrayValid, safeAtob, SerpFeatures } from '../../../../helper/index.js';
import ExportKeywordModal from '../../../../components/export-keyword/index.js';
import { useSelector } from 'react-redux';
import ExportKeywordGroupModal from '../../../../components/export-keyword/exportGroup.js';
import SelectOrCreateTag from './components/SelectOrCreateTag.js';
import SelectOrCreateGroup from './components/SelectOrCreateGroup.js';
import SelectOrTargetUrl from './components/SelectOrTargetUrl.js';
import AddProjectPage from '../../AddProjectForm/index.js';
import LocationDatePicker from '../DatePicker/index.js';
import LocationName from './components/location-name.js';

export default function KeywordRankingDetail() {
  const { id } = useParams();
  const { start, end } = useSelector((state) => state?.dateRange);
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  const project_name = 'https://www.demo.com'
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const [current, setCurrent] = useState('all');
  const [loadingTable, setLoadingTable] = useState(false);
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [selectedViewMode, setSelectedViewMode] = useState(localStorage.getItem('view_mode') ?? 'list');
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const [selectkeywordsId, setSelectkeywordsId] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keywordLoading, setKeywordLoading] = useState(false);
  const [keywordPositionsList, setKeywordPositionsList] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [showViewMode, setShowViewMode] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [detailsEventsData, setdetailsEventsData] = useState();
  const [showUpdateProject, setShowUpdateProject] = useState(false);
  const handleCloseUpdate = () => setShowUpdateProject(false);

  useEffect(() => {
    if (selectedViewMode === 'list') {
      SerpFeatures(keywordData?.keyword_position?.data);
    } else if (selectedViewMode === 'group') {
      keywordData?.group_keyword_position?.data?.map((ele) => {
        return SerpFeatures(ele?.item);
      });
    } else if (selectedViewMode === 'tag') {
      keywordData?.tag_keyword_position?.data?.map((ele) => {
        return SerpFeatures(ele?.item);
      });
    } else if (selectedViewMode === 'target_url') {
      keywordData?.target_url_keyword_position?.data?.map((ele) => {
        return SerpFeatures(ele?.item);
      });
    } else if (selectedViewMode === 'href') {
      keywordData?.href_keyword_position?.data?.map((ele) => {
        return SerpFeatures(ele?.item);
      });
    }
    if (selectedViewMode === 'list') {
      setKeywordPositionsList(keywordData?.keyword_position?.data);
    } else if (selectedViewMode === 'group') {
      setKeywordPositionsList(keywordData?.group_keyword_position?.data);
    } else if (selectedViewMode === 'tag') {
      setKeywordPositionsList(keywordData?.tag_keyword_position?.data);
    } else if (selectedViewMode === 'target_url') {
      setKeywordPositionsList(keywordData?.target_url_keyword_position?.data);
    } else if (selectedViewMode === 'href') {
      setKeywordPositionsList(keywordData?.href_keyword_position?.data);
    }
    setdetailsEventsData(keywordData)
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [keywordData, selectedViewMode]);

  const getSummaryByTopPositions = async (val) => {
    setCurrent(val);
  }

  const handleSearchKeyword = (e) => {
    const searchKeyword = e.target.value.toLowerCase();
    setSearchValue(e.target.value);
    if (searchKeyword) {
      if (selectedViewMode === 'list') {
        const filtered = keywordPositionsList?.filter((item) =>
          Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchKeyword.toLowerCase())
          )
        );
        setKeywordPositionsList(filtered);
      } else {
        const filtered = keywordPositionsList?.map(group => {
          const filteredItems = group.item?.filter(item =>
            Object.values(item).some(val =>
              String(val).toLowerCase().includes(searchKeyword.toLowerCase())
            )
          );
          return { ...group, item: filteredItems };
        }).filter(group => group.item && group.item.length > 0);
        setKeywordPositionsList(filtered);
      }
    } else {
      if (selectedViewMode === 'list') {
        setKeywordPositionsList(keywordData?.keyword_position?.data);
      } else if (selectedViewMode === 'group') {
        setKeywordPositionsList(keywordData?.group_keyword_position?.data);
      } else if (selectedViewMode === 'tag') {
        setKeywordPositionsList(keywordData?.tag_keyword_position?.data);
      } else if (selectedViewMode === 'target_url') {
        setKeywordPositionsList(keywordData?.target_url_keyword_position?.data);
      } else if (selectedViewMode === 'href') {
        setKeywordPositionsList(keywordData?.href_keyword_position?.data);
      }
    }
  };
  const MenuItem = ({ index, onClick, iconClass, text, viewMode, selectedViewMode }) => (
    <li key={index} onClick={() => onClick(viewMode)} className={selectedViewMode === viewMode ? "active" : ""}>
      <i className={iconClass}></i>
      <span>{text}</span>
    </li>
  );

  const menuItems = [
    { index: 0, viewMode: "list", iconClass: "ri-list-check", text: "List" },
    { index: 1, viewMode: "group", iconClass: "ri-folder-line", text: "Groups" },
    { index: 2, viewMode: "tag", iconClass: "ri-price-tag-3-line", text: "Tags" },
    { index: 3, viewMode: "target_url", iconClass: "ri-link-m", text: "Target URL" },
    { index: 4, viewMode: "href", iconClass: "ri-links-line", text: "URL in SERP" },
  ];
  const handleDropdownClick = () => {
    setShowViewMode(!showViewMode);
  };

  const getKeywordListByView = async (mode) => {
    localStorage.setItem('view_mode', mode);
    setSelectedViewMode(mode);
  }
  const handleShowUpdate = (id) => {
    localStorage.setItem('update_project', true);
    setShowUpdateProject(true);
  };
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/projects-dashboard">Dashboard</Link></li>
        <li><Link to={window.location.href}>{project_title}</Link></li>
        <li><Link to={`demo/project/${id}/summary`}>Rankings</Link></li>
        <li>Details</li>
      </div>
      <div className="county-date-block mb-3">
        <LocationDatePicker />
        <div className="btn-groups ms-auto">
          <div className="dropdown ms-auto">
            <button className="btn btn-primary btn-sm dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
              <i className="ri-settings-2-line font-size-14"></i>
            </button>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
              <li className="dropdown-item" onClick={() => handleShowUpdate(id)}>Project Settings</li>
              <li className="dropdown-item" onClick={() => handleShowUpdate(id)}>Add Location</li>
            </ul>
          </div>
        </div>
      </div>
      {loadingTable ? <div className='page-loading'><Spinner animation="border" variant="secondary" /></div> : <>
        <div className="title-location-block">
          <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
          <LocationName />
        </div>
        <PositionsFilter
          detailsEventsData={keywordData}
          current={current}
          getSummaryByTopPositions={getSummaryByTopPositions}
        />
        <PositionsCharts />
        <div className="button-groups mb-3">
          <h4 className="g-title mb-0">Keyword Positions</h4>
          <div className='searchbar-block'>
            <input type="search" className="form-control" placeholder="Search..." value={searchValue ?? ''} onChange={handleSearchKeyword} />
          </div>
          {!selectkeywords?.length > 0 && (
            <>
              <div className="dropdown view-mode-dropdown">
                <div className="btn btn-primary btn-sm dropdown-toggle" data-bs-toggle="dropdown" onClick={handleDropdownClick} >
                  View mode :
                  <span className='view-name mx-2'>
                    <i className={selectedViewMode == "list" ? "ri-list-check" : selectedViewMode == "group" ? "ri-folder-line" : selectedViewMode == "tag" ? "ri-price-tag-3-line" : selectedViewMode == "target_url" ? "ri-link-m" : selectedViewMode == "href" ? "ri-links-line" : ''}></i>
                    <span className="ms-1">
                      {selectedViewMode === '' ? 'list' : selectedViewMode.replace('_', ' ')}
                    </span>
                  </span>
                  <i className="ri-arrow-down-s-line"></i>
                </div>
                <ul className="dropdown-menu p-0">
                  {isArrayValid(menuItems)?.map(item => (
                    <MenuItem key={item?.index} {...item} onClick={getKeywordListByView} selectedViewMode={selectedViewMode} />
                  ))}
                </ul>
              </div>
            </>
          )}
          {selectkeywords?.length > 0 && (
            <>
              <SelectOrTargetUrl
                urllist={detailsEventsData?.targetUrlLists}
              />
              <SelectOrCreateGroup
                groups={detailsEventsData?.groupLists}
                addtogroup={selectkeywords}
              />
              <SelectOrCreateTag
                taglist={detailsEventsData?.tagLists}
              />
            </>
          )}
          {selectedViewMode == 'list' && (
            <>
              <ExportKeywordModal
                csvdata={keywordPosition}
                date_column={detailsEventsData}
                selectedlocation={selectedLocation}
                checkedAll={checkedAll}
                dateRange={{ start, end }}
                showExport={showExport}
                setShowExport={setShowExport}
                current={current}
                defaultData={keywordPositionsList}
                selectkeywords={selectkeywords}
              />
            </>
          )}
          {selectedViewMode !== 'list' && (
            <>
              <ExportKeywordGroupModal
                csvdata={keywordPosition}
                date_column={detailsEventsData}
                selectedlocation={selectedLocation}
                checkedAll={checkedAll}
                dateRange={{ start, end }}
                showExport={showExport}
                setShowExport={setShowExport}
                selectedViewMode={selectedViewMode}
                current={current}
                defaultData={keywordPositionsList}
                selectkeywords={selectkeywords}
                setSelectkeywords={setSelectkeywords}
              />
            </>
          )}
        </div>
        <div className="gtable keyword-positions-table">
          <KeywordTable
            data={keywordPositionsList}
            date_column={keywordData?.date_column}
            setKeywordPosition={setKeywordPosition}
            keywordPosition={keywordPosition}
            viewMode={selectedViewMode}
            groupLists={keywordData?.groupLists}
            tagLists={keywordData?.tagLists}
            selectkeywords={selectkeywords}
            setSelectkeywords={setSelectkeywords}
            setCheckedAll={setCheckedAll}
            loading={loading}
            setSelectkeywordsId={setSelectkeywordsId}
            selectkeywordsId={selectkeywordsId}
          />
        </div>
      </>}
      <Modal show={showUpdateProject} onHide={handleCloseUpdate} size={'xl'} className='project-flow-modal' fullscreen={true}>
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setShowUpdateProject}
              ranking_page={true}
              connection_page={true}
            />
          </div>
        </>
      </Modal>
    </>
  );
}
