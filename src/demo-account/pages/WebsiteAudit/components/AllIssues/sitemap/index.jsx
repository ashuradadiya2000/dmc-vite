import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import NoticesIcon from "../../../../../../assets/images/notices.png";
import CountBox from '../../common-count-box';
import moment from 'moment';
import ExportAllDirectiveTableData from '../../../../../../components/export-audit-table/audit-all-directive';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import OrphanTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/sitemap/components/OrphanUrl';
import { sitemapDataList } from '../data';

const SitemapTableList = ({ setSitemapData, sitemapData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setSitemapData(sitemapDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sitemapDataList]);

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
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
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
                              issueDescription="The XML sitemap, which helps search engines understand the structure of the site, is not present."
                              resolution="Create an XML sitemap and submit it to search engines like Google and Bing to improve crawlability and indexing."
                            />
                          </span>
                        </td>
                        <td><img src={require(`../../../../../../assets/images/${sitemapData?.is_sitemap === 1 ? 'check-green.png' : 'close-red.png'}`)} width={20} alt="" /></td>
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
                            issueDescription="URLs that are not linked to from any other pages on the site, making them difficult for users and search engines to find."
                            resolution="Ensure all important URLs are linked from other relevant pages within the site to improve navigation and indexing."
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
