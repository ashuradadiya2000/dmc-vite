import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import CustomTooltip from '../../audit-tooltip';
import { AuditstatusCodeList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import Status2xxTableList from './components/Status2xx';
import Status3xxTableList from './components/Status3xx';
import Status5xxTableList from './components/Status4xx';
import Status4xxTableList from './components/Status4xx';
import Canonical4xxTableList from './components/Canonical4xx';
import CanonicalMissingTableList from './components/CanonicalMissing';
import Canonical5xxTableList from './components/Canonical5xx';
import ExportAllStatusCodeTableData from '../../../../../components/export-audit-table/audit-all-statuscode';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';

const StatusCodeTableList = ({ setStatusData, statusData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetWordCount = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditstatusCodeList(atob(id));
      if (status === 200) {
        setStatusData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetWordCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCollapse = (key) => {
    if (collapseList === key || coreWebCollapse === key) {
      setCollapseList(null);
      setCoreWebCollapse(null);
      localStorage.removeItem('table_key');
    } else {
      setCollapseList(key);
      setCoreWebCollapse(key);
      localStorage.setItem('table_key', key);
    }
  }

  const errorData = [statusData?.status_fore_xx_error_count, statusData?.status_five_xx_error_count, statusData?.canonical_fore_xx_error_count, statusData?.canonical_five_xx_error_count, statusData?.canonical_miss_error_count];
  const warData = [statusData?.status_three_xx_war_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Status Code</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>

                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#F29C1F" bgColor="#f0c419a6" icon={WarningsIcon} count={war_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' &&
                      <span className='download-icons'>
                        <img src={require('../../../../../assets/images/trello.png')} alt="" />
                        <ExportAllStatusCodeTableData
                          csvdata={statusData}
                          date={statusData?.updated_at}
                        />
                      </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {statusData && (<>

                  {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                    <StatusRow
                      numKey={1}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="status_two_xx"
                      statusData={statusData}
                      label="2xx"
                      bgColor="#4caf50"
                      countKey="status_two_xx_pass_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Status2xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="The 2xx status code means a request was processed successfully, which is generally a good sign that the server is working properly. However, if unexpected 2xx codes appear, like on pages that should not be available, it could indicate a problem. This might mean pages that should show a 404 or 301 error are mistakenly being marked as valid."
                          resolution="Make sure that pages returning 2xx codes are working as they should. For pages that don’t exist or are invalid, ensure they return the right 404 error or properly redirect to the correct URL."
                        />
                      }
                    />
                  </>}
                  {statusItem != 'error' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                    <StatusRow
                      numKey={2}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="status_three_xx"
                      statusData={statusData}
                      label="3xx"
                      bgColor="#F1B306"
                      countKey="status_three_xx_war_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Status3xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A 3xx redirect means a webpage has been sent to a different URL. While redirects are helpful for guiding users and search engines to updated or relevant pages, too many redirects or poorly set up redirects can slow down a website. This can waste the crawl budget and negatively impact SEO. Too many redirects can also cause delays in loading pages and confuse search engines, which can lead to lower rankings."
                          resolution="Remove unnecessary redirects and make sure any important redirects are set up correctly. Avoid redirect chains (when one redirect leads to another) and use 301 redirects for permanent changes to preserve link equity. Reducing or fixing redirects will help improve page load speed, crawl efficiency, and overall SEO performance."
                        />
                      }
                    />
                  </>}
                  {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                    <StatusRow
                      numKey={3}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="status_fore_xx"
                      statusData={statusData}
                      label="4xx"
                      bgColor="#EA3A3D"
                      countKey="status_fore_xx_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Status4xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A 4xx error means there's a problem on the user's side, indicating that the requested page couldn't be found or accessed. Common 4xx errors include 404 (Page Not Found) and 403 (Forbidden). These errors can negatively affect user experience, as visitors might come across broken links or pages they can’t access. They also diminish SEO because search engines see them as broken or missing content, which can lead to lower rankings and less traffic."
                          resolution="To fix 4xx errors, it's important to regularly check the website using tools like Google Search Console or Screaming Frog. For 404 errors, either restore the missing page or set up a 301 redirect to a related page. For 403 errors, ensure the correct permissions and access settings are set. It's also important to make sure all links and resources on the site are working properly and accessible. Fixing 4xx errors will improve user experience, keep the site running smoothly, and benefit SEO."
                        />
                      }
                    />
                    <StatusRow
                      numKey={4}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="status_five_xx"
                      statusData={statusData}
                      label="5xx"
                      bgColor="#EA3A3D"
                      countKey="status_five_xx_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Status5xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A 5xx error indicates a problem with the server, meaning the server couldn't complete a request. Common 5xx errors include 500 (Internal Server Error), 502 (Bad Gateway), and 503 (Service Unavailable). These errors can stop users from accessing a website and damage SEO by creating a bad user experience and preventing search engines from indexing pages."
                          resolution="To fix 5xx errors, start by checking the server’s status and looking at server logs for details on the error. Make sure the hosting server is running and there are no outages or maintenance periods. For errors like 500 or 502, it’s important to find and fix any coding or configuration problems on the website. If the error is due to too much traffic, it may be necessary to upgrade the hosting plan or optimize the website's performance. Regularly checking the server’s health will help catch and fix issues quickly. Resolving 5xx errors will improve site access, user experience, and SEO performance."
                        />
                      }
                    />

                    <StatusRow
                      numKey={5}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="canonical_fore_xx"
                      statusData={statusData}
                      label="Canonical 4xx"
                      bgColor="#EA3A3D"
                      countKey="canonical_fore_xx_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Canonical4xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A canonical 4xx error happens when a page set as the canonical version (the main page for search engines) shows a 4xx error, such as a 404 or 403. This means that the target page is not accessible. This can confuse search engines, causing them to misunderstand the content and potentially affect the site’s SEO performance. It can also lead to lost traffic because search engines won’t be able to index the right page."
                          resolution="To fix canonical 4xx errors, make sure the canonical URL is correct and that the page it links to is live and accessible. If the canonical page is missing or deleted, it’s important to either restore it or update the canonical tag to link to a working page. Also, check for any issues with permissions or server settings that could be blocking access to the canonical page. Regularly audit the site for canonical errors using tools like Google Search Console or Screaming Frog. Addressing these issues will help improve the site’s SEO and ensure search engines index the correct pages."
                        />
                      }
                    />
                    <StatusRow
                      numKey={6}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="5xx_status_code"
                      statusData={statusData}
                      label="Canonical 5xx"
                      bgColor="#EA3A3D"
                      countKey="canonical_five_xx_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<Canonical5xxTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A canonical 5xx error happens when the page set as the canonical version is showing a 5xx server-side error (like 500, 502, or 503). This means the server is unable to process the request. As a result, search engines can't access the content of the canonical page, which may lead to indexing issues and cause confusion about which page should be given priority."
                          resolution="To fix canonical 5xx errors, it's important to first check the server logs to understand the exact problem. Ensure the server hosting the canonical page is working properly and that there are no outages or maintenance going on. If the canonical page is temporarily down, check if the issue can be fixed by improving server performance or managing higher traffic. If the problem with the page is permanent, either update the canonical tag to point to another valid page or fix the server issue to restore access. Regular audits using tools like Google Search Console or Screaming Frog can help identify such issues and ensure proper indexing. Fixing canonical 5xx errors will help maintain accurate indexing and support SEO performance."
                        />
                      }
                    />
                    <StatusRow
                      numKey={7}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="canonical_miss"
                      statusData={statusData}
                      label="Canonical Missing"
                      bgColor="#EA3A3D"
                      countKey="canonical_miss_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<CanonicalMissingTableList data={statusData} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="A canonical 5xx error happens when the page that is marked as the main version (canonical page) is showing a 5xx server-side error (like 500, 502, or 503). This means the server can’t complete the request. As a result, search engines may not be able to access the content on the canonical page, leading to indexing issues and potentially causing confusion about which page should be prioritized."
                          resolution={`To fix a missing canonical tag, add a <link rel="canonical" href="URL"> tag to the <head> section of the HTML for each page that has duplicate or similar content. Make sure the canonical tag points to the most relevant version of the page. This helps search engines identify which page should be prioritized in search results. Regularly check for missing canonical tags using tools like Google Search Console or Screaming Frog and update them as needed. Properly adding and maintaining canonical tags will assist search engines in better understanding the content, helping avoid duplicate content issues and enhancing SEO.`}
                        />
                      }
                    />
                  </>}
                </>)}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(statusData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, 0, 0, statusData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default StatusCodeTableList
