import React, { useEffect } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import IrrelevantTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/IrrelevantTitle';
import SameH1TableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/SameH1Title';
import MissingTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/MissingTitle';
import OverTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/OverTitle';
import BelowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/BelowTitle';
import PassedTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/PassedTitle';
import DuplicateTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metatitle/components/DuplicateTitle';
import ExportTitlesTableData from '../../../../../../components/export-audit-table/audit-titles';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import { titleDataList } from '../data';

const TableList = ({ statusItem, titleData, setTitleData, setLoading, loading, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const seo_filter = localStorage.getItem("seo_filter");

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setTitleData(titleDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titleDataList]);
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

  const errorData = [titleData?.title_miss_error_count, titleData?.title_dup_error_count];
  const warData = [titleData?.title_over_sixty_char_war_count, titleData?.title_below_thirty_char_war_count, titleData?.title_same_h1_war_count];
  const sugData = [titleData?.irrelevant_title_sug_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);

  const filterList = filterAuditData(titleData, statusItem, seo_filter);
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Meta Title</th>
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
                        <ExportTitlesTableData
                          csvdata={titleData}
                          date={titleData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {titleData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={1}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="missing_title"
                          statusData={titleData}
                          label="Missing Meta Title"
                          bgColor="#EA3A3D"
                          countKey="title_miss_error_count"
                          statusCount={statusItem}
                          onToggle={handleCollapse}
                          toggleComponent={<MissingTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title tag is absent from the page."
                              resolution="Add a unique and relevant meta title to the page."
                            />
                          }
                        />
                        <StatusRow
                          numKey={2}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="duplicate_title"
                          statusData={titleData}
                          label="Duplicate Meta Title"
                          bgColor="#EA3A3D"
                          statusCount={statusItem}
                          countKey="title_dup_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DuplicateTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The same meta title is used on multiple pages."
                              resolution="Ensure each page has a unique meta title."
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={3}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="over_title"
                          statusData={titleData}
                          label="Over 60 character"
                          bgColor="#F1B306"
                          statusCount={statusItem}
                          countKey="title_over_sixty_char_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<OverTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title exceeds 60 characters."
                              resolution="Shorten the meta title to be within 60 characters."
                            />
                          }
                        />
                        <StatusRow
                          numKey={4}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="below_title"
                          statusData={titleData}
                          label="Below 30 character"
                          bgColor="#F1B306"
                          statusCount={statusItem}
                          countKey="title_below_thirty_char_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<BelowTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title is less than 30 characters."
                              resolution="Lengthen the meta title to at least 30 characters for better SEO."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="same_h1"
                          statusData={titleData}
                          label="Meta Title Same As H1"
                          bgColor="#F1B306"
                          statusCount={statusItem}
                          countKey="title_same_h1_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<SameH1TableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title is identical to the H1 tag."
                              resolution="Differentiate the meta title from the H1 tag while keeping both relevant."
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && (
                      <>
                        <StatusRow
                          numKey={6}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="irrelevant_title"
                          statusData={titleData}
                          label="Irrelevant Title"
                          bgColor="#7536aa"
                          statusCount={statusItem}
                          countKey="irrelevant_title_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<IrrelevantTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title does not accurately reflect the page content."
                              resolution="Revise the meta title to be relevant to the page content."
                            />
                          }
                        />
                      </>)}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={7}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="passed_title"
                          statusData={titleData}
                          label="Passed"
                          bgColor="#5ec86a"
                          statusCount={statusItem}
                          countKey="title_pass_count"
                          onToggle={handleCollapse}
                          toggleComponent={<PassedTableList data={titleData ? titleData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta title meets all SEO criteria."
                              resolution="No action needed."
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
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, sug_count_sum, 0, titleData) && <>
        {seo_filter === 'all_issues' && dataTable()}
        {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
      </>
      }
    </>
  );
}

export default TableList
