import React, { useEffect, useRef, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ExportAllTableData from '../../../components/export-audit-table/audit-all-tables';
import AuditCrawlingPopup from './audit-crawling-popup';
import TableList from './components/AllIssues/metatitle';
import StickyBar from './stickybar';
import AuditMainDashboard from './components/MainDashboard';
import PageTopheader from '../../../components/connection-card/top-header';
import { AuditIcons } from '../../../components/icons/icons';
import moment from 'moment';
import SeoExpiredCard from '../../../components/expired-card/seo-card';
import DescriptionTableList from './components/AllIssues/metadescriptions';
import HeadingsTableList from './components/AllIssues/headings';
import ImagesTableList from './components/AllIssues/images';
import InternalTableList from './components/AllIssues/lnternal-link';
import ExternalTableList from './components/AllIssues/external-link';
import CssTableList from './components/AllIssues/css';
import PageSpeedTableList from './components/AllIssues/pagespeed';
import ContentTableList from './components/AllIssues/content';
import JavaScriptTableList from './components/AllIssues/Javascript';
import StatusCodeTableList from './components/AllIssues/status-code';
import RedirectTableList from './components/AllIssues/redirect';
import DirectiveTableList from './components/AllIssues/directive';
import UsabilityTableList from './components/AllIssues/usability';
import WebsiteSecurityTableList from './components/AllIssues/website-security';
import CrawlabilityTableList from './components/AllIssues/crawlability';
import CoreWebTableList from './components/AllIssues/core-web-vital';
import SitemapTableList from './components/AllIssues/sitemap';

const AuditPage = () => {
  const [openCollapse, setOpenCollapse] = useState('title');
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
  const [crawledDate, setCrawledDate] = useState('');
  const [dateLoading, setDateLoading] = useState(false);
  const website_audit = localStorage.getItem('website_audit');
  useEffect(() => {
    const storedValue = localStorage.getItem('seo_audit_available');
    if (storedValue) {
      setAvailableValue(storedValue);
    }
  }, [seo_audit_available, availableValue]);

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

  const csvdataList = { ...securityData, ...titleData, ...descriptionData, ...hTagsData, ...imagesData, ...intLinksData, ...extLinksData, ...lordTimeData, ...wordContentData, ...cssData, ...scriptData, ...statusData, ...directiveData, ...usabilityData, ...coreWebData, ...crawlabilityData, ...sitemapData, ...redirectData };

  const sectionsRef = useRef({});
  const scrollToSection = (key) => {
    const sectionRef = sectionsRef.current[key];
    if (sectionRef) {
      sectionRef.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {website_audit === 'false' ? <SeoExpiredCard /> :
        <>
          <div className='seo-audit-wrapper'>
            <PageTopheader
              urlName="Demo Interiors"
              projectName="https://www.demo.com"
              bgColor="90deg, #0D3137 0%, #A7C98F 65.5%, #F1A334 100%"
              pageName={<h5><strong>Website Audit</strong></h5>}
              iconName={<span style={{ fill: '#ffffff' }}><AuditIcons /></span>}
              disconnectBtn={
                dateLoading ? <Spinner animation="grow" size="sm" /> : <span className='crawled-date'>Last Crawled : {moment(crawledDate).format("DD MMM YYYY")}</span>
              }
            />
            <div className='sticky-scrollspy-block'>
              <div className='d-block d-lg-none breadcrumb-wrapper'>
                <div className='breadcrumb-block'>
                  <ul className="breadcrumb">
                    <li><Link to={window.location.href}>Website Audit</Link></li>
                    <li className='text-capitalize'>{status?.replaceAll('_', ' ')}</li>
                  </ul>
                </div>
                <div className='link-tab-block'>
                  <ul className='link-tab-list'>
                    <li className={status === "dashboard" ? 'active' : ''} onClick={() => handleSeoFilter("dashboard")}>Dashboard</li>
                    <li className={status === "all_issues" ? 'active' : ''} onClick={() => handleSeoFilter("all_issues")}>Issues</li>
                    <li className={status === "passed" ? 'active' : ''} onClick={() => handleSeoFilter("passed")}>Passed</li>
                  </ul>
                  <div className='btn-block ms-lg-auto'>
                    <h6 className='mb-0 total-page'>Total Page Crawled : <strong>{loading ? <Spinner animation="grow" size="sm" /> : 100}</strong></h6>
                    <ExportAllTableData
                      csvdata={csvdataList}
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
                  />
                </div>
                : ''}
              <div className='scrollspy-wrapper'>
                <div className='d-none d-lg-block breadcrumb-wrapper'>
                  <div className='breadcrumb-block'>
                    <ul className="breadcrumb">
                      <li><Link to={window.location.href}>Website Audit</Link></li>
                      <li className='text-capitalize'>{status?.replaceAll('_', ' ')}</li>
                    </ul>
                  </div>
                  <div className='link-tab-block'>
                    <ul className='link-tab-list'>
                      <li className={status === "dashboard" ? 'active' : ''} onClick={() => handleSeoFilter("dashboard")}>Dashboard</li>
                      <li className={status === "all_issues" ? 'active' : ''} onClick={() => handleSeoFilter("all_issues")}>Issues</li>
                      <li className={status === "passed" ? 'active' : ''} onClick={() => handleSeoFilter("passed")}>Passed</li>
                    </ul>
                    <div className='btn-block ms-lg-auto'>
                      <h6 className='mb-0 total-page'>Total Page Crawled : <strong>{loading ? <Spinner animation="grow" size="sm" /> : 100}</strong></h6>
                      <ExportAllTableData
                        csvdata={csvdataList}
                      />
                    </div>
                  </div>
                </div>
                {status === 'all_issues' || status === 'passed' ?
                  <div className='table-block'>
                    <div id="title" ref={(el) => (sectionsRef.current.title = el)} className="scrollspy-section">
                      <TableList titleData={titleData} setTitleData={setTitleData} statusItem={statusItem} setLoading={setLoading} loading={loading} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="description" ref={(el) => (sectionsRef.current.description = el)} className="scrollspy-section">
                      <DescriptionTableList descriptionData={descriptionData} setDescriptionData={setDescriptionData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="headings" ref={(el) => (sectionsRef.current.headings = el)} className="scrollspy-section">
                      <HeadingsTableList hTagsData={hTagsData} setHTagsData={setHTagsData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="images" ref={(el) => (sectionsRef.current.images = el)} className="scrollspy-section">
                      <ImagesTableList imagesData={imagesData} setImagesData={setImagesData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="internal" ref={(el) => (sectionsRef.current.internal = el)} className="scrollspy-section">
                      <InternalTableList intLinksData={intLinksData} setIntLinksData={setIntLinksData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="external" ref={(el) => (sectionsRef.current.external = el)} className="scrollspy-section">
                      <ExternalTableList extLinksData={extLinksData} setExtLinksData={setExtLinksData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="css" ref={(el) => (sectionsRef.current.css = el)} className="scrollspy-section">
                      <CssTableList cssData={cssData} setCSSData={setCSSData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="pagespeed" ref={(el) => (sectionsRef.current.pagespeed = el)} className="scrollspy-section">
                      <PageSpeedTableList lordTimeData={lordTimeData} setLordTimeData={setLordTimeData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="content" ref={(el) => (sectionsRef.current.content = el)} className="scrollspy-section">
                      <ContentTableList wordContentData={wordContentData} setWordContentData={setWordContentData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="javascript" ref={(el) => (sectionsRef.current.javascript = el)} className="scrollspy-section">
                      <JavaScriptTableList scriptData={scriptData} setScriptData={setScriptData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="status_code" ref={(el) => (sectionsRef.current.status_code = el)} className="scrollspy-section">
                      <StatusCodeTableList statusData={statusData} setStatusData={setStatusData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="directives" ref={(el) => (sectionsRef.current.directives = el)} className="scrollspy-section">
                      <DirectiveTableList directiveData={directiveData} setDirectiveData={setDirectiveData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="usability" ref={(el) => (sectionsRef.current.usability = el)} className="scrollspy-section">
                      <UsabilityTableList usabilityData={usabilityData} setUsabilityData={setUsabilityData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="website_security" ref={(el) => (sectionsRef.current.website_security = el)} className="scrollspy-section">
                      <WebsiteSecurityTableList securityData={securityData} setSecurityData={setSecurityData} statusItem={statusItem} />
                    </div>
                    <div id="coreweb_vital" ref={(el) => (sectionsRef.current.coreweb_vital = el)} className="scrollspy-section">
                      <CoreWebTableList coreWebData={coreWebData} setCoreWebData={setCoreWebData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} />
                    </div>
                    <div id="crawlability" ref={(el) => (sectionsRef.current.crawlability = el)} className="scrollspy-section">
                      <CrawlabilityTableList crawlabilityData={crawlabilityData} setCrawlabilityData={setCrawlabilityData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="sitemap" ref={(el) => (sectionsRef.current.sitemap = el)} className="scrollspy-section">
                      <SitemapTableList sitemapData={sitemapData} setSitemapData={setSitemapData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                    <div id="redirect" ref={(el) => (sectionsRef.current.redirect = el)} className="scrollspy-section">
                      <RedirectTableList redirectData={redirectData} setRedirectData={setRedirectData} statusItem={statusItem} setCoreWebCollapse={setCoreWebCollapse} coreWebCollapse={coreWebCollapse} setCollapseList={setCollapseList} collapseList={collapseList} />
                    </div>
                  </div>
                  : ''}
                {status === 'dashboard' && <>
                  <AuditMainDashboard
                    setCrawledPage={setCrawledPage}
                    setCrawledDate={setCrawledDate}
                    setDateLoading={setDateLoading}
                    handleSeoFilter={handleSeoFilter}
                    handleCollapse={handleCollapse}
                  />
                </>}
              </div>
            </div>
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
            websitepage_audit={true}
            recrawlStatus={recrawlStatus}
          />
        </div>
      </Modal>
    </>
  )
}

export default AuditPage