import { useEffect, useState } from 'react'
import ErrorsIcon from "../../../../../assets/images/error-close.png";
import ExportAllWordTableData from '../../../../../components/export-audit-table/audit-all-wordcount';
import NoticesIcon from "../../../../../assets/images/notices.png";
import { AuditWordContentList } from '../../../../../services/website-audit';
import { useParams } from 'react-router-dom';
import { auditRenderRow, filterAuditData, LoadingMessage, sumValues } from '../../../../../helper';
import CountBox from '../../common-count-box';
import GrammarTableList from './components/grammar';
import LoremTableList from './components/lorem';
import DescConsistencyTableList from './components/desc-consistency';
import LowContentTableList from './components/low-content';
import ReadabilityTableList from './components/readability';
import TitleConsistencyTableList from './components/title-consistency';
import DupContentTableList from './components/dup-content';
import CustomTooltip from '../../audit-tooltip';
import WarningsIcon from "../../../../../assets/images/warnings.png";
import StatusRow from '../../common-table';
import { IconsProvider } from '../../../../../components/icons/icons';

const ContentTableList = ({ wordContentData, setWordContentData, statusItem, coreWebCollapse, setCoreWebCollapse, setCollapseList, collapseList }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetWordContent = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditWordContentList(atob(id));
      if (status === 200) {
        setWordContentData(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  useEffect(() => {
    GetWordContent();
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
  const errorData = [wordContentData?.grammar_error_count, wordContentData?.lorem_ipsum_error_count];
  const warData = [wordContentData?.dup_content_war_count];
  const noticeData = [wordContentData?.desc_consistency_notice_count, wordContentData?.low_content_notice_count, wordContentData?.readability_score_notice_count, wordContentData?.title_consistency_notice_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const notice_count_sum = sumValues(noticeData);

  const seo_filter = localStorage.getItem("seo_filter");

  const filterList = filterAuditData(wordContentData, statusItem, seo_filter);
  const dataTable = () => {
    return (
      <div className={`gtable mb-3`}>
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Content</th>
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
                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && <>
                      <CountBox color="#6b7982" bgColor="#6b7982a6" icon={NoticesIcon} count={notice_count_sum || 0} />
                    </>}
                    {seo_filter !== 'passed' && <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      {error_count_sum == 0 && war_count_sum == 0 && notice_count_sum == 0 ?
                        <button className='audit-export-btn disabled' disabled>
                          <IconsProvider.DownloadIcon fillColor="#ffffff" />
                        </button> :
                        <ExportAllWordTableData
                          csvdata={wordContentData}
                          date={wordContentData?.updated_at}
                        />
                      }
                    </span>}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {wordContentData && (
                  <>
                    {statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={1}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="lorem_ipsum"
                          statusData={wordContentData}
                          label="Lorem Ipsum Placeholder"
                          bgColor="#EA3A3D"
                          countKey="lorem_ipsum_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LoremTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription={`Using "Lorem Ipsum" as placeholder text on a live website can harm user experience and SEO. While it is commonly used during the design phase, it does not provide any real content for search engines or visitors. If left in place, it can result in a poor user experience and a lack of valuable information for search engines to index, ultimately affecting the website's SEO performance.`}
                              resolution={`All instances of "Lorem Ipsum" should be replaced with relevant, high-quality content that aligns with target keywords and adds value for users. The content should be informative, meaningful, and optimized for SEO, ensuring the page offers well-structured and valuable information. This approach helps improve both user experience and search engine rankings.`}
                            />
                          }
                        />
                        <StatusRow
                          numKey={2}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="grammar_error"
                          statusData={wordContentData}
                          label="Grammer Issue"
                          bgColor="#EA3A3D"
                          countKey="grammar_error_count"
                          onToggle={handleCollapse}
                          toggleComponent={<GrammarTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription={`Grammar issues can weaken the professionalism and trustworthiness of a website. Poor grammar may confuse users, leading to a negative experience and reducing their confidence in the brand. Search engines value high-quality, well-written content, so grammar mistakes can indirectly impact SEO performance by lowering engagement and ranking potential.`}
                              resolution="All website content should be reviewed for grammar mistakes using tools like Grammarly or by hiring a professional proofreader. Writing should be clear, concise, and easy to understand, with correct punctuation and sentence structure. Addressing grammar issues enhances user experience, builds trust in the brand, and supports better SEO performance."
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
                          statusKey="dup_content"
                          statusData={wordContentData}
                          label="Duplicate Content "
                          bgColor="#F1B306"
                          countKey="dup_content_war_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DupContentTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Duplicate content happens when the same or very similar content appears on multiple pages of a website or across different websites. This can make it difficult for search engines to decide which version to rank, which might lead to lower rankings or reduced visibility for all affected pages. It can also create confusion for users and lower the overall value of the website."
                              resolution="Duplicate content can be identified using tools like Google Search Console or Copyscape. Once identified, it can be fixed by consolidating the content through 301 redirects, rewriting the duplicate content to make it unique, or using canonical tags to indicate the preferred version. Regular website audits can help prevent duplicate content in the future. These steps help improve SEO and user experience by ensuring search engines index and rank the most relevant content."
                            />
                          }
                        />
                      </>
                    )}

                    {statusItem !== 'warnings' && statusItem !== 'error' && statusItem !== 'suggestion' && (
                      <>
                        <StatusRow
                          numKey={4}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="desc_consistency"
                          statusData={wordContentData}
                          label="Description Consistency"
                          bgColor="#6b7982"
                          countKey="desc_consistency_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<DescConsistencyTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Inconsistent descriptions across different pages or sections of a website can create confusion for both users and search engines. When meta descriptions or content descriptions differ too much in tone, style, or keyword focus, it can lower the overall quality of the website’s presentation. This inconsistency can also affect SEO efforts, as search engines favor well-structured and cohesive content that clearly communicates the purpose of each page."
                              resolution="All descriptions, including meta descriptions, product descriptions, and page summaries, should have a consistent tone, style, and focus. Descriptions should align with relevant keywords while remaining clear and concise. Using tools or templates can help maintain uniformity across the site’s content. Regularly auditing the descriptions ensures consistency, which enhances user experience, strengthens SEO performance, and makes the website feel more cohesive overall."
                            />
                          }
                        />
                        <StatusRow
                          numKey={5}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="low_content"
                          statusData={wordContentData}
                          label="Low Content Pages"
                          bgColor="#6b7982"
                          countKey="low_content_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<LowContentTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Low content pages usually have too little or irrelevant information, which can harm both the user experience and SEO. These pages don’t offer much value to visitors, often leading to high bounce rates and low engagement. From an SEO perspective, search engines might see these pages as thin or unimportant, which can negatively impact the website’s overall ranking."
                              resolution="To fix low content pages, it's important to add valuable and relevant information that meets the needs of users. This could include high-quality text, images, videos, or interactive elements that provide a complete understanding of the topic. The content should be keyword-optimized and informative. If the page isn’t necessary, it might be a good idea to merge it with another relevant page or remove it. Improving or eliminating low content pages will improve SEO and increase user engagement."
                            />
                          }
                        />
                        <StatusRow
                          numKey={6}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="readability_score"
                          statusData={wordContentData}
                          label="Readability Score"
                          bgColor="#6b7982"
                          countKey="readability_score_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<ReadabilityTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="A low readability score means the content might be hard for people to understand, which can hurt user engagement and SEO. When content is too complicated, with long sentences, difficult words, or poor structure, it can cause visitors to leave the site quickly, increasing bounce rates. Search engines also prefer content that is easy to read, so a low readability score could impact search rankings."
                              resolution="Improving readability involves making sentences simpler, using clear and direct language, and breaking the text into shorter paragraphs or bullet points. Tools like the Flesch-Kincaid readability score can help measure and adjust how easy the content is to read. Adding headings, subheadings, and transitions makes the content easier to skim. Enhancing readability improves user experience, lowers bounce rates, and boosts SEO performance."
                            />
                          }
                        />
                        <StatusRow
                          numKey={7}
                          statusCount={statusItem}
                          openCollapse={collapseList}
                          coreWebCollapse={coreWebCollapse}
                          statusKey="title_consistency"
                          statusData={wordContentData}
                          label="Title Consistency"
                          bgColor="#6b7982"
                          countKey="title_consistency_notice_count"
                          onToggle={handleCollapse}
                          toggleComponent={<TitleConsistencyTableList data={wordContentData} loading={loading} />}
                          tooltip={
                            <CustomTooltip
                              issueDescription="Inconsistent titles across a website can confuse both users and search engines. When titles differ in style, tone, or the way keywords are used, it reduces the clarity and quality of the site. This inconsistency can impact SEO because search engines prefer pages with clear, descriptive, and consistent titles. Users may also struggle to understand what the page is about or its relevance."
                              resolution="To fix this, all titles on the website should follow a similar format, style, and use of keywords. A consistent structure for page titles (for example, brand name + topic/subject) should be used, and important keywords that match the page’s content should be included. It's important to review titles regularly to ensure they are consistent, descriptive, and relevant to the content. Having consistent titles will improve both user experience and SEO by making the website easier to navigate and understand."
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
      {auditRenderRow(statusItem, seo_filter, error_count_sum, war_count_sum, 0, notice_count_sum, wordContentData) &&
        <>
          {seo_filter === 'all_issues' && dataTable()}
          {seo_filter === 'passed' && filterList?.length > 0 && dataTable()}
        </>
      }
    </>
  )
}

export default ContentTableList
