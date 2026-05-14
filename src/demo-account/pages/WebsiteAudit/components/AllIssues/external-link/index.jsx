import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import NofollowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/external-link/components/NofollowLink';
import MissingLinkTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/external-link/components/MissingLink';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData,  LoadingMessage,  sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import BrokenLinkTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/external-link/components/BrokenLinks';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import ExportAllExternalTableData from '../../../../../../components/export-audit-table/audit-all-external';
import { extDataList } from '../data';

const ExternalTableList = ({ extLinksData, setExtLinksData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setExtLinksData(extDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extDataList]);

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

  const errorData = [extLinksData?.broken_ext_link_error_count];
  const warData = [extLinksData?.ext_link_miss_text_war_count];
  const sugData = [extLinksData?.ext_link_nofollow_sug_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);

  const seo_filter = localStorage.getItem("seo_filter");

  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">External Links</th>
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
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 && sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllExternalTableData
                          csvdata={extLinksData}
                          date={extLinksData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {extLinksData && (<>
                  {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <StatusRow
                      numKey={1}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="broken_ext"
                      statusData={extLinksData}
                      label="Broken external links"
                      bgColor="#EA3A3D"
                      countKey="broken_ext_link_error_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<BrokenLinkTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="External links that lead to non-existent pages."
                          resolution="Fix or remove broken external links."
                        />
                      }
                    />
                  )}

                  {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <StatusRow
                      numKey={2}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="ext_link"
                      statusData={extLinksData}
                      label="External links missing anchor"
                      bgColor="#F1B306"
                      countKey="ext_link_miss_text_war_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<MissingLinkTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="External links that do not have anchor text."
                          resolution="Ensure all external links have descriptive anchor text."
                        />
                      }
                    />
                  )}

                  {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && (
                    <StatusRow
                      numKey={3}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="ext_link_nofollow"
                      statusData={extLinksData}
                      label="Nofollow external link"
                      bgColor="#7536aa"
                      countKey="ext_link_nofollow_sug_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<NofollowTableList data={extLinksData ? extLinksData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="External links incorrectly marked as nofollow."
                          resolution="Use the nofollow attribute appropriately for external links."
                        />
                      }
                    />
                  )}
                </>)}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  const filterList = filterAuditData(extLinksData, statusItem, seo_filter);

  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, sug_count_sum, 0, extLinksData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default ExternalTableList
