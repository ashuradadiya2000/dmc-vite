import { useEffect, useState } from 'react';
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import { AuditCrawlabilityList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import NoticesIcon from "../../../../../assets/images/notices.png";
import CountBox from '../../common-count-box';
import moment from 'moment';
import NoIndexTableList from './components/NoIndex';
import RobotsTableList from './components/RobotsTable';
import UrlLongTableList from './components/UrlLongTable';
import ExportAllCrawlabilityTableData from '../../../../../components/export-audit-table/audit-all-crawlability';
import CustomTooltip from '../../audit-tooltip';

const CrawlabilityTableList = ({ setCrawlabilityData, crawlabilityData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetCrawlability = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditCrawlabilityList(atob(id));
      if (status === 200) {
        setCrawlabilityData({
          ...data?.data,
          blocked_by_robots_count: data?.data?.blocked_by_robots_txt?.length
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetCrawlability();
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

  const errorData = [crawlabilityData?.url_long_error_count];
  const noticeData = [crawlabilityData?.noindex_notice_count, crawlabilityData?.blocked_by_robots_count];

  const error_count_sum = sumValues(errorData);
  const notice_count_sum = sumValues(noticeData);
  const handledownload = (key) => {
    localStorage.setItem('table_key_name', key);
  }
  const seo_filter = localStorage.getItem("seo_filter");

  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Crawlability</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <div className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      <div onClick={() => handledownload('crawlability')}>
                        <ExportAllCrawlabilityTableData
                          csvdata={crawlabilityData}
                          date={crawlabilityData?.updated_at}
                          page_name='crawlability'
                        />
                      </div>
                    </div>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {crawlabilityData &&
                  (<>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <tr>
                        <td className='number-text' style={{ "--bg-color": "#EA3A3D" }}>1</td>
                        <td>
                          <span className='titles-tooltip'>
                            Robots.txt file not found
                            <CustomTooltip
                              issueDescription={<>The <strong>robots.txt</strong> file is an important part of a website’s SEO setup. It gives instructions to search engine crawlers on which pages they should index and which ones they should avoid. If this file is missing, search engines might crawl and index pages that shouldn't be, which could lead to duplicate content issues or cause unnecessary strain on the server. It might also cause search engines to misunderstand the website’s structure, which can negatively impact its search rankings.</>}
                              resolution={<>To fix this, a <strong>robots.txt</strong> file should be created and placed in the website's root directory (e.g., www.example.com/robots.txt). This file will contain rules for search engine crawlers, telling them which pages or sections they are allowed to access or should avoid.</>}
                            />
                          </span>
                        </td>
                        <td>{crawlabilityData?.is_robots_txt ? <img src={require(`../../../../../assets/images/${crawlabilityData?.is_robots_txt === false ? 'close-red.png' : 'check-green.png'}`)} width={20} alt="" /> : '-'} </td>
                        <td>{crawlabilityData?.updated_at ? moment(crawlabilityData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                        <td></td>
                      </tr>
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="url_long"
                        statusData={crawlabilityData}
                        label="URL too long"
                        bgColor="#EA3A3D"
                        countKey="url_long_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<UrlLongTableList data={crawlabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="URLs that are too long can cause a range of problems for both users and search engines. They are harder to share, may get cut off in search engine results, and can lead to broken links when copied. Search engines generally prefer shorter, more descriptive URLs because they are easier to read and understand, which can help improve rankings. Long URLs with unnecessary details or extra keywords can also create a poor experience for users and negatively affect SEO."
                            resolution={<>
                              <p>To improve long URLs, consider the following best practices:</p>
                              <ul>
                                <li><strong>Simplify the URL Structure:</strong> Remove any unnecessary parameters, session IDs, or extra subdirectories that don't add value to the page's content.
                                </li>
                                <li><strong>Use Descriptive Keywords:</strong> Make sure the URL reflects the page content using brief and relevant keywords.
                                </li>
                                <li><strong>Avoid Over-optimization:</strong> Don’t overload the URL with too many keywords. Focus on making it easy to read and clear.
                                </li>
                                <li><strong>Use Hyphens to Separate Words:</strong> For better readability, use hyphens to separate words in the URL.
                                </li>
                              </ul>
                            </>}
                          />
                        }
                      />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="blocked_by"
                        statusData={crawlabilityData}
                        label="Blocked By Robots.txt"
                        bgColor="#6b7982"
                        countKey='blocked_by_robots_count'
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<RobotsTableList data={crawlabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription={`A "Blocked by robots.txt" error happens when search engine crawlers are told to avoid certain pages or parts of a website. While this is helpful to stop irrelevant content from being indexed, it can also accidentally block important pages, preventing them from appearing in search results. If a page that should be indexed gets blocked by the robots.txt file, it won't show up in search engines, leading to lost traffic and missed SEO`}
                            resolution={<>
                              <p>To fix this issue, follow these steps:</p>
                              <ul>
                                <li><strong>Check the robots.txt File:</strong> Open the robots.txt file to see which pages are being blocked.
                                </li>
                                <li><strong>Edit the Robots.txt File:</strong> If important pages are being blocked, update the file to allow search engine crawlers to access them.

                                </li>
                                <li><strong>Test in Google Search Console:</strong> Use Google Search Console’s "robots.txt Tester" tool to check if the robots.txt file is blocking any pages that need to be indexed. It’s also possible to simulate the crawling of specific URLs to confirm that they are not blocked.
                                </li>
                                <li><strong>Re-crawl the Affected Pages:</strong> After making the necessary changes, request a re-crawl of the affected pages through Google Search Console or other search engine webmaster tools to ensure they are indexed properly.
                                </li>
                              </ul>
                            </>}
                          />
                        }
                      />
                      <StatusRow
                        numKey={4}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="noindex_notice"
                        statusData={crawlabilityData}
                        label="Blocked by Meta robots"
                        bgColor="#6b7982"
                        countKey="noindex_notice_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoIndexTableList data={crawlabilityData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Meta robots tags are HTML elements that control how search engines interact with specific pages. If a page is blocked by a meta robots tag (such as noindex, nofollow, or noarchive), search engines won’t be able to index the page or follow the links on it. This can cause important pages to be left out of search results, reducing the site's visibility and organic traffic."
                            resolution={<>
                              <ul>
                                <li><strong>Inspect the Meta Robots Tag:</strong> Check the page’s source code to see if there is a <strong><meta name="robots" content="noindex, nofollow" /></strong> or similar tag.
                                </li>
                                <li><strong>Remove or Update the Tag:</strong> If the page needs to appear in search results, the noindex, nofollow directive should be removed or changed.

                                </li>
                                <li><strong>Check for Other Meta Tags:</strong> Sometimes, tags like noarchive or nosnippet can stop search engines from displaying or indexing the page properly. These should be reviewed and adjusted if needed.
                                </li>
                                <li><strong>Test Changes:</strong> After making adjustments, use tools like Google Search Console’s "URL Inspection Tool" to make sure the page is no longer blocked.
                                </li>
                                <li><strong>Re-crawl the Page:</strong> Once the meta robots tag has been updated, request a re-crawl of the page in Google Search Console or other search engine webmaster tools to ensure the changes are applied.
                                </li>
                              </ul>
                            </>}
                          />
                        }
                      />
                    </>}
                  </>)
                }
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  const filterList = filterAuditData(crawlabilityData, statusItem, seo_filter);
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, 0, notice_count_sum, crawlabilityData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default CrawlabilityTableList
