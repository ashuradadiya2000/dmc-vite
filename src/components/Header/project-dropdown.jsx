import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ApiIcons, ArrowDownIcons, BacklinkIcons, FacebookIcons, GoogleAdsBigIcons, GoogleAnalyticsIcons, GSCMenuIcons, InquiryBigIcons, InstagramIcons, KeywordRankingIcons, LinkedinIcons, MetaAdsBigIcons, OnpagesIcons, PlanningIcons, WebsiteAuditIcons, YouTubeIcons } from '../icons/icons'
import usePermission from '../../helper/usePermission';
import { getFaviconUrl } from '../../helper';
import { useEffect, useRef } from 'react';

export const ProjectSelectInput = ({ isDropdownOpen, selectedProject, searchValue, onSearchChange, onToggleClick }) => {
  const inputRef = useRef(null);
  useEffect(() => {
    if (isDropdownOpen && inputRef.current) {
      // focus input when dropdown opens
      inputRef.current.focus();

      // move cursor to end
      const length = inputRef.current.value.length;
      inputRef.current.setSelectionRange(length, length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDropdownOpen]);
  return (
    <>
      {isDropdownOpen ? (
        <div className='project-select'>
          <input
            ref={inputRef}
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
            !searchValue ?
              <div className="project-placeholder form-control">
                <img src={require(`../../assets/images/sidebar/default-project.png`)} alt="" />
                <span>Select Project</span>
              </div>
              :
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
  const { hasPermissions } = usePermission(userPermissions);
  return (
    <>
      <ul className='link-list-menu'>
        {hasPermissions(['keyword_ranking', 'view_keyword_ranking', 'website_audit', 'backlinks', 'view_website_audit', 'view_backlinks']) ? <li>
          <span onClick={() => {
            if (hasPermissions(['keyword_ranking', 'view_keyword_ranking'])) {
              handleHoverMenuActive("summary", hoveredItem);
            } else if (hasPermissions(['website_audit', 'view_website_audit'])) {
              handleHoverMenuActive("seo-audit", hoveredItem);
            } else if (hasPermissions(['backlinks', 'view_backlinks'])) {
              handleHoverMenuActive("backlink", hoveredItem);
            }
            if (hoveredItem?.url) {
              if (hasPermissions(['keyword_ranking', 'view_keyword_ranking'])) {
                navigate(`/project/${btoa(hoveredItem?.id)}/summary`);
              } else if (hasPermissions(['website_audit', 'view_website_audit'])) {
                navigate(`/project/${btoa(hoveredItem?.id)}/seo-audit`);
              } else if (hasPermissions(['backlinks', 'view_backlinks'])) {
                navigate(`/project/${btoa(hoveredItem?.id)}/backlink`);
              }
            } else {
              navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
            }
          }}>SEO <i className="ri-arrow-right-s-line"></i></span>
          <ul className="inner-sub-menu">
            {hasPermissions(['keyword_ranking', 'view_keyword_ranking']) && (
              <li className={project_url === 'false' ? 'disable' : ''}>
                <Link to={`/project/${btoa(hoveredItem?.id)}/${project_url === 'false' ? 'detail' : hoveredItem?.url ? 'summary' : 'connections'}`} onClick={() => handleHoverMenuActive("summary", hoveredItem)}><KeywordRankingIcons />Ranking</Link>
              </li>
            )}
            {hasPermissions(['website_audit', 'view_website_audit']) && (<>
              <li>
                <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'seo-audit' : 'connections'}`} onClick={() => handleHoverMenuActive("seo-audit", hoveredItem)}><WebsiteAuditIcons />Website Audit</Link>
              </li>
              <li>
                <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'on-page-seo' : 'connections'}`} onClick={() => handleHoverMenuActive("on-page-seo", hoveredItem)}><OnpagesIcons />Onpage</Link>
              </li>
            </>)}
            {hasPermissions(['backlinks', 'view_backlinks']) && (<li>
              <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'backlink' : 'connections'}`} onClick={() => handleHoverMenuActive("backlink", hoveredItem)}><BacklinkIcons />Backlink</Link>
            </li>)}
          </ul>
        </li>
          : ''}
        {hasPermissions(['facebook', 'instagram', 'linkedin', 'youtube', 'planner', 'view_planner']) ?
          <li>
            <span
              onClick={() => {
                if (hasPermissions(['facebook'])) {
                  handleHoverMenuActive("facebook-insights", hoveredItem);
                } else if (hasPermissions(['instagram'])) {
                  handleHoverMenuActive("ins-insights", hoveredItem);
                } else if (hasPermissions(['linkedin'])) {
                  handleHoverMenuActive("linkedin-insights", hoveredItem);
                } else if (hasPermissions(['youtube'])) {
                  handleHoverMenuActive("youtube", hoveredItem);
                } else if (hasPermissions(['planner', 'view_planner'])) {
                  handleHoverMenuActive("fb-scheduling", hoveredItem);
                }
                if (hoveredItem?.url) {
                  if (hasPermissions(['facebook'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/facebook-insights`);
                  } else if (hasPermissions(['instagram'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/ins-insights`);
                  } else if (hasPermissions(['linkedin'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/linkedin-insights`);
                  } else if (hasPermissions(['youtube'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/youtube`);
                  } else if (hasPermissions(['planner', 'view_planner'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/fb-scheduling`);
                  }
                } else {
                  navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
                }
              }}
            >Social <i className="ri-arrow-right-s-line"></i></span>
            <ul className="inner-sub-menu">
              {hasPermissions(['facebook']) && (
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'facebook-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("facebook-insights", hoveredItem)}><FacebookIcons />Facebook</Link>
                </li>
              )}
              {hasPermissions(['instagram']) && (
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'ins-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("ins-insights", hoveredItem)}><InstagramIcons />Instagram</Link>
                </li>
              )}
              {hasPermissions(['linkedin']) && (
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'linkedin-insights' : 'connections'}`} onClick={() => handleHoverMenuActive("linkedin-insights", hoveredItem)}><LinkedinIcons />LinkedIn</Link>
                </li>
              )}
              {hasPermissions(['youtube']) && (
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'youtube' : 'connections'}`} onClick={() => handleHoverMenuActive("youtube", hoveredItem)}><YouTubeIcons />Youtube</Link>
                </li>
              )}
              {hasPermissions(['planner', 'view_planner']) && (
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'fb-scheduling' : 'connections'}`} onClick={() => handleHoverMenuActive("fb-scheduling", hoveredItem)}><PlanningIcons />Scheduling</Link>
                </li>
              )}
            </ul>
          </li> : ''}
        {hasPermissions(['google_ads', 'facebook_ads']) ?
          <li>
            <span
              onClick={() => {
                if (hasPermissions(['google_ads'])) {
                  handleHoverMenuActive("google-ads", hoveredItem);
                } else if (hasPermissions(['facebook_ads'])) {
                  handleHoverMenuActive("facebook", hoveredItem);
                }
                if (hoveredItem?.url) {
                  if (hasPermissions(['google_ads'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/google-ads`);
                  } else if (hasPermissions(['facebook_ads'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/facebook`);
                  }
                } else {
                  navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
                }
              }}
            >Paid Media <i className="ri-arrow-right-s-line"></i></span>
            <ul className="inner-sub-menu">
              {hasPermissions(['google_ads']) &&
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-ads' : 'connections'}`} onClick={() => handleHoverMenuActive("google-ads", hoveredItem)}><GoogleAdsBigIcons />Google Ads</Link>
                </li>
              }
              {hasPermissions(['facebook_ads']) &&
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'facebook' : 'connections'}`} onClick={() => handleHoverMenuActive("facebook", hoveredItem)}><MetaAdsBigIcons />Meta Ads</Link>
                </li>
              }
            </ul>
          </li>
          : ''}
        {hasPermissions(['google_analytics', 'gsc']) ?
          <li>
            <span
              onClick={() => {
                if (hasPermissions(['google_analytics'])) {
                  handleHoverMenuActive("google-analytics", hoveredItem);
                } else if (hasPermissions(['gsc'])) {
                  handleHoverMenuActive("google-console", hoveredItem);
                }
                if (hoveredItem?.url) {
                  if (hasPermissions(['google_analytics'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/google-analytics`);
                  } else if (hasPermissions(['gsc'])) {
                    navigate(`/project/${btoa(hoveredItem?.id)}/google-console`);
                  }
                } else {
                  navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
                }
              }}
            >Analytics & Traffic <i className="ri-arrow-right-s-line"></i></span>
            <ul className="inner-sub-menu">
              {hasPermissions(['google_analytics']) &&
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-analytics' : 'connections'}`} onClick={() => handleHoverMenuActive("google-analytics", hoveredItem)}><GoogleAnalyticsIcons />Google Analytics</Link>
                </li>
              }
              {hasPermissions(['gsc']) &&
                <li>
                  <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'google-console' : 'connections'}`} onClick={() => handleHoverMenuActive("google-console", hoveredItem)}><GSCMenuIcons />GSC</Link>
                </li>
              }
            </ul>
          </li> : ''}
        {hasPermissions(['inquiry', 'view_inquiry']) ?
          <li>
            <span
              onClick={() => {
                handleHoverMenuActive("inquiry", hoveredItem);
                if (hoveredItem?.url) {
                  navigate(`/project/${btoa(hoveredItem?.id)}/inquiry`);
                } else {
                  navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
                }
              }}
            >CRM <i className="ri-arrow-right-s-line"></i></span>
            <ul className="inner-sub-menu">
              <li>
                <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'inquiry' : 'connections'}`} onClick={() => handleHoverMenuActive("inquiry", hoveredItem)}><InquiryBigIcons />Inquiry</Link>
              </li>
              <li>
                <Link to={`/project/${btoa(hoveredItem?.id)}/${hoveredItem?.url ? 'api-documentation' : 'connections'}`} onClick={() => handleHoverMenuActive("api-documentation", hoveredItem)}><ApiIcons />API</Link>
              </li>
            </ul>
          </li> : ''}
        {userPermissions?.includes('notes') ?
          <li>
            <span onClick={() => {
              handleHoverMenuActive("notes", hoveredItem);
              navigate(`/project/${btoa(hoveredItem?.id)}/notes`);
            }}>Notes</span>
          </li> : ''}
        {userPermissions?.includes('add_project') ?
          <li>
            <span onClick={() => {
              handleHoverMenuActive("connections", hoveredItem);
              navigate(`/project/${btoa(hoveredItem?.id)}/connections`);
            }}>Connections</span>
          </li> : ''}
      </ul>
    </>
  )
}
