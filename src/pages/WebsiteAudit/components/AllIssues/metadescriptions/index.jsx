import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import ExportDescriptionTableData from '../../../../../components/export-audit-table/audit-description';
import CustomTooltip from '../../audit-tooltip';
import { Link, useParams } from 'react-router-dom';
import { AuditDescriptionList } from '../../../../../services/website-audit';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';
import MissingTableList from './components/MissingDescription';
import OverTableList from './components/OverDescription';
import BelowTableList from './components/BelowDescription';
import IrrelevantDescriptionTableList from './components/IrrelevantDescription';
import DuplicateDesTableList from './components/DuplicateDescription';

const DescriptionTableList = ({ descriptionData, setDescriptionData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetDescription = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditDescriptionList(atob(id));
      if (status === 200) {
        setDescriptionData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetDescription();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                              issueDescription="A missing meta description means a webpage does not have a short summary that helps search engines and users understand its content. In such cases, search engines may create a description automatically, which might not accurately represent the page. This can lead to lower click-through rates (CTR) and missed chances to attract visitors."
                              resolution={<>Having an interesting meta description for each page can fix this. The description must summarize the content in 150-160 words and include relevant keywords organically. Following <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731429966443776-1069597662&rd=1">Google’s guidelines</Link> ensures better visibility and encourages users to click.</>}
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
                              issueDescription={<>
                                <p>The crawler identifies duplicate meta descriptions only when they are exactly the same. The tag gives a short summary of a webpage’s content, helping search engines understand its purpose and possibly showing it in search results. When multiple pages have the same meta description, it misses the chance to include more relevant keywords for each page.</p>
                                <p>Duplicate meta descriptions also make it harder for both search engines and users to tell pages apart. In some cases, having no meta description is better than using a duplicate one.</p>
                              </>}
                              resolution={<>Each webpage should have a unique and relevant meta description. For more details on creating effective meta descriptions, refer to this Google article: <Link target='_blank' to="https://support.google.com/webmasters/answer/35624">https://support.google.com/webmasters/answer/35624</Link>.</>}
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
                              issueDescription="A meta description with fewer than 70 characters may not provide enough detail for users and search engines to understand what the page is about. Short descriptions miss the chance to include important keywords and compelling language, which can result in lower click-through rates (CTR) and reduced visibility in search results."
                              resolution={<>A more detailed meta description within the recommended length of 150-160 characters is needed. It should clearly summarize the page content while naturally including relevant keywords to make it more appealing to users. Following  <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731447049352095-748719969&rd=1">Google’s guidelines</Link> ensures adherence to best practices.</>}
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
                              issueDescription="A meta description that is longer than 155 characters can get truncated by search engines. Hence they might not get featured in the search results. This can impact the click-through rate (CTR) as the users may not feel like they have enough context now."
                              resolution={<>A meta description should be kept within the ideal length of 150-160 characters. It should summarize the page content clearly and include relevant keywords to enhance visibility. For further guidance, <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731459768540227-1509689021&rd=1">Google’s guidelines</Link> can be referred to.</>}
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
                              issueDescription="An irrelevant meta description does not match the actual content of the page, which can cause confusion for both users and search engines. When the description fails to align with the page’s content, it may result in lower click-through rates (CTR) because users might feel misled. Additionally, search engines are less likely to rank the page highly for relevant searches."
                              resolution={<>A meta description should be a clear and accurate summary of the page’s content, using relevant keywords. It should be engaging and informative, ensuring it matches user intent and meets search engine standards. Following <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731461271973081-1814562388&rd=1">Google’s guidelines</Link> is recommended for best practices.</>}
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
