import { useEffect } from 'react'
import MissingTableList from './components/MissingTitle';
import OverTableList from './components/OverTitle';
import BelowTableList from './components/BelowTitle';
import PassedTableList from './components/PassedTitle';
import DuplicateTableList from './components/DuplicateTitle';
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import SameH1TableList from './components/SameH1Title';
import ExportTitlesTableData from '../../../../../components/export-audit-table/audit-titles';
import CustomTooltip from '../../audit-tooltip';
import { AuditTitleList } from '../../../../../services/website-audit';
import { Link, useParams } from 'react-router-dom';
import IrrelevantTableList from './components/IrrelevantTitle';
import StatusRow from '../../common-table';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CountBox from '../../common-count-box';
import { IconsProvider } from '../../../../../components/icons/icons';

const TableList = ({ statusItem, titleData, setTitleData, setLoading, loading, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList, setCrawledDate }) => {
  let { id } = useParams();
  const seo_filter = localStorage.getItem("seo_filter");
  const GetTitle = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditTitleList(atob(id));
      if (status === 200) {
        setTitleData(data?.data);
        setCrawledDate(data?.data?.updated_at ? data?.data?.updated_at : '')
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
    }
  };

  useEffect(() => {
    GetTitle();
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
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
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
                              issueDescription="A missing <title> tag means a webpage doesn’t have a title that tells search engines and users what the page is about. Without it, search engines may have trouble understanding the page, making it harder to rank well in search results. It can also confuse users, leading to fewer clicks and lower click-through rates (CTR)."
                              resolution={<>Adding a unique and descriptive meta title to each page helps accurately reflect its content while including relevant keywords. Keeping the title concise (50-60 characters) and compelling can encourage higher click-through rates. For additional tips on creating effective titles, refer to <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731370458800758-2918471399&rd=1">Google’s guidelines</Link>.</>}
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
                              issueDescription={<>
                                <p>The crawler detects duplicate {`<title>`} tags only when they match exactly. Having the same {`<title>`} tags on a webpage makes it confusing for search engine crawlers because it prevents them from knowing which page is more relevant than others. This can reduce the chances of a page ranking well, and may even cause it to be excluded from search listings.</p>
                                <p>Same {`<title>`} tags can confuse users because they may not know which page to access.</p>
                              </>}
                              resolution={<>
                                <p>Ensure each page has a unique meta title.</p>
                                <p>For any type of tips related to creating your titles, you can refer to this Google article: <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731387956563808-462028003&rd=1">How to Create Good Titles</Link>.</p>
                              </>}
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
                              issueDescription="If a meta title is more than 60 characters, it will get truncated as per the search engine results, and most likely it will lose its meaning. If there are long titles, it will dilute the key message and make it harder for users to ascertain the page’s relevance. This can result in reduced click-through rates (CTR) and impact your website’s overall SEO performance."
                              resolution={<>Keep the meta title short. The meta title recommended length is 50 to 60 characters. Make sure to add relevant keywords and keep it clear. Focus on making meta titles that clearly answer what your page is about. Refer to <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731408404112405-4116880259&rd=1">Google’s guidelines</Link> for best practices.
                              </>}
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
                              issueDescription="A meta title with fewer than 30 characters may not provide enough detail for search engines and users to understand what the page is about. Short titles often miss important keywords, which can reduce the page’s relevance and visibility in search results. They may also seem uninformative to users, leading to lower click-through rates (CTR)."
                              resolution={<>A more descriptive meta title within the recommended 50-60 character range can resolve this issue. Including relevant keywords that accurately represent the page content while keeping the title engaging and readable is important. For additional tips, refer to  <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731417920786870-3348237321&rd=1">Google’s guidelines</Link>.
                              </>}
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
                              issueDescription="When the meta title is the same as the H1 heading, SEO suffers as it doesn’t leave scope for using variations of keywords. Also, it makes the search results less appealing to users. Search engines rely on both the meta title and H1 heading to understand the content of a page. If they are the same, it can weaken keyword targeting and impact overall effectiveness. This duplication might also create a less engaging experience for users, as they may not find enough context or reason to click on the page."
                              resolution={<>Craft a distinct meta title to enhance – not duplicate – the H1 heading’s contextual meaning. The title tag is the ideal location to insert the primary keywords and also spell out what the page is about. Meanwhile, the H1 heading should describe the content in a straightforward and user-friendly way. For further guidance, <Link target='_blank' to="https://developers.google.com/search/docs/appearance/title-link?visit_id=638731429265688819-1311998926&rd=1">Google’s best practices</Link> can be referred to.
                              </>}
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
