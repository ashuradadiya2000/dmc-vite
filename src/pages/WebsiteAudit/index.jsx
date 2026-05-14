import React, { useEffect, useRef, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import ExportAllTableData from '../../components/export-audit-table/audit-all-tables';
import AuditCrawlingPopup from './audit-crawling-popup';
import DescriptionTableList from './components/AllIssues/metadescriptions';
import HeadingsTableList from './components/AllIssues/headings';
import ImagesTableList from './components/AllIssues/images';
import ExternalTableList from './components/AllIssues/external-link';
import InternalTableList from './components/AllIssues/lnternal-link';
import CssTableList from './components/AllIssues/css';
import PageSpeedTableList from './components/AllIssues/pagespeed';
import JavaScriptTableList from './components/AllIssues/Javascript';
import StatusCodeTableList from './components/AllIssues/status-code';
import DirectiveTableList from './components/AllIssues/directive';
import UsabilityTableList from './components/AllIssues/usability';
import WebsiteSecurityTableList from './components/AllIssues/website-security';
import CoreWebTableList from './components/AllIssues/core-web-vital';
import CrawlabilityTableList from './components/AllIssues/crawlability';
import ContentTableList from './components/AllIssues/content';
import SitemapTableList from './components/AllIssues/sitemap';
import TableList from './components/AllIssues/metatitle';
import RedirectTableList from './components/AllIssues/redirect';
import StickyBar from './stickybar';
import AuditMainDashboard from './components/MainDashboard';
import PageTopheader from '../../components/connection-card/top-header';
import { AuditIcons } from '../../components/icons/icons';
import moment from 'moment';
import ConnectionCards from '../../components/connection-card/connection-box';
import { useSelector } from 'react-redux';
import SeoExpiredCard from '../../components/expired-card/seo-card';
import { BreadcrumbList, CreateProjectBtn, isArrayValid, ProjectSettingBtn, safeAtob, sumValues } from '../../helper';
import ProjectSettingModal from '../AgencyDashboard/components/project-setting';
import ProjectUserModal from '../../components/project-user-modal';
import { useLocation, useParams } from 'react-router-dom';
import { AuditCaptain, AuditDashboardList } from '../../services/website-audit';
import AISummaryCard from '../../components/summary-ai';

const AuditPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const [openCollapse, setOpenCollapse] = useState('title');
  const { role, userPermissions } = useSelector((state) => state?.user);
  const [loading, setLoading] = useState(false);
  const [openToggle, setOpenToggle] = useState('');
  const seo_audit_available = localStorage.getItem('seo_audit_available');
  const [availableValue, setAvailableValue] = useState(seo_audit_available);
  const seo_filter = localStorage.getItem('seo_filter');
  const [status, setStatus] = useState(seo_filter ?? 'dashboard');
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const [recrawlStatus, setRecrawlStatus] = useState(false);
  const [titleData, setTitleData] = useState(null);
  const [descriptionData, setDescriptionData] = useState(null);
  const [hTagsData, setHTagsData] = useState(null);
  const [imagesData, setImagesData] = useState(null);
  const [intLinksData, setIntLinksData] = useState(null);
  const [extLinksData, setExtLinksData] = useState(null);
  const [lordTimeData, setLordTimeData] = useState(null);
  const [wordContentData, setWordContentData] = useState(null);
  const [cssData, setCSSData] = useState(null);
  const [scriptData, setScriptData] = useState(null);
  const [statusData, setStatusData] = useState(null);
  const [directiveData, setDirectiveData] = useState(null);
  const [usabilityData, setUsabilityData] = useState(null);
  const [securityData, setSecurityData] = useState(null);
  const [coreWebData, setCoreWebData] = useState(null);
  const [crawlabilityData, setCrawlabilityData] = useState(null);
  const [sitemapData, setSitemapData] = useState(null);
  const [redirectData, setRedirectData] = useState(null);
  const [coreWebCollapse, setCoreWebCollapse] = useState(null);
  const [collapseList, setCollapseList] = useState(null);
  const pages_crawled = localStorage.getItem('pages_crawled');
  const [crawledPage, setCrawledPage] = useState(pages_crawled);
  const [statusItem, setStatusItem] = useState('');
  const project_name = atob(localStorage.getItem('project_name'));
  const [crawledDate, setCrawledDate] = useState('');
  const [dateLoading, setDateLoading] = useState(false);
  const website_audit = localStorage.getItem('website_audit');
  const project_title = safeAtob(localStorage.getItem('project_title'));
  const [createProject, setCreateProject] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [aiOpenCollapse, setAiOpenCollapse] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});
  const [aiData, setAiData] = useState(null);
  const [aiError, setAiError] = useState(null);

  useEffect(() => {
    setAiOpenCollapse(null);
    setAiData(null);
    setAiError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const storedValue = localStorage.getItem('seo_audit_available');
    if (storedValue) {
      setAvailableValue(storedValue);
    }
  }, [seo_audit_available, availableValue]);

  const GetDashboardList = async () => {
    try {
      const { data, status } = await AuditDashboardList(atob(id));
      if (status === 200) {
        setCrawledPage(data?.data?.crawledPages?.crawled);
      }
    } catch (error) {
    }
  };

  useEffect(() => {
    if (!pages_crawled && status !== 'dashboard') {
      GetDashboardList();
    }
  }, [id, pages_crawled]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.scrollspy-section');
      // + 100
      let scrollPosition = window.scrollY + 40;
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setOpenCollapse(section?.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShow = () => {
    setShow(true)
  };

  const handleRecrawlShow = (value) => {
    setShow(true);
    if (value) {
      setRecrawlStatus(true);
    }
  };

  const handleCollapse = (id) => {
    setOpenCollapse(openCollapse === id ? '' : id);
    setCoreWebCollapse('');
    setCollapseList('');
    setStatusItem('');
  };

  const handleCoreWebCollapse = (key) => {
    setCoreWebCollapse(coreWebCollapse === key ? '' : key);
    setCollapseList(collapseList === key ? '' : key);
    setStatusItem('');
  };

  const handleSeoFilter = (value) => {
    setStatus(value);
    // setStatusItem('');
    localStorage.setItem('seo_filter', value)
  };

  const csvDataList = { ...securityData, ...titleData, ...descriptionData, ...hTagsData, ...imagesData, ...intLinksData, ...extLinksData, ...lordTimeData, ...wordContentData, ...cssData, ...scriptData, ...statusData, ...directiveData, ...usabilityData, ...coreWebData, ...crawlabilityData, ...sitemapData, ...redirectData };

  const excelDataList = { titleData: titleData, descriptionData: descriptionData, hTagsData: hTagsData, imagesData: imagesData, intLinksData: intLinksData, extLinksData: extLinksData, lordTimeData: lordTimeData, wordContentData: wordContentData, cssData: cssData, scriptData: scriptData, statusData: statusData, directiveData: directiveData, usabilityData: usabilityData, coreWebData: coreWebData, crawlabilityData: crawlabilityData, sitemapData: sitemapData, redirectData: redirectData, securityData: securityData };

  const sectionsRef = useRef({});
  const scrollToSection = (key) => {
    const sectionRef = sectionsRef.current[key];
    if (sectionRef) {
      sectionRef.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const errorData = [titleData?.title_miss_error_count, titleData?.title_dup_error_count, descriptionData?.desc_miss_error_count, descriptionData?.desc_dup_error_count, hTagsData?.h1_multi_error_count, hTagsData?.h1_dup_error_count, hTagsData?.h1_miss_error_count, imagesData?.img_broken_error_count, imagesData?.img_alt_miss_error_count, imagesData?.img_five_xx_error_count, intLinksData?.broken_int_link_error_count, lordTimeData?.load_time_error_count, wordContentData?.grammar_error_count, wordContentData?.lorem_ipsum_error_count, statusData?.status_fore_xx_error_count, statusData?.status_five_xx_error_count, statusData?.canonical_fore_xx_error_count, statusData?.canonical_five_xx_error_count, statusData?.canonical_miss_error_count, directiveData?.dir_miss_error_count, directiveData?.dir_outside_error_count, coreWebData?.cls_error_count, coreWebData?.fid_error_count, coreWebData?.lcp_error_count, coreWebData?.ttfb_error_count, crawlabilityData?.url_long_error_count, redirectData?.redirect_chain_error_count, redirectData?.redirect_loop_error_count, redirectData?.redirect_for_five_xx_error_count, redirectData?.meta_refresh_redirect_error_count];

  const warData = [titleData?.title_over_sixty_char_war_count, titleData?.title_below_thirty_char_war_count, descriptionData?.desc_below_seventy_char_war_count, descriptionData?.desc_over_one_fifty_five_char_war_count, titleData?.title_same_h1_war_count, hTagsData?.h1_char_over_war_count, imagesData?.img_alt_long_char_war_count, imagesData?.img_large_size_war_count, imagesData?.img_title_miss_war_count, extLinksData?.ext_link_miss_text_war_count, cssData?.css_not_cachable_war_count, cssData?.css_not_minified_war_count, cssData?.css_to_big_war_count, scriptData?.script_is_broken_war_count, scriptData?.script_not_cachable_war_count, scriptData?.script_not_minified_war_count, statusData?.status_three_xx_war_count, wordContentData?.dup_content_war_count];

  const sugData = [directiveData?.dir_noarchive_sug_count, directiveData?.dir_nofollow_sug_count, directiveData?.dir_noimage_sug_count, directiveData?.dir_noindex_sug_count, directiveData?.dir_noopd_sug_count, directiveData?.dir_nosnippet_sug_count, directiveData?.dir_notranslate_sug_count, directiveData?.dir_noydir_sug_count, extLinksData?.ext_link_nofollow_sug_count, hTagsData?.h1_identical_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_non_desc_text_sug_count, intLinksData?.int_link_only_one_sug_count, intLinksData?.int_link_outgoing_sug_count, descriptionData?.irrelevant_desc_sug_count, titleData?.irrelevant_title_sug_count, usabilityData?.usability_favicon_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, coreWebData?.ttfb_sug_count, coreWebData?.lcp_sug_count, coreWebData?.fid_sug_count, coreWebData?.cls_sug_count];

  const noticeData = [wordContentData?.desc_consistency_notice_count, wordContentData?.low_content_notice_count, wordContentData?.readability_score_notice_count, wordContentData?.title_consistency_notice_count, crawlabilityData?.noindex_notice_count, crawlabilityData?.blocked_by_robots_txt?.length, sitemapData?.orphan_url_notice_count, intLinksData?.int_link_no_inbound_notice_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);
  const notice_count_sum = sumValues(noticeData);
  const handleErrorsFilter = (value) => {
    if (statusItem === value) {
      setStatusItem(null);
    } else {
      setStatusItem(value);
      if (value === 'error' && error_count_sum === 0 || value === 'warnings' && war_count_sum === 0 || value === 'suggestion' && sug_count_sum === 0 || value === 'notices' && notice_count_sum === 0) {
        setStatus('passed');
        localStorage.setItem('seo_filter', 'passed')
      }
    }
  }

  const handleSubmitCaptain = async (key) => {
    const isCurrentlyOpen = aiOpenCollapse === key;
    if (isCurrentlyOpen) {
      setAiOpenCollapse(null);
      return;
    }
    setLoadingMap(prev => ({ ...prev, [key]: true }));
    setAiOpenCollapse(key);
    try {
      const { data, status } = await AuditCaptain(atob(id));
      if (status === 200) {
        setAiData(data?.data);
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        setAiError(error?.response?.data?.message);
      }
    } finally {
      setTimeout(() => {
        setLoadingMap(prev => ({ ...prev, [key]: false }));
      }, 3000);
    }
  };

  const cardProps = { statusItem, coreWebCollapse, setCollapseList, collapseList, setCoreWebCollapse }

  const sections = [
    { id: "title", component: TableList, props: { titleData, setTitleData, setLoading, loading, setCrawledDate } },
    { id: "description", component: DescriptionTableList, props: { descriptionData, setDescriptionData } },
    { id: "headings", component: HeadingsTableList, props: { hTagsData, setHTagsData } },
    { id: "images", component: ImagesTableList, props: { imagesData, setImagesData } },
    { id: "internal", component: InternalTableList, props: { intLinksData, setIntLinksData } },
    { id: "external", component: ExternalTableList, props: { extLinksData, setExtLinksData } },
    { id: "css", component: CssTableList, props: { cssData, setCSSData } },
    { id: "pagespeed", component: PageSpeedTableList, props: { lordTimeData, setLordTimeData } },
    { id: "content", component: ContentTableList, props: { wordContentData, setWordContentData } },
    { id: "javascript", component: JavaScriptTableList, props: { scriptData, setScriptData } },
    { id: "status_code", component: StatusCodeTableList, props: { statusData, setStatusData } },
    { id: "directives", component: DirectiveTableList, props: { directiveData, setDirectiveData } },
    { id: "usability", component: UsabilityTableList, props: { usabilityData, setUsabilityData } },
    { id: "website_security", component: WebsiteSecurityTableList, props: { securityData, setSecurityData } },
    { id: "coreweb_vital", component: CoreWebTableList, props: { coreWebData, setCoreWebData } },
    { id: "crawlability", component: CrawlabilityTableList, props: { crawlabilityData, setCrawlabilityData } },
    { id: "sitemap", component: SitemapTableList, props: { sitemapData, setSitemapData } },
    { id: "redirect", component: RedirectTableList, props: { redirectData, setRedirectData } }
  ];
  return (
    <>
      {website_audit === 'false' ? <SeoExpiredCard /> :
        <>
          <div className='seo-audit-wrapper'>
            {(seo_audit_available == 0 || seo_audit_available == 4) ?
              <>
                <h5 className='mb-3'>Connections</h5>
                <div className='row'>
                  <div className='col-lg-6 col-xxl-5'>
                    <ConnectionCards
                      imageSrc={require('../../assets/images/connections/website-audit.webp')}
                      title="Website Audit"
                      btnText="Website Audit"
                      role={role}
                      connectAction={handleShow}
                      noPermissions={!userPermissions.includes('website_audit')}
                      recrawlBtn={seo_audit_available == 4 ? <button className='btn btn-green btn-sm' disabled={!userPermissions.includes('website_audit')} onClick={() => handleRecrawlShow("recrawl")} type="button">
                        Recrawl
                      </button> : ''}
                    />
                    {seo_audit_available == 4 ? <div className="alert alert-danger justify-content-center connections-failed" role="alert">something went wrong, please try again</div> : ''}
                  </div>
                </div>
              </>
              : ''}
            {seo_audit_available == 1 ?
              <div className='audit-setting-crawling'>
                <div className='image-block'>
                  <img src={require('../../assets/images/plane-takeoff.webp')} alt="" />
                </div>
                <span>Sit tight! We're auditing your site now. It may take a few hours to crawl your entire website, and once it's complete, we'll notify you via email.</span>
              </div>
              : ''}
            {seo_audit_available == 3 ?
              <div className='audit-setting-crawling'>
                <div className='image-block'>
                  <img src={require('../../assets/images/plane-takeoff.webp')} alt="" />
                </div>
                <span>ReCrawling... </span>
              </div>
              : ''}
            {seo_audit_available == 2 ? <>
              <div className='title-list-block mb-2'>
                <BreadcrumbList
                  className="mb-0"
                  pageName={status === "dashboard" ? 'Audit Dashboard' : status?.replaceAll('_', ' ')}
                  color="#0D3137"
                />
                <CreateProjectBtn handleShow={setShowAdd} className="ms-auto" />
                <ProjectSettingBtn handleShow={setCreateProject} />
              </div>
              <PageTopheader
                urlName={project_title}
                projectName={project_name}
                bgColor="90deg, #0D3137 0%, #A7C98F 65.5%, #F1A334 100%"
                pageName={<h5><strong>Website Audit</strong></h5>}
                iconName={<span style={{ fill: '#ffffff' }}><AuditIcons /></span>}
                disconnectBtn={<>
                  {dateLoading ? <Spinner animation="grow" size="sm" /> : <span className='crawled-date p-2 d-inline-block'>Last Crawled : {crawledDate ? moment(crawledDate).format("DD MMM YYYY") : ''}</span>}
                  <button className='btn btn-primary btn-task recrawl-btn btn-sm' disabled={!userPermissions.includes('website_audit')} onClick={() => handleRecrawlShow("recrawl")} type="button">
                    Recrawl
                  </button>
                </>
                }
              />
              <AISummaryCard
                title="Do you want a quick action list from your latest SEO audit?"
                openCollapse={aiOpenCollapse}
                collapseKey="summary-ai"
                loading={loadingMap["summary-ai"]}
                handleActionBtn={handleSubmitCaptain}
                contentText={aiData}
                errorContent={aiError}
              />
              <div className='sticky-scrollspy-block'>
                <div className='d-block d-lg-none breadcrumb-wrapper'>
                  <div className='link-tab-block'>
                    <ul className='link-tab-list'>
                      <li className={status === "dashboard" ? 'active' : ''} onClick={() => handleSeoFilter("dashboard")}>Dashboard</li>
                      <li className={status === "all_issues" ? 'active' : ''} onClick={() => handleSeoFilter("all_issues")}>Issues</li>
                      <li className={status === "passed" ? 'active' : ''} onClick={() => handleSeoFilter("passed")}>Passed</li>
                    </ul>
                    <div className='btn-block ms-lg-auto'>
                      <h6 className='mb-0 total-page'>Total Page Crawled : <strong>{loading ? <Spinner animation="grow" size="sm" /> : crawledPage ? crawledPage : 0}</strong></h6>
                      <ExportAllTableData
                        exceldata={excelDataList}
                        csvdata={csvDataList}
                      />
                    </div>
                  </div>
                </div>
                {status === 'all_issues' || status === 'passed' ?
                  <div className='sticky-wrapper'>
                    <StickyBar
                      handleCollapse={handleCollapse}
                      handleCoreWebCollapse={handleCoreWebCollapse}
                      setStatus={setStatus}
                      statusItem={statusItem}
                      setStatusItem={setStatusItem}
                      redirectData={redirectData}
                      crawlabilityData={crawlabilityData}
                      openCollapse={openCollapse}
                      coreWebCollapse={coreWebCollapse}
                      titleData={titleData}
                      descriptionData={descriptionData}
                      hTagsData={hTagsData}
                      imagesData={imagesData}
                      intLinksData={intLinksData}
                      extLinksData={extLinksData}
                      lordTimeData={lordTimeData}
                      wordContentData={wordContentData}
                      cssData={cssData}
                      scriptData={scriptData}
                      statusData={statusData}
                      directiveData={directiveData}
                      usabilityData={usabilityData}
                      securityData={securityData}
                      coreWebData={coreWebData}
                      sitemapData={sitemapData}
                      loading={loading}
                      scrollToSection={scrollToSection}
                      handleErrorsFilter={handleErrorsFilter}
                      error_count_sum={error_count_sum}
                      war_count_sum={war_count_sum}
                      sug_count_sum={sug_count_sum}
                      notice_count_sum={notice_count_sum}
                    />
                  </div>
                  : ''}
                <div className='scrollspy-wrapper'>
                  <div className='d-none d-lg-block breadcrumb-wrapper'>
                    <div className='link-tab-block'>
                      <ul className='link-tab-list'>
                        <li className={status === "dashboard" ? 'active' : ''} onClick={() => handleSeoFilter("dashboard")}>Dashboard</li>
                        <li className={status === "all_issues" ? 'active' : ''} onClick={() => handleSeoFilter("all_issues")}>Issues</li>
                        <li className={status === "passed" ? 'active' : ''} onClick={() => handleSeoFilter("passed")}>Passed</li>
                      </ul>
                      <div className='btn-block ms-lg-auto'>
                        <h6 className='mb-0 total-page'>Total Page Crawled : <strong>{loading ? <Spinner animation="grow" size="sm" /> : crawledPage ? crawledPage : 0}</strong></h6>
                        <ExportAllTableData
                          exceldata={excelDataList}
                          csvdata={csvDataList}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`table-block ${!userPermissions.includes('website_audit') ? 'no-permissions' : ''}`} style={{ display: status === 'dashboard' ? 'none' : 'block' }}>
                    {isArrayValid(sections)?.map(({ id, component: Component, props }) => (
                      <div key={id} id={id} ref={(el) => (sectionsRef.current[id] = el)} className="scrollspy-section" >
                        <Component {...props} {...cardProps} />
                      </div>
                    ))}
                  </div>
                  {status === 'dashboard' && <>
                    <AuditMainDashboard
                      setCrawledPage={setCrawledPage}
                      setCrawledDate={setCrawledDate}
                      setDateLoading={setDateLoading}
                      handleSeoFilter={handleSeoFilter}
                      handleCollapse={handleCollapse}
                      handleErrorsFilter={handleErrorsFilter}
                      error_count_sum={error_count_sum}
                      war_count_sum={war_count_sum}
                      sug_count_sum={sug_count_sum}
                      notice_count_sum={notice_count_sum}
                    />
                  </>}
                </div>
              </div>
            </> : ''}
            {openToggle && <div className={`bg-overlay-white ${openToggle && "show"}`} onClick={() => setOpenToggle(null)}></div>}
          </div>
        </>
      }
      <Modal show={show} onHide={handleClose} keyboard={false} backdrop="static" centered>
        <div className="modal-header ghead">
          <h5 className="modal-title"> {recrawlStatus ? 'Recrawl Site Audit' : 'Connect Site Audit'}</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className='modal-body'>
          <AuditCrawlingPopup
            setShow={setShow}
            recrawlStatus={recrawlStatus}
          />
        </div>
      </Modal>
      <ProjectSettingModal
        updateItem={{ id: atob(id) }}
        handleClose={() => setCreateProject(false)}
        show={createProject}
      />
      <ProjectUserModal
        showAdd={showAdd}
        setShowAdd={setShowAdd}
        userModalShow={userModalOpen}
        setUserModalShow={setUserModalOpen}
      />
    </>
  )
}

export default AuditPage