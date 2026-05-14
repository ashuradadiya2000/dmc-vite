import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap';
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import NoticesIcon from "../../../../../../assets/images/notices.png";
import CountBox from '../../common-count-box';
import moment from 'moment';
import { crawlabilityDataList } from '../data';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import ExportAllCrawlabilityTableData from '../../../../../../components/export-audit-table/audit-all-crawlability';
import UrlLongTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/crawlability/components/UrlLongTable';
import RobotsTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/crawlability/components/RobotsTable';
import NoIndexTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/crawlability/components/NoIndex';

const CrawlabilityTableList = ({ setCrawlabilityData, crawlabilityData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setCrawlabilityData({
      ...crawlabilityDataList,
      blocked_by_robots_count: crawlabilityDataList?.blocked_by_robots_txt?.length
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crawlabilityDataList]);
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
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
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
                              issueDescription="The robots.txt file is missing from the site."
                              resolution="Create and configure a robots.txt file in the root directory of the site to control search engine crawling."
                            />
                          </span>
                        </td>
                        <td>{crawlabilityData?.is_robots_txt ? <img src={require(`../../../../../../assets/images/${crawlabilityData?.is_robots_txt === false ? 'close-red.png' : 'check-green.png'}`)} width={20} alt="" /> : '-'} </td>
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
                            issueDescription="The URL length exceeds recommended limits, which can impact SEO and user experience."
                            resolution="Shorten URLs to be more concise, readable, and relevant to the content."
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
                            issueDescription="Pages are blocked from being crawled by the robots.txt file, potentially limiting search engine indexing."
                            resolution="Modify the robots.txt file to allow necessary pages to be crawled by search engines."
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
                            issueDescription="Pages are blocked from being indexed by the meta robots tag, which can prevent important pages from appearing in search results."
                            resolution="Modify or remove the meta robots tag to allow necessary pages to be indexed by search engines."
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
