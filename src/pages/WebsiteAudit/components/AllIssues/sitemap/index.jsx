import React, { useEffect, useState } from 'react'
import { AuditSitemapList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import ExportAllDirectiveTableData from '../../../../../components/export-audit-table/audit-all-directive';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, sumValues, LoadingMessage } from '../../../../../helper';
import NoticesIcon from "../../../../../assets/images/notices.png";
import CountBox from '../../common-count-box';
import moment from 'moment';
import OrphanTableList from './components/OrphanUrl';
import CustomTooltip from '../../audit-tooltip';

const SitemapTableList = ({ setSitemapData, sitemapData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetCrawlability = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditSitemapList(atob(id));
      if (status === 200) {
        setSitemapData(data?.data);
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

  const noticeData = [sitemapData?.orphan_url_notice_count];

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
                <th width="32%">Sitemap</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <div className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      <div onClick={() => handledownload('sitemap')}>
                        <ExportAllDirectiveTableData
                          csvdata={sitemapData}
                          date={sitemapData?.updated_at}
                          page_name='sitemap'
                        />
                      </div>
                    </div>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {sitemapData &&
                  (<>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <tr>
                        <td className='number-text' style={{ "--bg-color": "#EA3A3D" }}>1</td>
                        <td>
                          <span className='titles-tooltip'>
                            XML sitemap missing
                            <CustomTooltip
                              issueDescription="An XML sitemap is a file that helps search engines understand the layout of a website and find all its pages. Without an XML sitemap, search engines may struggle to discover and index the pages, leading to lower visibility in search results. This can also make it harder for crawlers to efficiently scan and discover new or updated content on the site."
                              resolution={<>
                                <p>To fix this issue, here are the steps to follow:</p>
                                <ul>
                                  <li><strong>Create an XML Sitemap:</strong> Use tools like Yoast SEO (for WordPress), Screaming Frog, or online sitemap generators to create an XML sitemap. Ensure it includes all important pages, blog posts, images, and other relevant content.</li>
                                  <li><strong>Verify URL Format:</strong> The XML sitemap should follow the correct format, listing each URL accurately.</li>
                                  <li><strong>CSubmit the Sitemap to Search Engines:</strong> After creating the XML sitemap, submit it to major search engines like Google and Bing through their webmaster tools (e.g., Google Search Console or Bing Webmaster Tools). This lets crawlers know about the sitemap and helps them index the content more efficiently.</li>
                                  <li><strong>Add Sitemap to robots.txt:</strong> Reference the sitemap in the robots.txt file so search engines know where to find it.</li>
                                  <li><strong>Ensure Regular Updates:</strong> Make sure the sitemap updates automatically as new content is added. Some plugins, like Yoast, update the sitemap automatically. Otherwise, regenerate it manually when needed.</li>
                                  <li><strong>Test the Sitemap:</strong> After submitting, use the "Sitemap" section in Google Search Console to check for any errors and make sure search engines can access the sitemap.</li>
                                </ul>
                              </>}
                            />
                          </span>
                        </td>
                        <td><img src={require(`../../../../../assets/images/${sitemapData?.is_sitemap === 1 ? 'check-green.png' : 'close-red.png'}`)} width={20} alt="" /></td>
                        <td>{sitemapData?.updated_at ? moment(sitemapData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                        <td></td>
                      </tr>
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="orphan_url"
                        statusData={sitemapData}
                        label="Orphan URLs"
                        bgColor="#6b7982"
                        countKey="orphan_url_notice_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<OrphanTableList data={sitemapData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Orphan URLs are web pages on a website that aren't linked to by any other pages on the same site. This makes it difficult for both users and search engines to find them. These pages might not be indexed by search engines, which can lower the site's SEO performance by reducing visibility and accessibility. Orphan URLs can appear due to broken internal links, changes in content structure, or simple oversights when adding new content."
                            resolution="Identify orphan URLs and ensure proper links are added to them, improving their visibility and SEO."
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
  const filterList = filterAuditData(sitemapData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, 0, 0, 0, notice_count_sum, sitemapData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default SitemapTableList
