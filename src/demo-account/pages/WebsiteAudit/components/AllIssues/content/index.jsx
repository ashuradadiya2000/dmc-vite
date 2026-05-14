import React, { useEffect, useState } from 'react'
import NoticesIcon from "../../../../../../assets/images/notices.png";
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import GrammarTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/grammar';
import DescConsistencyTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/desc-consistency';
import LowContentTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/low-content';
import ReadabilityTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/readability';
import TitleConsistencyTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/title-consistency';
import DupContentTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/dup-content';
import StatusRow from '../../common-table';
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import { DownloadIcon } from '../../../../../../components/icons/icons';
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import LoremTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/content/components/lorem';
import { contentDataList } from '../data';
import ExportAllWordTableData from '../../../../../../components/export-audit-table/audit-all-wordcount';

const ContentTableList = ({ wordContentData, setWordContentData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setWordContentData(contentDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentDataList]);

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
  const errorData = [wordContentData?.grammar_error_count, wordContentData?.lorem_ipsum_error_count];
  const warData = [wordContentData?.dup_content_war_count];
  const noticeData = [wordContentData?.desc_consistency_notice_count, wordContentData?.low_content_notice_count, wordContentData?.readability_score_notice_count, wordContentData?.title_consistency_notice_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const notice_count_sum = sumValues(noticeData);

  const seo_filter = localStorage.getItem("seo_filter");

  const filterList = filterAuditData(wordContentData, statusItem, seo_filter);
  const dataTable = () => {
    return (
      <div className={`gtable mb-3`}>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Content</th>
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
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 && notice_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllWordTableData
                          csvdata={wordContentData}
                          date={wordContentData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {wordContentData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={1}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="lorem_ipsum"
                          statusData={wordContentData}
                          label="Lorem Ipsum Placeholder"
                          bgColor="#EA3A3D"
                          countKey="lorem_ipsum_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LoremTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription={`Placeholder text like "Lorem Ipsum" is present on the page.`}
                              resolution="Replace placeholder text with actual content."
                            />
                          }
                        />
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="grammar_error"
                          statusData={wordContentData}
                          label="Grammer Issue"
                          bgColor="#EA3A3D"
                          countKey="grammar_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<GrammarTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The content has grammatical errors."
                              resolution="Proofread and correct grammatical errors."
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={3}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="dup_content"
                          statusData={wordContentData}
                          label="Duplicate Content "
                          bgColor="#F1B306"
                          countKey="dup_content_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DupContentTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Identical content is found on multiple pages or across different websites."
                              resolution="Rewrite or remove duplicate content."
                            />
                          }
                        />
                      </>
                    )}

                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="desc_consistency"
                          statusData={wordContentData}
                          label="Description Consistency"
                          bgColor="#6b7982"
                          countKey="desc_consistency_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DescConsistencyTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Inconsistent descriptions across different sections of the site."
                              resolution="Ensure descriptions are consistent and relevant across the site."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="low_content"
                          statusData={wordContentData}
                          label="Low Content Pages"
                          bgColor="#6b7982"
                          countKey="low_content_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LowContentTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Pages with very little content that may not provide value to users."
                              resolution="Add more relevant and valuable content to low content pages."
                            />
                          }
                        />
                        <StatusRow
                          numKey={6}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="readability_score"
                          statusData={wordContentData}
                          label="Readability Score"
                          bgColor="#6b7982"
                          countKey="readability_score_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<ReadabilityTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The content has a low readability score, indicating it may be difficult to understand."
                              resolution="Simplify the language and structure of the content to improve readability."
                            />
                          }
                        />
                        <StatusRow
                          numKey={7}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="title_consistency"
                          statusData={wordContentData}
                          label="Title Consistency"
                          bgColor="#6b7982"
                          countKey="title_consistency_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<TitleConsistencyTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Inconsistent titles across different pages of the site."
                              resolution="Ensure that page titles are consistent and relevant across the site."
                            />
                          }
                        />
                      </>
                    )}
                  </>
                )}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, 0, notice_count_sum, wordContentData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default ContentTableList
