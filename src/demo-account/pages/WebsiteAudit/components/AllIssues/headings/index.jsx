import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import DuplicateH1TableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/headings/components/DuplicateH1';
import MultipleH1TableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/headings/components/MultipleH1Title';
import IdenticalTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/headings/components/IdenticalTitle';
import OverH1CharactersTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/headings/components/OverH1Characters';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import { hTagsDataList } from '../data';
import MissingH1TableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/headings/components/MissingH1';
import ExportHeadingsTableData from '../../../../../../components/export-audit-table/audit-headings';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';

const HeadingsTableList = ({ statusItem, hTagsData, setHTagsData, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const seo_filter = localStorage.getItem("seo_filter");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setHTagsData(hTagsDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hTagsDataList]);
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

  const errorData = [hTagsData?.h1_miss_error_count, hTagsData?.h1_multi_error_count, hTagsData?.h1_dup_error_count];
  const warData = [hTagsData?.h1_char_over_war_count];
  const sugData = [hTagsData?.h1_identical_sug_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);

  const filterList = filterAuditData(hTagsData, statusItem, seo_filter);

  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Headings</th>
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
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportHeadingsTableData
                          csvdata={hTagsData}
                          date={hTagsData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {hTagsData && (<>
                  {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <>
                      <StatusRow
                        numKey={1}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="h1_miss"
                        statusData={hTagsData}
                        label="H1 Tag Missing"
                        bgColor="#EA3A3D"
                        countKey="h1_miss_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<MissingH1TableList data={hTagsData ? hTagsData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The H1 tag is absent from the page."
                            resolution="Add an H1 tag to the page with relevant keywords."
                          />
                        }
                      />
                      <StatusRow
                        numKey={2}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="h1_dup"
                        statusData={hTagsData}
                        label="H1 Tag Duplicate"
                        bgColor="#EA3A3D"
                        countKey="h1_dup_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<DuplicateH1TableList data={hTagsData ? hTagsData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="The same H1 tag is used on multiple pages."
                            resolution="Ensure each page has a unique H1 tag."
                          />
                        }
                      />
                      <StatusRow
                        numKey={3}
                        openCollapse={collapseList}
                        coreWebCollapse={coreWebCollapse}
                        statusKey="h1_multi"
                        statusData={hTagsData}
                        label="Multiple H1 Tag"
                        bgColor="#EA3A3D"
                        countKey="h1_multi_error_count"
                        onToggle={handleCollapse}
                        statusCount={statusItem}
                        toggleComponent={<MultipleH1TableList data={hTagsData ? hTagsData : []} loading={loading} />}
                        tooltip={
                          <CustomTooltip
                            issueDescription="There are multiple H1 tags on a single page."
                            resolution="Ensure there is only one H1 tag per page."
                          />
                        }
                      />
                    </>
                  )}

                  {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                    <StatusRow
                      numKey={4}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="h1_char"
                      statusData={hTagsData}
                      label="H1 Tag Over 70 Characters"
                      bgColor="#F1B306"
                      countKey="h1_char_over_war_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<OverH1CharactersTableList data={hTagsData ? hTagsData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="The H1 tag exceeds 70 characters."
                          resolution="Shorten the H1 tag to be within 70 characters."
                        />
                      }
                    />
                  )}
                  {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && (
                    <StatusRow
                      numKey={5}
                      openCollapse={collapseList}
                      coreWebCollapse={coreWebCollapse}
                      statusKey="h1_identical"
                      statusData={hTagsData}
                      label="Identical Title and H1 tags"
                      bgColor="#7536aa"
                      countKey="h1_identical_sug_count"
                      onToggle={handleCollapse}
                      statusCount={statusItem}
                      toggleComponent={<IdenticalTableList data={hTagsData ? hTagsData : []} loading={loading} />}
                      tooltip={
                        <CustomTooltip
                          issueDescription="The H1 tag is identical to the meta title."
                          resolution="Differentiate the H1 tag from the meta title while keeping both relevant."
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
  return (
    <>
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, sug_count_sum, 0, hTagsData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default HeadingsTableList
