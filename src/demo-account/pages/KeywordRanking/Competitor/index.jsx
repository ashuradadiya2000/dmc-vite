import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LocationDatePicker from '../DatePicker';
import CompetitorTable from './competitor-table';
import AddCompetitorModal from './add-competitor';
import ExportCompetitorKeyword from '../../../../components/export-competitor-keyword';
import ExportCompetitorKeywordGroup from '../../../../components/export-competitor-keyword/exportGroup';
import SelectOrCreateGroup from './SelectOrCreateGroup';
import SelectOrCreateTag from './SelectOrCreateTag';
import LocationName from '../Details/components/location-name';
import { competitorGroupData, competitorListData, competitorTagData } from './data';
import { Modal } from 'react-bootstrap';
import AddProjectPage from '../../AddProjectForm';
import AddKeywordsModal from '../../AddProjectForm/add-keywords';
import { countryData } from '../data';
import LogoSvg from '../../../../components/logo';
import { safeAtob } from '../../../../helper';

export default function Competitor() {
  const [checkedAll, setCheckedAll] = useState(false);
  const [selectkeywords, setSelectkeywords] = useState([]);
  const [keywordPosition, setKeywordPosition] = useState([]);
  const [competitorData, setCompetitorData] = useState();
  const [competitorList, setCompetitorList] = useState([]);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const [selectedViewMode, setSelectedViewMode] = useState(localStorage.getItem('view_mode_c') ?? 'list');
  const [showViewModa, setShowViewModa] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState([]);

  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  const getKeywordListByView = async (mode) => {
    localStorage.setItem('view_mode_c', mode);
    setSelectedViewMode(mode);
  }
  useEffect(() => {
    if (selectedViewMode === 'list') {
      setCompetitorList(competitorListData?.compKeywords);
    } else if (selectedViewMode === 'group') {
      setCompetitorList(competitorListData?.groupCompKeywords);
    } else if (selectedViewMode === 'tag') {
      setCompetitorList(competitorListData?.tagCompKeywords);
    }
    setCompetitorData(competitorListData);
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [competitorListData, selectedViewMode]);

  const handleSearchKeyword = (e) => {
    const searchKeyword = e.target.value.toLowerCase();
    setSearchValue(e.target.value);
    if (searchKeyword) {
      if (selectedViewMode === 'list') {
        const filtered = competitorList?.filter((item) =>
          Object.values(item).some((val) =>
            String(val).toLowerCase().includes(searchKeyword.toLowerCase())
          )
        );
        setCompetitorList(filtered);
      } else {
        const filtered = competitorList?.map(group => {
          const filteredItems = group.item?.filter(item =>
            Object.values(item).some(val =>
              String(val).toLowerCase().includes(searchKeyword.toLowerCase())
            )
          );
          return { ...group, item: filteredItems };
        }).filter(group => group.item && group.item.length > 0);
        setCompetitorList(filtered);
      }
    } else {
      if (selectedViewMode === 'list') {
        setCompetitorList(competitorListData?.compKeywords);
      } else if (selectedViewMode === 'group') {
        setCompetitorList(competitorListData?.groupCompKeywords);
      } else if (selectedViewMode === 'tag') {
        setCompetitorList(competitorListData?.tagCompKeywords);
      }
    }
  };
  const [showCompetitor, setShowCompetitor] = useState(false);
  const [showUpdateProject, setShowUpdateProject] = useState(false);
  const handleCloseUpdate = () => setShowUpdateProject(false);

  const [showAddKeyword, setShowAddKeyword] = useState(false);
  const handleCloseAddKeyword = () => setShowAddKeyword(false);
  const handleShowAddKeyword = () => {
    setShowAddKeyword(true);
  };
  const handleShowUpdate = () => {
    localStorage.setItem('update_project', true);
    setShowUpdateProject(true);
  };

  const handleCompetitorCount = () => {
    setShowCompetitor(true);
  };
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/projects-dashboard">Dashboard</Link></li>
        <li><Link to={window.location.href}>{project_title}</Link></li>
        <li>Keyword Competitor</li>
      </div>
      <div className="county-date-block mb-3">
        <LocationDatePicker />
        <div className="dropdown ms-auto">
          <button className="btn btn-primary btn-sm dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
            <i className="ri-settings-2-line font-size-14"></i>
          </button>
          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <li className="dropdown-item" onClick={handleShowAddKeyword}>Add Keyword</li>
            <li className="dropdown-item" onClick={handleShowUpdate}>Add Location</li>
            <li className="dropdown-item" onClick={handleCompetitorCount}>Add Competitors</li>
          </ul>
        </div>
      </div>
      <div className="title-location-block">
        <h4 className="g-title me-0">{project_name ? project_name : ''}</h4>
        <LocationName />
      </div>
      <div className="button-groups mb-3">
        <h4 className="g-title mb-0">Keyword Positions</h4>
        <div className="app-search keyword-search-box">
          <div className="position-relative">
            <input type="search" className="form-control" placeholder="Search..." value={searchValue ?? ''} onChange={handleSearchKeyword} />
          </div>
        </div>

        {!selectkeywords?.length > 0 && (
          <>
            <div className="dropdown view-mode-dropdown">
              <div
                className="btn btn-primary btn-sm dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                View mode :
                <span className="mx-2">
                  {selectedViewMode === '' ? 'list' : selectedViewMode.replace('_', ' ')}
                </span>
                <i className="ri-arrow-down-s-line "></i>
              </div>
              <ul className="dropdown-menu p-0">
                <li key={0} onClick={() => getKeywordListByView('list')} className={selectedViewMode == "list" ? "active" : ""}>
                  <i className="ri-list-check"></i>
                  <span>List</span>
                </li>
                <li key={1} onClick={() => getKeywordListByView('group')} className={selectedViewMode == "group" ? "active" : ""}>
                  <i className="ri-folder-line"></i>
                  <span>Groups</span>
                </li>
                <li key={2} onClick={() => getKeywordListByView('tag')} className={selectedViewMode == "tag" ? "active" : ""}>
                  <i className="ri-price-tag-3-line"></i>
                  <span>Tags</span>
                </li>
              </ul>
            </div>
          </>
        )}
        {selectkeywords.length > 0 && (
          <>
            <SelectOrCreateGroup
              groups={competitorData?.groupLists}
              addtogroup={selectkeywords}
            />
            <SelectOrCreateTag
              taglist={competitorData?.tagLists}
            />
          </>
        )}
        {selectedViewMode == 'list' && (
          <>
            <ExportCompetitorKeyword
              csvdata={keywordPosition}
              date_column={competitorData}
              checkedAll={checkedAll}
              showExport={showExport}
              setShowExport={setShowExport}
              defaultData={competitorList}
              selectkeywords={selectkeywords}
            />
          </>
        )}
        {selectedViewMode != 'list' && (
          <>
            <ExportCompetitorKeywordGroup
              csvdata={keywordPosition}
              date_column={competitorData}
              checkedAll={checkedAll}
              showExport={showExport}
              setShowExport={setShowExport}
              defaultData={competitorList}
              selectkeywords={selectkeywords}
            />
          </>
        )}
      </div>
      <div className="gtable keyword-positions-table competitor-table">
        <CompetitorTable
          data={competitorList}
          date_column={competitorData?.competitorColumn}
          setKeywordPosition={setKeywordPosition}
          keywordPosition={keywordPosition}
          viewMode={selectedViewMode}
          groupLists={competitorData?.groupLists}
          tagLists={competitorData?.tagLists}
          selectkeywords={selectkeywords}
          setSelectkeywords={setSelectkeywords}
          setCheckedAll={setCheckedAll}
          loading={loading}
        />
      </div>
      <Modal show={showAddKeyword} onHide={handleCloseAddKeyword} size={'xl'} className='project-flow-modal' fullscreen={true}>
        <>
          <div className="modal-body">
            <div className='logo-breadcrumb-block'>
              <LogoSvg />
              <div className="breadcrumb">
                <li style={{ cursor: 'pointer' }} onClick={handleCloseAddKeyword}><i className="ri-arrow-left-s-line"></i>Back to Dashboard</li>
              </div>
            </div>
            <div className='row project-card-item'>
              <div className='col-md-12 col-xl-10 col-xxl-7 mx-auto'>
                <div className='project-flow-title'>
                  <h4>Add Keywords</h4>
                </div>
                <div className='modal-inner-body'>
                  <AddKeywordsModal
                    setShowAddKeyword={setShowAddKeyword}
                    setStep='keyword_modal'
                    countryList={countryData}
                    competitor_page={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      </Modal>
      <Modal show={showUpdateProject} onHide={handleCloseUpdate} size={'xl'} className='project-flow-modal' fullscreen={true}>
        <>
          <div className="modal-body">
            <AddProjectPage
              setProjectPageShow={setShowUpdateProject}
              ranking_page={true}
              connection_page={true}
              defult_step='keyword_modal'
              ranking_pageData={true}
            />
          </div>
        </>
      </Modal>
      <AddCompetitorModal
        setShowCompetitor={setShowCompetitor}
        showCompetitor={showCompetitor}
        handleCompetitorCount={handleCompetitorCount}
        setSearchValue={setSearchValue}
        competitor_page={true}
      />
    </>
  );
}
