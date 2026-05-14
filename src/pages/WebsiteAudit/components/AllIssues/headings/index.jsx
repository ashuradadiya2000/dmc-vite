import  { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import MissingH1TableList from './components/MissingH1';
import DuplicateH1TableList from './components/DuplicateH1';
import MultipleH1TableList from './components/MultipleH1Title';
import IdenticalTableList from './components/IdenticalTitle';
import OverH1CharactersTableList from './components/OverH1Characters';
import ExportHeadingsTableData from '../../../../../components/export-audit-table/audit-headings';
import CustomTooltip from '../../audit-tooltip';
import { AuditHTagsList } from '../../../../../services/website-audit';
import { Link, useParams } from 'react-router-dom';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const HeadingsTableList = ({ statusItem, hTagsData, setHTagsData, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const seo_filter = localStorage.getItem("seo_filter");
  const [loading, setLoading] = useState(false);

  const GetHTags = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditHTagsList(atob(id));
      if (status === 200) {
        setHTagsData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetHTags();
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                            issueDescription="A missing H1 tag can make it difficult for search engines to understand the main topic of a page, which can affect its visibility and ranking in search results. The H1 tag is important because it shows the main heading of a page. Without it, the page may not be properly optimized for search engines or users."
                             resolution={<>Each page should have a clear and descriptive H1 tag that accurately reflects its content. The H1 should include relevant keywords and be concise, as it is the most important heading for both SEO and user experience. For best practices, refer to <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731462130456154-101552195&rd=1">Google’s guidelines</Link>.</>}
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
                            issueDescription="Having duplicate H1 tags on a page can confuse both search engines and users because it makes it unclear which heading is the most important. Search engines rely on a single H1 tag to understand the main focus of the page. When there are multiple H1 tags, it can weaken this signal and negatively impact the page’s SEO performance and user experience."
                            resolution={<>Each page should have only one H1 tag that clearly defines the main topic. Other headings, like H2 or H3, can be used for subtopics, but the H1 tag should remain unique and focused. This approach helps search engines and users navigate the content more easily. For the best results, refer to <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731467776787776-1791087883&rd=1">Google’s guidelines</Link>.</>}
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
                            issueDescription="Having multiple H1 tags on a page can confuse search engines about the main focus of the content, as it weakens the importance of the primary heading. Search engines usually rely on the H1 tag to understand the main topic of the page. When there’s more than one H1 tag, it can damage SEO by making it harder for search engines to determine the page's relevance."
                            resolution={<>Make sure each page has only one H1 tag, which should clearly represent the main topic of the content. Use H2 and other subheading tags for secondary topics. This structure helps both search engines and users understand the page better. For best practices, refer to <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731469551218393-2324735583&rd=1">Google’s guidelines</Link>.</>}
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
                          issueDescription="An H1 tag that is longer than 70 characters can get cut off in search engine results, making it harder for both users and search engines to understand the main topic of the page. Long H1 tags can also be less effective because they are harder for users to read quickly, which can negatively impact user experience and SEO performance."
                          resolution={<>Keep the H1 tag short and focused, ideally under 70 characters. It should clearly describe the page’s content and include important keywords, helping both users and search engines understand what the page is about. Following <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731472708689868-3630000670&rd=1">Google’s guidelines</Link> is a good practice.</>}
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
                          issueDescription="When the meta title and H1 tag are exactly the same, it can limit the chance to use different keywords for both, making them less effective. Although both are important for SEO, using the same words in both can make the content feel repetitive, and search engines may not pick up on all the relevant terms. This could also make the content less interesting for users."
                          resolution={<>The Meta title and H1 tag should be different but work together. The meta title must be optimized for search engines through the use of primary keywords. On the other hand, the H1 tag should be focused on the end user. H1’s wording differs from the meta title, although both should indicate the same thing. For best results, check <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731474623383069-3741586907&rd=1">Google’s recommendations</Link>.</>}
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
