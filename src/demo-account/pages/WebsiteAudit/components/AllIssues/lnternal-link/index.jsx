import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import NoticesIcon from "../../../../../../assets/images/notices.png";
import NofollowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/NofollowLink';
import OnlyOneTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/OnlyOneLink';
import NonDescriptiveTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/NonDescriptive';
import NoTextTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/NoText';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import InboundTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/InboundTable';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import BrokenLinkTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/lnternal-link/components/BrokenLinks';
import { intDataList } from '../data';
import ExportAllInternalTableData from '../../../../../../components/export-audit-table/audit-all-internal';

const InternalTableList = ({ intLinksData, setIntLinksData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setIntLinksData(intDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intDataList]);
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

  const errorData = [intLinksData?.broken_int_link_error_count];
  const sugData = [intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_non_desc_text_sug_count, intLinksData?.int_link_only_one_sug_count, intLinksData?.int_link_outgoing_sug_count];
  const noticeData = [intLinksData?.int_link_no_inbound_notice_count];

  const error_count_sum = sumValues(errorData);
  const sug_count_sum = sumValues(sugData);
  const notice_count_sum = sumValues(noticeData);

  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Internal Links</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllInternalTableData
                          csvdata={intLinksData}
                          date={intLinksData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {intLinksData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="broken_int"
                        statusCount={statusItem}
                        statusData={intLinksData}
                        label="Broken internal links"
                        bgColor="#EA3A3D"
                        countKey="broken_int_link_error_count"
                        onToggle={handleCollapse}
                        toggleComponent={<BrokenLinkTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="Internal links that lead to non-existent pages."
                            resolution="Fix or remove broken internal links."
                          />
                        }
                      />
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'error' && (
                      <>
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_only"
                          statusData={intLinksData}
                          label="Pages with only one internal link"
                          bgColor="#7536aa"
                          countKey="int_link_only_one_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<OnlyOneTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Pages that contain only one internal link, potentially missing opportunities for linking."
                              resolution="Add more relevant internal links to the page."
                            />
                          }
                        />
                        <StatusRow
                          numKey={3}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_no"
                          statusData={intLinksData}
                          label="Links with no anchor text"
                          bgColor="#7536aa"
                          countKey="int_link_no_text_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NoTextTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Internal links that do not have anchor text."
                              resolution="Ensure all internal links have descriptive anchor text."
                            />
                          }
                        />
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_non"
                          statusData={intLinksData}
                          label="Links with non-descriptive anchor text"
                          bgColor="#7536aa"
                          countKey="int_link_non_desc_text_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NonDescriptiveTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Internal links with anchor text that is not descriptive of the target page."
                              resolution="Update anchor text to be descriptive and relevant."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_outgoing"
                          statusData={intLinksData}
                          label="Nofollow attributes in outgoing internal links"
                          bgColor="#7536aa"
                          countKey="int_link_outgoing_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<NofollowTableList data={intLinksData ? intLinksData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Internal links that incorrectly use the nofollow attribute."
                              resolution="Remove the nofollow attribute from internal links."
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={6}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="int_link_no_inbound"
                          statusData={intLinksData}
                          label="No inbound links"
                          bgColor="#6b7982"
                          countKey="int_link_no_inbound_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<InboundTableList data={intLinksData ? intLinksData : []} loading={loading} />}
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
  const filterList = filterAuditData(intLinksData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, sug_count_sum, notice_count_sum, intLinksData) && <>
        {seo_filter === 'all_issues' && dataTable()}
        {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
      </>
      }
    </>
  )
}

export default InternalTableList
