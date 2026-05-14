import React, { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../../assets/images/warnings.png";
import CustomTooltip from '../../../../../../pages/WebsiteAudit/components/audit-tooltip';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../../helper';
import SuggestionIcon from "../../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { DownloadIcon } from '../../../../../../components/icons/icons';
import OverTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metadescriptions/components/OverDescription';
import BelowTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metadescriptions/components/BelowDescription';
import IrrelevantDescriptionTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metadescriptions/components/IrrelevantDescription';
import DuplicateDesTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metadescriptions/components/DuplicateDescription';
import MissingTableList from '../../../../../../pages/WebsiteAudit/components/AllIssues/metadescriptions/components/MissingDescription';
import ExportDescriptionTableData from '../../../../../../components/export-audit-table/audit-description';
import { descriptionDataList } from '../data';

const DescriptionTableList = ({ descriptionData, setDescriptionData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    setDescriptionData(descriptionDataList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [descriptionDataList]);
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

  const errorData = [descriptionData?.desc_miss_error_count, descriptionData?.desc_dup_error_count];
  const warData = [descriptionData?.desc_below_seventy_char_war_count, descriptionData?.desc_over_one_fifty_five_char_war_count];
  const sugData = [descriptionData?.irrelevant_desc_sug_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);

  const seo_filter = localStorage.getItem("seo_filter");

  const filterList = filterAuditData(descriptionData, statusItem, seo_filter);
  const dataTable = () => {
    return (
      <div className='gtable mb-3'>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Meta Description</th>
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
                        <ExportDescriptionTableData
                          csvdata={descriptionData}
                          date={descriptionData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {descriptionData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={1}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="desc_miss"
                          statusData={descriptionData}
                          label="Missing Meta Description"
                          bgColor="#EA3A3D"
                          countKey="desc_miss_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<MissingTableList data={descriptionData ? descriptionData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta description tag is absent from the page."
                              resolution="Add a relevant and unique meta description to the page."
                            />
                          }
                        />
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="desc_dup"
                          statusData={descriptionData}
                          label="Duplicate Meta Description"
                          bgColor="#EA3A3D"
                          countKey="desc_dup_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DuplicateDesTableList data={descriptionData ? descriptionData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The same meta description is used on multiple pages."
                              resolution="Ensure each page has a unique meta description."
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
                          statusKey="desc_below"
                          statusData={descriptionData}
                          label="Below 70 Characters"
                          bgColor="#F1B306"
                          countKey="desc_below_seventy_char_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<OverTableList data={descriptionData ? descriptionData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta description is less than 70 characters."
                              resolution="Lengthen the meta description to at least 70 characters."
                            />
                          }
                        />
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="desc_over"
                          statusData={descriptionData}
                          label="Above 155 Characters"
                          bgColor="#F1B306"
                          countKey="desc_over_one_fifty_five_char_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<BelowTableList data={descriptionData ? descriptionData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta description exceeds 155 characters."
                              resolution="Shorten the meta description to be within 155 characters."
                            />
                          }
                        />
                      </>
                    )}
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'notices' && (
                      <>
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="irrelevant_desc"
                          statusData={descriptionData}
                          label="Irrelevant Description"
                          bgColor="#7536aa"
                          countKey="irrelevant_desc_sug_count"
                          onToggle={handleCollapse}
                          toggleComponent={<IrrelevantDescriptionTableList data={descriptionData ? descriptionData : []} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="The meta description does not accurately reflect the page content."
                              resolution="Revise the meta description to be relevant to the page content."
                            />
                          }
                        />
                      </>)}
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
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, sug_count_sum, 0, descriptionData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default DescriptionTableList
