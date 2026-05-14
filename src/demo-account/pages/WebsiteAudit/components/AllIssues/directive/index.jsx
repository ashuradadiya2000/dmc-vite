import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import NoarchiveTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoArchive';
import NoImageTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoImage';
import NoFollowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoFollow';
import NoopdTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/Noopd';
import NoSnippetTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoSnippet';
import NoTranslateTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoTranslate';
import NoYDIRTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/NoYDIR';
import NoIndexTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/Noindex';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import { directiveDataList } from '../data';
import ExportAllDirectiveTableData from '../../../../../../components/export-audit-table/audit-all-directive';
import MissingTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/MissingTable';
import OutsideTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/directive/components/Outside';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';

const DirectiveTableList = ({ setDirectiveData, directiveData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setDirectiveData(directiveDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [directiveDataList]);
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

  const errorData = [directiveData?.dir_miss_error_count, directiveData?.dir_outside_error_count];
  const sugData = [directiveData?.dir_noarchive_sug_count, directiveData?.dir_nofollow_sug_count, directiveData?.dir_noimage_sug_count, directiveData?.dir_noindex_sug_count, directiveData?.dir_noopd_sug_count, directiveData?.dir_nosnippet_sug_count, directiveData?.dir_notranslate_sug_count, directiveData?.dir_noydir_sug_count];

  const error_count_sum = sumValues(errorData);
  const sug_count_sum = sumValues(sugData);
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
                <th width="32%">Directives</th>
                <th width="210px">Affected URL</th>
                <th width="200px">Discovered</th>
                <th>
                  <div className='error-item-block'>
                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <CountBox color="#AD0E0E" bgColor="#f15249a6" icon={ErrorsIcon} count={error_count_sum || 0} />
                    </>}
                    {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                      <CountBox color="#7536aa" bgColor="#7536aaa6" icon={SuggestionIcon} count={sug_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' &&<div className='download-icons'>
                      <img src={require('../../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && sug_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <div onClick={() => handledownload('directive')}>
                          <ExportAllDirectiveTableData
                            csvdata={directiveData}
                            date={directiveData?.updated_at}
                            page_name='directive'
                          />
                        </div>
                      }
                    </div>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {directiveData &&
                  (<>

                    {statusItem != 'warnings' && statusItem != 'notices' && statusItem !== 'suggestion' && <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_miss"
                        statusData={directiveData}
                        label="Missing"
                        bgColor="#EA3A3D"
                        countKey="dir_miss_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<MissingTableList data={directiveData} loading={loading} />}
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_outside"
                        statusData={directiveData}
                        label="Outside"
                        bgColor="#EA3A3D"
                        countKey="dir_outside_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<OutsideTableList data={directiveData} loading={loading} />}
                      />
                    </>}
                    {statusItem != 'error' && statusItem != 'warnings' && statusItem != 'notices' && <>
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_noarchive"
                        statusData={directiveData}
                        label="NoArchive"
                        bgColor="#7536aa"
                        countKey="dir_noarchive_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoarchiveTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not be archived by search engines."
                            resolution="Use the noarchive directive if intentional; otherwise, remove it."
                          />
                        }
                      />
                      <StatusRow
                        numKey={4}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_noindex"
                        statusData={directiveData}
                        label="NoIndex"
                        bgColor="#7536aa"
                        countKey="dir_noindex_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoIndexTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not be indexed by search engines."
                            resolution="Use the noindex directive if intentional; otherwise, remove it."
                          />
                        }
                      />
                      <StatusRow
                        numKey={5}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_nofollow"
                        statusData={directiveData}
                        label="NoFollow"
                        bgColor="#7536aa"
                        countKey="dir_nofollow_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoFollowTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not follow links."
                            resolution="Use the nofollow directive if intentional; otherwise, remove it."
                          />
                        }
                      />
                      <StatusRow
                        numKey={6}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_nosnippet"
                        statusData={directiveData}
                        label="NoSnippet"
                        bgColor="#7536aa"
                        countKey="dir_nosnippet_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoSnippetTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not display snippets in search results."
                            resolution="Use the nosnippet directive if intentional; otherwise, remove it."
                          />
                        }
                      />
                      <StatusRow
                        numKey={7}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_noarchive"
                        statusData={directiveData}
                        label="NoODP"
                        bgColor="#7536aa"
                        countKey="dir_noarchive_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoopdTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not use Open Directory Project (ODP) data."
                            resolution="Use the noodp directive if intentional; otherwise, remove it."
                          />
                        }
                      />
                      <StatusRow
                        numKey={8}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_noydir"
                        statusData={directiveData}
                        label="NoYDIR"
                        bgColor="#7536aa"
                        countKey="dir_noydir_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoYDIRTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not use Yahoo Directory data."
                            resolution="Use the noydir directive if intentional; otherwise, remove it."
                          />
                        }
                      />

                      <StatusRow
                        numKey={9}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_noimage"
                        statusData={directiveData}
                        label="NoImage"
                        bgColor="#7536aa"
                        countKey="dir_noimage_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoImageTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not index images."
                            resolution="Use the noimageindex directive if intentional; otherwise, remove it."
                          />
                        }
                      />

                      <StatusRow
                        numKey={10}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="dir_notranslate"
                        statusData={directiveData}
                        label="NoTranslate"
                        bgColor="#7536aa"
                        countKey="dir_notranslate_sug_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<NoTranslateTableList data={directiveData} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The page is set to not be translated by search engines."
                            resolution="Use the notranslate directive if intentional; otherwise, remove it."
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

  const filterList = filterAuditData(directiveData, statusItem, seo_filter);
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, 0, sug_count_sum, 0, directiveData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default DirectiveTableList
