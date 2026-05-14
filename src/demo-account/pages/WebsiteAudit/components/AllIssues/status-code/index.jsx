import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import Status3xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Status3xx';
import Status5xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Status4xx';
import Status4xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Status4xx';
import Canonical4xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Canonical4xx';
import CanonicalMissingTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/CanonicalMissing';
import Canonical5xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Canonical5xx';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import CountBox from '../../common-count-box';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import Status2xxTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/status-code/components/Status2xx';
import { statusCodeDataList } from '../data';
import ExportAllStatusCodeTableData from '../../../../../../components/export-audit-table/audit-all-statuscode';

const StatusCodeTableList = ({ setStatusData, statusData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setStatusData(statusCodeDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusCodeDataList]);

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
                        <img src={require('../../../../../../assets/images/trello.png')} alt="" />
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
                          issueDescription="Successful responses from the server."
                          resolution="No action needed."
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
                          issueDescription="Redirect responses indicating that the client must take additional action to complete the request."
                          resolution="Ensure redirects are properly configured and not causing unnecessary chains or loops."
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
                          issueDescription="Client errors indicating that the request cannot be fulfilled."
                          resolution="Fix or redirect broken links causing 4xx errors."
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
                          issueDescription="Server errors indicating that the server failed to fulfill a valid request."
                          resolution="Address server issues causing 5xx errors."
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
                          issueDescription="The canonical URL points to a page that returns a 4xx error."
                          resolution="Correct the canonical URL to point to a valid page."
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
                          issueDescription="The canonical URL points to a page that returns a 5xx error."
                          resolution="Correct the canonical URL to point to a valid page."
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
                          issueDescription="The canonical tag is missing from the page."
                          resolution="Add a canonical tag to the page."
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
