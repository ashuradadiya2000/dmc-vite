import React from 'react'
import { Collapse, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap'
import { formatCash, isArrayValid, sumValues } from '../../../helper';
import ErrorsIcon from "../../../assets/images/error-close.png";
import WarningsIcon from "../../../assets/images/warnings.png";
import SuggestionIcon from "../../../assets/images/audit-suggestions.png";
import NoticesIcon from "../../../assets/images/notices.png";

const StickyBar = ({ handleCollapse, openCollapse, handleCoreWebCollapse, statusItem, setStatusItem, redirectData, crawlabilityData, coreWebCollapse, titleData, descriptionData, hTagsData, imagesData, intLinksData, lordTimeData, wordContentData, statusData, directiveData, coreWebData, extLinksData, cssData, usabilityData, scriptData, sitemapData, loading, scrollToSection, setStatus }) => {

  const errorData = [titleData?.title_miss_error_count, titleData?.title_dup_error_count, descriptionData?.desc_miss_error_count, descriptionData?.desc_dup_error_count, hTagsData?.h1_multi_error_count, hTagsData?.h1_dup_error_count, hTagsData?.h1_miss_error_count, imagesData?.img_broken_error_count, imagesData?.img_alt_miss_error_count, imagesData?.img_five_xx_error_count, intLinksData?.broken_int_link_error_count, lordTimeData?.load_time_error_count, wordContentData?.grammar_error_count, wordContentData?.lorem_ipsum_error_count, statusData?.status_fore_xx_error_count, statusData?.status_five_xx_error_count, statusData?.canonical_fore_xx_error_count, statusData?.canonical_five_xx_error_count, statusData?.canonical_miss_error_count, directiveData?.dir_miss_error_count, directiveData?.dir_outside_error_count, coreWebData?.cls_error_count, coreWebData?.fid_error_count, coreWebData?.lcp_error_count, coreWebData?.ttfb_error_count, crawlabilityData?.url_long_error_count, redirectData?.redirect_chain_error_count, redirectData?.redirect_loop_error_count, redirectData?.redirect_for_five_xx_error_count, redirectData?.meta_refresh_redirect_error_count];

  const warData = [titleData?.title_over_sixty_char_war_count, titleData?.title_below_thirty_char_war_count, descriptionData?.desc_below_seventy_char_war_count, descriptionData?.desc_over_one_fifty_five_char_war_count, titleData?.title_same_h1_war_count, hTagsData?.h1_char_over_war_count, imagesData?.img_alt_long_char_war_count, imagesData?.img_large_size_war_count, imagesData?.img_title_miss_war_count, extLinksData?.ext_link_miss_text_war_count, cssData?.css_not_cachable_war_count, cssData?.css_not_minified_war_count, cssData?.css_to_big_war_count, scriptData?.script_is_broken_war_count, scriptData?.script_not_cachable_war_count, scriptData?.script_not_minified_war_count, statusData?.status_three_xx_war_count, wordContentData?.dup_content_war_count];

  const sugData = [directiveData?.dir_noarchive_sug_count, directiveData?.dir_nofollow_sug_count, directiveData?.dir_noimage_sug_count, directiveData?.dir_noindex_sug_count, directiveData?.dir_noopd_sug_count, directiveData?.dir_nosnippet_sug_count, directiveData?.dir_notranslate_sug_count, directiveData?.dir_noydir_sug_count, extLinksData?.ext_link_nofollow_sug_count, hTagsData?.h1_identical_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_no_text_sug_count, intLinksData?.int_link_non_desc_text_sug_count, intLinksData?.int_link_only_one_sug_count, intLinksData?.int_link_outgoing_sug_count, descriptionData?.irrelevant_desc_sug_count, titleData?.irrelevant_title_sug_count, usabilityData?.usability_favicon_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, usabilityData?.usability_og_tags_miss_sug_count, coreWebData?.ttfb_sug_count, coreWebData?.lcp_sug_count, coreWebData?.fid_sug_count, coreWebData?.cls_sug_count];

  const noticeData = [wordContentData?.desc_consistency_notice_count, wordContentData?.low_content_notice_count, wordContentData?.readability_score_notice_count, wordContentData?.title_consistency_notice_count, crawlabilityData?.noindex_notice_count, crawlabilityData?.blocked_by_robots_txt?.length, sitemapData?.orphan_url_notice_count, intLinksData?.int_link_no_inbound_notice_count];

  const error_count_sum = sumValues(errorData);
  const war_count_sum = sumValues(warData);
  const sug_count_sum = sumValues(sugData);
  const notice_count_sum = sumValues(noticeData);
  const handleErrorsFilter = (value) => {
    if (statusItem === value) {
      setStatusItem(null);
    } else {
      setStatusItem(value);
      if (value === 'error' && error_count_sum === 0 || value === 'warnings' && war_count_sum === 0 || value === 'suggestion' && sug_count_sum === 0 || value === 'notices' && notice_count_sum === 0) {
        setStatus('passed');
        localStorage.setItem('seo_filter', 'passed')
      }
    }
  }

  const CollapseSection = ({ openCollapse, handleCollapse, sectionKey, title, items, handleCoreWebCollapse }) => {
    return (
      <li className={openCollapse === sectionKey ? 'active' : ''}>
        <a href={`#${sectionKey}`} onClick={() => handleCollapse(sectionKey)}>{title}</a>
        <Collapse in={openCollapse === sectionKey} timeout={300}>
          <div className='collapse-block'>
            <ul onClick={() => scrollToSection(sectionKey)}>
              {isArrayValid(items)?.map((item, index) => (
                item?.count > 0 ? (
                  <li key={item?.keyname || index} style={{ '--color': item?.color }} className={coreWebCollapse === item?.keyname ? 'is_active' : ''} onClick={() => handleCoreWebCollapse(item?.keyname)}>
                    {item?.label} <span>{item?.count ? formatCash(item?.count) : 0}</span>
                  </li>
                ) : (
                  <li key={item?.keyname || index} style={{ '--color': item?.color }}>
                    {item?.label} <span>{item?.count ? formatCash(item?.count) : 0} </span>
                  </li>
                )
              ))}
            </ul>
          </div>
        </Collapse>
      </li>
    );
  };
  return (
    <>
      <div className='seo-audit-sticky'>
        <div className='error-blocks'>
          <div className={`error-item ${statusItem === "error" && 'active'}`} onClick={() => handleErrorsFilter("error")} style={{ "--color": "#AD0E0E", "--bg-color": "#f15249a6", "--bg-hover": "#f68e88" }}>
            <div className='icons-block'>
              <img src={ErrorsIcon} alt="Errors" />
            </div>
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{error_count_sum ? error_count_sum : 0}</Tooltip>}>
              <div className='error-content'>
                <h5>{loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : error_count_sum ? formatCash(error_count_sum) : 0}</h5>
                <span>Errors</span>
              </div>
            </OverlayTrigger>
          </div>
          <div className={`error-item ${statusItem === "warnings" && 'active'}`} onClick={() => handleErrorsFilter("warnings")} style={{ "--color": "#F29C1F", "--bg-color": "#f0c419a6", "--bg-hover": "#f5d869" }}>
            <div className='icons-block'>
              <img src={WarningsIcon} alt="Warnings" />
            </div>
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{war_count_sum ? war_count_sum : 0}</Tooltip>}>
              <div className='error-content'>
                <h5>{loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : war_count_sum ? formatCash(war_count_sum) : 0}</h5>
                <span>Warnings</span>
              </div>
            </OverlayTrigger>
          </div>
          <div className={`error-item ${statusItem === "suggestion" && 'active'}`} onClick={() => handleErrorsFilter("suggestion")} style={{ "--color": "#7B11A2", "--bg-color": "#c989ffa6", "--bg-hover": "#b274e7" }}>
            <div className='icons-block'>
              <img src={SuggestionIcon} alt="suggestion" />
            </div>
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{sug_count_sum ? sug_count_sum : 0}</Tooltip>}>
              <div className='error-content'>
                <h5>{loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : sug_count_sum ? formatCash(sug_count_sum) : 0}</h5>
                <span>Suggestion</span>
              </div>
            </OverlayTrigger>
          </div>
          <div className={`error-item ${statusItem === "notices" && 'active'}`} onClick={() => handleErrorsFilter("notices")} style={{ "--color": "#6b7982", "--bg-color": "#c7ced2", "--bg-hover": "#d6dbde" }}>
            <div className='icons-block'>
              <img src={NoticesIcon} alt="Notices" />
            </div>
            <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{notice_count_sum ? notice_count_sum : 0}</Tooltip>}>
              <div className='error-content'>
                <h5>{loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : notice_count_sum ? formatCash(notice_count_sum) : 0}</h5>
                <span>Notices</span>
              </div>
            </OverlayTrigger>
          </div>
        </div>
        <ul className='sticky-list'>
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="title"
            title="Meta Title"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'missing_title', label: 'Missing', count: titleData?.title_miss_error_count, color: '#EA3A3D' },
              { keyname: 'duplicate_title', label: 'Duplicate', count: titleData?.title_dup_error_count, color: '#EA3A3D' },
              { keyname: 'over_title', label: 'Over 60 Characters', count: titleData?.title_over_sixty_char_war_count, color: '#F1B306' },
              { keyname: 'below_title', label: 'Below 30 Characters', count: titleData?.title_below_thirty_char_war_count, color: '#F1B306' },
              { keyname: 'same_h1', label: 'Same as H1', count: titleData?.title_same_h1_war_count, color: '#F1B306' },
              { keyname: 'irrelevant_title', label: 'Irrelevant Title', count: titleData?.irrelevant_title_sug_count, color: '#7536aa' },
              { keyname: 'passed_title', label: 'Passed', count: titleData?.title_pass_count, color: '#5ec86a' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="description"
            title="Meta Description"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'desc_miss', label: 'Missing', count: descriptionData?.desc_miss_error_count, color: '#EA3A3D' },
              { keyname: 'desc_dup', label: 'Duplicate', count: descriptionData?.desc_dup_error_count, color: '#EA3A3D' },
              { keyname: 'desc_below', label: 'Below 70 Characters', count: descriptionData?.desc_below_seventy_char_war_count, color: '#F1B306' },
              { keyname: 'desc_over', label: 'Above 155 Characters', count: descriptionData?.desc_over_one_fifty_five_char_war_count, color: '#F1B306' },
              { keyname: 'irrelevant_desc', label: 'Irrelevant Description', count: titleData?.irrelevant_desc_sug_count, color: '#7536aa' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="headings"
            title="Headings"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'h1_miss', label: 'H1 Tag Missing', count: hTagsData?.h1_miss_error_count, color: '#EA3A3D' },
              { keyname: 'h1_dup', label: 'H1 Tag Duplicate', count: hTagsData?.h1_dup_error_count, color: '#EA3A3D' },
              { keyname: 'h1_multi', label: 'Multiple H1 Tag', count: hTagsData?.h1_multi_error_count, color: '#EA3A3D' },
              { keyname: 'h1_char', label: 'H1 Tag Over 70 Characters', count: hTagsData?.h1_char_over_war_count, color: '#F1B306' },
              { keyname: 'h1_identical', label: 'Identical Title and H1 tags', count: hTagsData?.h1_identical_sug_count, color: '#5ec86a' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="images"
            title="Images"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'img_broken', label: 'Broken Image', count: imagesData?.img_broken_error_count, color: '#EA3A3D' },
              { keyname: 'img_alt', label: 'Missing Alt text', count: imagesData?.img_alt_miss_error_count, color: '#EA3A3D' },
              { keyname: 'img_five', label: '5xx images', count: imagesData?.img_five_xx_error_count, color: '#EA3A3D' },
              { keyname: 'img_large', label: 'Large image size', count: imagesData?.img_large_size_war_count, color: '#F1B306' },
              { keyname: 'img_alt_long', label: 'Long Alt Text', count: imagesData?.img_alt_long_char_war_count, color: '#F1B306' },
              { keyname: 'img_title_miss', label: 'Missing Image Title', count: imagesData?.img_title_miss_war_count, color: '#F1B306' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="internal"
            title="Internal Link"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'broken_int', label: 'Broken internal links', count: intLinksData?.broken_int_link_error_count, color: '#EA3A3D' },
              { keyname: 'int_link_only', label: 'Pages with only one internal link', count: intLinksData?.int_link_only_one_sug_count, color: '#7536aa' },
              { keyname: 'int_link_no', label: 'Links with no anchor text', count: intLinksData?.int_link_no_text_sug_count, color: '#7536aa' },
              { keyname: 'int_link_non', label: 'Links with non-descriptive anchor text', count: intLinksData?.int_link_non_desc_text_sug_count, color: '#7536aa' },
              { keyname: 'int_link_outgoing', label: 'Nofollow attributes in outgoing internal links', count: intLinksData?.int_link_outgoing_sug_count, color: '#7536aa' },
              { keyname: 'int_link_no_inbound', label: 'No inbound links', count: intLinksData?.int_link_no_inbound_notice_count, color: '#6b7982' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="external"
            title="External Link"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'broken_ext', label: 'Broken external links', count: extLinksData?.broken_ext_link_error_count, color: '#EA3A3D' },
              { keyname: 'ext_link', label: 'External links missing anchor', count: extLinksData?.ext_link_miss_text_war_count, color: '#F1B306' },
              { keyname: 'ext_link_nofollow', label: 'Nofollow external links', count: extLinksData?.ext_link_nofollow_sug_count, color: '#7536aa' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="css"
            title="CSS"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'css_big', label: 'CSS Too Big', count: cssData?.css_to_big_war_count, color: '#F1B306' },
              { keyname: 'css_cached', label: 'CSS not cached', count: cssData?.css_not_cachable_war_count, color: '#F1B306' },
              { keyname: 'css_minified', label: 'CSS not minified', count: cssData?.css_not_minified_war_count, color: '#F1B306' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="pagespeed"
            title="Page speed"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'load_time', label: 'Slow load speed', count: lordTimeData?.load_time_error_count, color: '#EA3A3D' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="content"
            title="Content"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'lorem_ipsum', label: 'Lorem Ipsum Placeholder', count: wordContentData?.lorem_ipsum_error_count, color: '#EA3A3D' },
              { keyname: 'grammar_error', label: 'Grammer Issue', count: wordContentData?.grammar_error_count, color: '#EA3A3D' },
              { keyname: 'dup_content', label: 'Duplicate Content', count: wordContentData?.dup_content_war_count, color: '#EA3A3D' },
              { keyname: 'desc_consistency', label: 'Description Consistency', count: wordContentData?.desc_consistency_notice_count, color: '#6b7982' },
              { keyname: 'low_content', label: 'Low Content Pages', count: wordContentData?.low_content_notice_count, color: '#6b7982' },
              { keyname: 'readability_score', label: 'Readability Score', count: wordContentData?.readability_score_notice_count, color: '#6b7982' },
              { keyname: 'title_consistency', label: 'Title Consistency', count: wordContentData?.title_consistency_notice_count, color: '#6b7982' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="javascript"
            title="Javascript"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'javascript_minified', label: 'Javascript not minified', count: scriptData?.script_not_minified_war_count, color: '#F1B306' },
              { keyname: 'javascript_broken', label: 'broken internal javascript files', count: scriptData?.script_is_broken_war_count, color: '#F1B306' },
              { keyname: 'javascript_cached', label: 'Javascript not cached', count: scriptData?.script_not_cachable_war_count, color: '#F1B306' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="status_code"
            title="Status Code"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'status_two_xx', label: '2xx', count: statusData?.status_two_xx_pass_count, color: '#4caf50' },
              { keyname: 'status_three_xx', label: '3xx', count: statusData?.status_three_xx_war_count, color: '#F1B306' },
              { keyname: 'status_fore_xx', label: '4xx', count: statusData?.status_fore_xx_error_count, color: '#EA3A3D' },
              { keyname: 'status_five_xx', label: '5xx', count: statusData?.status_five_xx_error_count, color: '#EA3A3D' },
              { keyname: 'canonical_fore_xx', label: 'Canonical 4xx', count: statusData?.canonical_fore_xx_error_count, color: '#EA3A3D' },
              { keyname: '5xx_status_code', label: 'Canonical 5xx', count: statusData?.canonical_five_xx_error_count, color: '#EA3A3D' },
              { keyname: 'canonical_miss', label: 'Canonical Missing', count: statusData?.canonical_miss_error_count, color: '#EA3A3D' },
            ]}
          />

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="directives"
            title="Directives"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'dir_miss', label: 'MIssing', count: directiveData?.dir_miss_error_count, color: '#EA3A3D' },
              { keyname: 'dir_outside', label: 'Outside', count: directiveData?.dir_outside_error_count, color: '#EA3A3D' },
              { keyname: 'dir_noarchive', label: 'NoArchive', count: directiveData?.dir_noarchive_sug_count, color: '#7536aa' },
              { keyname: 'dir_noindex', label: 'NoIndex', count: directiveData?.dir_noindex_sug_count, color: '#7536aa' },
              { keyname: 'dir_nofollow', label: 'NoFollow', count: directiveData?.dir_nofollow_sug_count, color: '#7536aa' },
              { keyname: 'dir_nosnippet', label: 'NoSnippet', count: directiveData?.dir_nosnippet_sug_count, color: '#7536aa' },
              { keyname: 'dir_noopd', label: 'NoODP', count: directiveData?.dir_noopd_sug_count, color: '#7536aa' },
              { keyname: 'dir_noydir', label: 'NoYDIR', count: directiveData?.dir_noydir_sug_count, color: '#7536aa' },
              { keyname: 'dir_noimage', label: 'NoImage', count: directiveData?.dir_noimage_sug_count, color: '#7536aa' },
              { keyname: 'dir_notranslate', label: 'NoTranslate', count: directiveData?.dir_notranslate_sug_count, color: '#7536aa' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="usability"
            title="Usability"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'usability_favicon', label: 'Favicon Missing', count: usabilityData?.usability_favicon_miss_sug_count, color: '#7536aa' },
              { keyname: 'usability_twitter', label: 'Twitter Card Missing', count: usabilityData?.usability_og_tags_miss_sug_count, color: '#7536aa' },
              { keyname: 'usability_og', label: 'OG Tags Missing', count: usabilityData?.usability_twitter_card_miss_sug_count, color: '#7536aa' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="website_security"
            title="Website Security"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'ssl_cert', label: 'SSL certificate expires' },
              { keyname: 'ssl_validation', label: 'SSL Validation' },
              { keyname: 'ssl_cert_issuer', label: 'SSL Certificate issuer' },
            ]}
          />
          <li className={openCollapse === 'coreweb_vital' ? 'active' : ''} >
            <a href="#coreweb_vital" onClick={() => handleCollapse("coreweb_vital")}>Core Web Vital</a>
            <Collapse in={openCollapse == "coreweb_vital"} timeout={300}>
              <div className='collapse-block collapse-inner-block'>
                <ul>
                  <li className={`inner-list ${coreWebCollapse === 'lcp_block' ? 'active' : ''}`}>
                    <div className='label-text' onClick={() => handleCoreWebCollapse('lcp_block')}>Largest Contentful Paint (LCP)</div>
                    <Collapse in={coreWebCollapse == "lcp_block"} timeout={300}>
                      <div className='list'>
                        <ul>
                          <li>Good</li>
                          <li>Need Improvement</li>
                          <li>Poor</li>
                        </ul>
                      </div>
                    </Collapse>
                  </li>
                  <li className={`inner-list ${coreWebCollapse === 'cls_block' ? 'active' : ''}`}>
                    <div className='label-text' onClick={() => handleCoreWebCollapse('cls_block')}>Cumulative Layout Shift (CLS)</div>
                    <Collapse in={coreWebCollapse == "cls_block"} timeout={300}>
                      <div className='list'>
                        <ul>
                          <li>Good</li>
                          <li>Need Improvement</li>
                          <li>Poor</li>
                        </ul>
                      </div>
                    </Collapse>
                  </li>
                  <li className={`inner-list ${coreWebCollapse === 'fid_block' ? 'active' : ''}`}>
                    <div className='label-text' onClick={() => handleCoreWebCollapse('fid_block')}>First Input Delay (FID)</div>
                    <Collapse in={coreWebCollapse == "fid_block"} timeout={300}>
                      <div className='list'>
                        <ul>
                          <li>Good</li>
                          <li>Need Improvement</li>
                          <li>Poor</li>
                        </ul>
                      </div>
                    </Collapse>
                  </li>
                  <li className={`inner-list ${coreWebCollapse === 'ttf_block' ? 'active' : ''}`}>
                    <div className='label-text' onClick={() => handleCoreWebCollapse('ttf_block')}>Time to First Byte (TTFB)</div>
                    <Collapse in={coreWebCollapse == "ttf_block"} timeout={300}>
                      <div className='list'>
                        <ul>
                          <li>Good</li>
                          <li>Need Improvement</li>
                          <li>Poor</li>
                        </ul>
                      </div>
                    </Collapse>
                  </li>
                </ul>
              </div>
            </Collapse>
          </li>

          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="crawlability"
            title="Crawlability"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'is_robots_txt', label: 'Robots.txt file not found' },
              { keyname: 'url_long', label: 'URL too long', count: crawlabilityData?.url_long_error_count, color: '#EA3A3D' },
              { keyname: 'blocked_by', label: 'Blocked By Robots.txt', count: crawlabilityData?.blocked_by_robots_txt?.length, color: '#6b7982' },
              { keyname: 'noindex_notice', label: 'Blocked by Meta robots', count: crawlabilityData?.noindex_notice_count, color: '#6b7982' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="sitemap"
            title="Sitemap"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'is_sitemap', label: 'XML sitemap missing' },
              { keyname: 'orphan_url', label: 'Orphan URLs', count: sitemapData?.orphan_url_notice_count, color: '#EA3A3D' },
            ]}
          />
          <CollapseSection
            openCollapse={openCollapse}
            handleCollapse={handleCollapse}
            sectionKey="redirect"
            title="Redirect"
            handleCoreWebCollapse={handleCoreWebCollapse}
            items={[
              { keyname: 'redirect_chain', label: 'Redirect chain', count: redirectData?.redirect_chain_error_count, color: '#EA3A3D' },
              { keyname: 'redirect_loop', label: 'Redirect Loop', count: redirectData?.redirect_loop_error_count, color: '#EA3A3D' },
              { keyname: 'redirect_for', label: 'Redirect to 4xx and 5xx', count: redirectData?.redirect_for_five_xx_error_count, color: '#EA3A3D' },
              { keyname: 'meta_refresh', label: 'Meta refresh redirect', count: redirectData?.meta_refresh_redirect_error_count, color: '#EA3A3D' },
            ]}
          />
        </ul>
      </div>
    </>
  )
}

export default StickyBar
