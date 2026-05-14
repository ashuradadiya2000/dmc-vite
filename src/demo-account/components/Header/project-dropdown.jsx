import React from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDownIcons, BacklinkIcons, FacebookIcons, GoogleAdsBigIcons, GoogleAnalyticsIcons, GSCMenuIcons, InstagramIcons, KeywordRankingIcons, LinkedinIcons, MetaAdsBigIcons, PlanningIcons, WebsiteAuditIcons, YouTubeIcons } from '../../../components/icons/icons'
import { getFaviconUrl } from '../../../helper';

export const ProjectSelectInput = ({ isDropdownOpen, selectedProject, searchValue, onSearchChange, onToggleClick }) => {
  return (
    <>
      {isDropdownOpen ? (
        <div className='project-select'>
          <input
            className="form-control search-icon"
            type="search"
            placeholder="Search Project"
            value={searchValue ?? ''}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <span className='project-arrow-down' onClick={onToggleClick}><ArrowDownIcons /></span>
        </div>
      ) : (
        <div className='project-select' onClick={onToggleClick}>
          {selectedProject ? (
            <div className="project-item">
              {selectedProject?.title && <img src={getFaviconUrl(selectedProject?.url)} title={selectedProject?.url} width={16} alt={selectedProject?.url} />}
              <span>{selectedProject?.title}</span>
            </div>
          ) : (
            <input
              className="form-control"
              type="text"
              placeholder="Select Project"
              value={searchValue ?? ''}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          )}
          <span className='project-arrow-down'><ArrowDownIcons /></span>
        </div>
      )}
    </>
  )
}

export const ProjectHoverItems = ({ hoveredItem, handleHoverMenuActive }) => {
  const { userPermissions } = useSelector((state) => state?.user);
  const navigate = useNavigate();
  const project_url = localStorage.getItem('project_url');
  return (
    <>
      <ul className='link-list-menu'>
        <li>
          <span onClick={() => {
            handleHoverMenuActive("summary", hoveredItem);
            navigate(`/demo/project/${btoa(hoveredItem?.id)}/summary`);
          }}>SEO <i className="ri-arrow-right-s-line"></i></span>
          <ul className="inner-sub-menu">
            <li className={project_url === 'false' ? 'disable' : ''}>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${project_url === 'false' ? 'detail' : hoveredItem?.url ? 'summary' : 'connections'}`} onClick={() => handleHoverMenuActive("summary", hoveredItem)}><KeywordRankingIcons />Ranking</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'seo-audit' : 'connections'}`} onClick={() => handleHoverMenuActive("seo-audit", hoveredItem)}><WebsiteAuditIcons />Website Audit</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'backlink' : 'connections'}`} onClick={() => handleHoverMenuActive("backlink", hoveredItem)}><BacklinkIcons />Backlink</Link>
            </li>
          </ul>
        </li>
        <li>
          <span
            onClick={() => {
              handleHoverMenuActive("facebook-insights", hoveredItem);
              navigate(`/demo/project/${btoa(hoveredItem?.id)}/facebook-insights`);
            }}
          >Social <i className="ri-arrow-right-s-line"></i></span>
          <ul className="inner-sub-menu">
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'facebook-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("facebook-insights", hoveredItem)}><FacebookIcons />Facebook</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'ins-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("ins-insights", hoveredItem)}><InstagramIcons />Instagram</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'linkedin-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("linkedin-insights", hoveredItem)}><LinkedinIcons />LinkedIn</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'youtube' : 'connections'}`} onClick={() => handleHoverMenuActive("youtube", hoveredItem)}><YouTubeIcons />Youtube</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'fb-scheduling' : 'connections'}`} onClick={() => handleHoverMenuActive("fb-scheduling", hoveredItem)}><PlanningIcons />Scheduling</Link>
            </li>
          </ul>
        </li>
        <li>
          <span
            onClick={() => {
              handleHoverMenuActive("google-ads", hoveredItem);
              navigate(`/demo/project/${btoa(hoveredItem?.id)}/google-ads`);
            }}
          >Paid Media <i className="ri-arrow-right-s-line"></i></span>
          <ul className="inner-sub-menu">
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-ads' : 'connections'}`} onClick={() => handleHoverMenuActive("google-ads", hoveredItem)}><GoogleAdsBigIcons />Google Ads</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'facebook' : 'connections'}`} onClick={() => handleHoverMenuActive("facebook", hoveredItem)}><MetaAdsBigIcons />Meta Ads</Link>
            </li>
          </ul>
        </li>
        <li>
          <span
            onClick={() => {
              handleHoverMenuActive("google-analytics", hoveredItem);
              navigate(`/demo/project/${btoa(hoveredItem?.id)}/google-analytics`);
            }}
          >Analytics & Traffic <i className="ri-arrow-right-s-line"></i></span>
          <ul className="inner-sub-menu">
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-analytics' : 'connections'}`} onClick={() => handleHoverMenuActive("google-analytics", hoveredItem)}><GoogleAnalyticsIcons />Google Analytics</Link>
            </li>
            <li>
              <Link to={`/demo/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-console' : 'connections'}`} onClick={() => handleHoverMenuActive("google-console", hoveredItem)}><GSCMenuIcons />GSC</Link>
            </li>
          </ul>
        </li>
        <li>
          <span onClick={() => {
            handleHoverMenuActive("connections", hoveredItem);
            navigate(`/demo/project/${btoa(hoveredItem?.id)}/connections`);
          }}>Connections</span>
        </li>
      </ul>
    </>
  )
}
