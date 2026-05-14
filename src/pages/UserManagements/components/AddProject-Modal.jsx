import React, { useState } from 'react'
import { getFaviconUrl, isArrayValid } from '../../../helper';
import { Spinner } from 'react-bootstrap';

const AddProjectModal = ({ projects, setSelectedProjects, selectedProjects, projectLoading }) => {
  const [searchValue, setSearchValue] = useState("");

  const toggleSelectProject = (project) => {
    if (selectedProjects.includes(project)) {
      setSelectedProjects(selectedProjects?.filter((el) => el !== project));
    } else {
      setSelectedProjects([...selectedProjects, project]);
    }
  };
  const handleSelectAll = () => {
    if (selectedProjects?.length === projects?.length) {
      setSelectedProjects([]);
    } else {
      setSelectedProjects(projects);
    }
  };
  return (
    <>
      <div className='searchbar-block'>
        <input
          type="search"
          className="form-control"
          placeholder='Search'
          value={searchValue?.trimStart()}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      <div className='projects-list'>
        {projectLoading ? <div className="google-loading"><Spinner animation="border" size='sm' variant="secondary" /></div> : <>
          <div className={`project-list-item selectall-project ${(selectedProjects?.length > 0 && projects?.length > 0) && selectedProjects?.length === projects?.length ? 'active' : ''}`} onClick={() => handleSelectAll(projects)} >
            <div className="project-item">
              <i className="ri-stack-line me-2"></i>All Projects<div className="project-item-count">{projects?.length > 0 ? projects?.length : 0}</div>
              <span className='icon-check'><i className="ri-check-line"></i></span>
            </div>
          </div>
          {isArrayValid(projects?.filter(({ url, title }) => [url, title].some(val => val?.toLowerCase().includes(searchValue?.toLowerCase() || ''))) || [])?.map((item, i) => {
            return (
              <>
                <div className={`project-list-item ${selectedProjects.includes(item) ? 'active' : ''} ${selectedProjects?.length === projects?.length ? 'disabled' : ''}`} key={i} onClick={() => toggleSelectProject(item)} >
                  <div className="project-item">
                    <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
                    <p>{item?.title}<span className="project-subtext">{item?.url ? <>({item?.url})</> : ''}</span></p>
                    <span className='icon-check'><i className="ri-check-line"></i></span>
                  </div>
                </div>
              </>
            );
          })}
        </>}
      </div>
    </>
  )
}

export default AddProjectModal