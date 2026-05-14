import React, { useState } from 'react'
import { Collapse } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { isArrayValid } from '../../../helper';
import ErrorsIcon from "../../../assets/images/errors.png"
import WarningsIcon from "../../../assets/images/warnings.png"
import SuggestionIcon from "../../../assets/images/suggestion.png"
import CheckIcon from "../../../assets/images/gradient-check.png"
import ImagesLinkList from './pages/ImagesList';
import FooterLinkList from './pages/FooterLinkList';

const OptimizationsDetails = ({ seoDetails, handleEditShow, handleTagShow, seoTitleDetails, handleEditDesShow }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [openCollapse, setOpenCollapse] = useState(null);
  const [imageFilterStatus, setImageFilterStatus] = useState(null);

  const handleCollapse = (key) => {
    if (openCollapse === key) {
      setOpenCollapse(null);
    } else {
      setOpenCollapse(key);
    }
    setImageFilterStatus(key)
  }

  const handleInternalLinkNavigation = () => {
    navigate(`/project/${id}/internal-link`);
  }
  const handleSocialLinkNavigation = () => {
    navigate(`/project/${id}/social-link`);
  }
  const handleExternalLinkNavigation = () => {
    navigate(`/project/${id}/external-link`);
  }
  const tagsSum = [seoDetails?.h1_tags?.count, seoDetails?.h2_tags?.count, seoDetails?.h3_tags?.count, seoDetails?.h4_tags?.count, seoDetails?.h5_tags?.count, seoDetails?.h6_tags?.count].reduce((a, b) => a + b)

  const errorsTitle = seoTitleDetails?.titleChanges?.errors && Object.keys(seoTitleDetails?.titleChanges?.errors).length == 0;
  const warningsTitle = seoTitleDetails?.titleChanges?.warnings && Object.keys(seoTitleDetails?.titleChanges?.warnings).length == 0;

  const imageFilterList = imageFilterStatus == 'imagelink' ? seoDetails?.alt_links : seoDetails?.alt_links?.filter((item) => {
    if (imageFilterStatus == 'imagealt' && item?.alt_text === null || item?.alt_text?.length == "0") {
      return item
    }
    if (imageFilterStatus == 'imagesize' && item?.kb_size > 200) {
      return item
    }
    if (imageFilterStatus == 'imagealtlength' && item?.alt_text?.length > 125) {
      return item
    }
  });

  return (
    <>
      <div className='optimizations-items'>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#f9c447' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Title Tag</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {isArrayValid(seoDetails?.titles)?.map((item, i) => {
                      return (
                        <div className='item-list' key={i}>{item?.title} <strong>({item?.title_len ? item?.title_len : '0'})</strong></div>
                      );
                    })}
                    {seoTitleDetails?.titleChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.titleChanges?.errors && Object.keys(seoTitleDetails?.titleChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("errors")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.titleChanges?.errors && Object.keys(seoTitleDetails?.titleChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.titleChanges?.warnings && Object.keys(seoTitleDetails?.titleChanges?.warnings).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("warnings")}>
                            <span className='count-text warnings' style={{ '--bgcolor': '#FFECBD', color: '#F9C447' }}>{seoTitleDetails?.titleChanges?.warnings && Object.keys(seoTitleDetails?.titleChanges?.warnings).length}</span>
                            <img src={WarningsIcon} alt="warnings" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.titleChanges?.suggestions && Object.keys(seoTitleDetails?.titleChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("suggestions")}>
                            <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.titleChanges?.suggestions && Object.keys(seoTitleDetails?.titleChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions" />
                          </div>
                        </> : ''}

                        {warningsTitle && errorsTitle ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'>
                {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' :
                  <button className="p-1 text-primary" style={{ border: 0 }} onClick={() => handleEditShow(seoDetails?.titles)}>
                    <i className="ri-settings-4-fill font-size-16"></i>
                  </button>
                }
              </div>
            </div>
            <Collapse in={openCollapse == "errors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.titleChanges?.errors?.missingTitle &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Title Tags :</div>
                        <div className='content-body'>Some pages are without title tags.
                          {/* <ul>
                            {isArrayValid(seoTitleDetails?.titleChanges?.errors?.missingTitle)?.map((item, i) => {
                              return (
                                <li key={i}><span className='blue'>{item}</span><Link to={item} className='ri-link font-size-14 ms-1' target='_blank' style={{cursor:"pointer"}}></Link></li>
                              );
                            })}
                          </ul> */}
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.errors?.duplicateTitle &&
                      <div className='content-item'>
                        <div className='content-title'>Duplicate Title Tags :</div>
                        <div className='content-body'>
                          <ul>
                            {isArrayValid(seoTitleDetails?.titleChanges?.errors?.duplicateTitle)?.map((item, i) => {
                              return (
                                <li key={i}><span className='blue'>{item}</span><Link to={item} className='ri-link font-size-14 ms-1' target='_blank' style={{ cursor: "pointer" }}></Link></li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.errors?.defaultTitle &&
                      <div className='content-item'>
                        <div className='content-title'>Using Default Titles :</div>
                        <div className='content-body'>{seoTitleDetails?.titleChanges?.errors?.defaultTitle}</div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.errors?.titleNotUpdated &&
                      <div className='content-item'>
                        <div className='content-title'>Using Default Titles :</div>
                        <div className='content-body'>Default Titles has not Updated</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "warnings"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.titleChanges?.warnings?.specialCharacterWar &&
                      <div className='content-item'>
                        <div className='content-title'>Improper use of special characters :</div>
                        <div className='content-body'>
                          Improper
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.warnings?.keywordStuffingWar &&
                      <div className='content-item'>
                        <div className='content-title'>Too many keywords into title tags :</div>
                        <div className='content-body'>
                          <ul>
                            {Object.keys(seoTitleDetails?.titleChanges?.warnings?.keywordStuffingWar).map(key => {
                              return (
                                <li key={key}>
                                  {key} (<strong>{seoTitleDetails?.titleChanges?.warnings?.keywordStuffingWar[key]}</strong>)
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.warnings?.lengthWar &&
                      <div className='content-item'>
                        <div className='content-title'>Overly Long Title Tags :</div>
                        <div className='content-body'>Title tags exceeding 50-60 characters</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={WarningsIcon} alt="warnings" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "suggestions"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.titleChanges?.suggestions?.missingKeywordSug &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Keywords :</div>
                        <div className='content-body'>Add relevant keywords to the title tag for better visibility</div>
                      </div>
                    }
                    {seoTitleDetails?.titleChanges?.suggestions?.stopWordSug &&
                      <div className='content-item'>
                        <div className='content-title'>Using Stop Words Excessively :</div>
                        <div className='content-body'>Excessive Stop Words in Title Tag Found - Trim down excessive stop words in your title tag for improved SEO effectiveness</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={SuggestionIcon} alt="suggestions" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#648ff5' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Meta Discription</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {isArrayValid(seoDetails?.descriptions)?.map((item, i) => {
                      return (
                        <div className='item-list' key={i}>{item?.desc ? item?.desc : '-'} {item?.desc ? <strong>({item?.desc_count ? item?.desc_count : ''})</strong> : ''}</div>
                      );
                    })}
                    {seoTitleDetails?.descChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.descChanges?.errors && Object.keys(seoTitleDetails?.descChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("descerrors")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.descChanges?.errors && Object.keys(seoTitleDetails?.descChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.descChanges?.warnings && Object.keys(seoTitleDetails?.descChanges?.warnings).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("descwarnings")}>
                            <span className='count-text warnings' style={{ '--bgcolor': '#FFECBD', color: '#F9C447' }}>{seoTitleDetails?.descChanges?.warnings && Object.keys(seoTitleDetails?.descChanges?.warnings).length}</span>
                            <img src={WarningsIcon} alt="warnings" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.descChanges?.suggestions && Object.keys(seoTitleDetails?.descChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("descsuggestions")}>
                            <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.descChanges?.suggestions && Object.keys(seoTitleDetails?.descChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.descChanges?.errors && Object.keys(seoTitleDetails?.descChanges?.errors).length == 0 && seoTitleDetails?.descChanges?.warnings && Object.keys(seoTitleDetails?.descChanges?.warnings).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'>
                {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
                  <button className="p-1 text-primary" style={{ border: 0 }} onClick={() => handleEditDesShow(seoDetails?.descriptions)}>
                    <i className="ri-settings-4-fill font-size-16"></i>
                  </button>
                </>}
              </div>
            </div>
            <Collapse in={openCollapse == "descerrors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.descChanges?.errors?.missingDesc &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Meta Descriptions :</div>
                        <div className='content-body'>Missing Meta Descriptions</div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.errors?.duplicateDesc &&
                      <div className='content-item'>
                        <div className='content-title'>Duplicate Meta Descriptions :</div>
                        <div className='content-body'>
                          <ul>
                            {isArrayValid(seoTitleDetails?.descChanges?.errors?.duplicateDesc)?.map((item, i) => {
                              return (
                                <li key={i}><span className='blue'>{item}</span><Link to={item} className='ri-link font-size-14 ms-1' target='_blank' style={{ cursor: "pointer" }}></Link></li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.errors?.defaultDesc &&
                      <div className='content-item'>
                        <div className='content-title'>Using Default Descriptions :</div>
                        <div className='content-body'>{seoTitleDetails?.descChanges?.errors?.defaultDesc}</div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.errors?.descNotUpdated &&
                      <div className='content-item'>
                        <div className='content-title'>Using Default Descriptions :</div>
                        <div className='content-body'>Default Descriptions has not Updated</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "descwarnings"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.descChanges?.warnings?.specialCharacterWar &&
                      <div className='content-item'>
                        <div className='content-title'>Using Special Characters Incorrectly :</div>
                        <div className='content-body'>Improper use of special characters in meta descriptions.</div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.warnings?.keywordStuffingWar &&
                      <div className='content-item'>
                        <div className='content-title'>Keyword Stuffing found into meta descriptions :</div>
                        <div className='content-body'>
                          <ul>
                            {Object.keys(seoTitleDetails?.descChanges?.warnings?.keywordStuffingWar).map(key => {
                              return (
                                <li key={key}>
                                  {key} (<strong>{seoTitleDetails?.descChanges?.warnings?.keywordStuffingWar[key]}</strong>)
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.warnings?.lengthWar &&
                      <div className='content-item'>
                        <div className='content-title'>Overly Long Meta Descriptions :</div>
                        <div className='content-body'>Meta descriptions exceeding 150-160 characters</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={WarningsIcon} alt="warnings" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "descsuggestions"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.descChanges?.suggestions?.missingKeywordSug &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Key Information :</div>
                        <div className='content-body'>Add Relevant keywords in meta descriptions</div>
                      </div>
                    }
                    {seoTitleDetails?.descChanges?.suggestions?.stopWordSug &&
                      <div className='content-item'>
                        <div className='content-title'>Meta Descriptions :</div>
                        <div className='content-body'>Meta Descriptions That Don't Match Page Content</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={SuggestionIcon} alt="suggestions" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#64f5d8' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title' style={{ cursor: "pointer" }}>H* Tags</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {tagsSum}
                    {seoTitleDetails?.hTagsChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.hTagsChanges?.errors && Object.keys(seoTitleDetails?.hTagsChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("tagserrors")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.hTagsChanges?.errors && Object.keys(seoTitleDetails?.hTagsChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.hTagsChanges?.warnings && Object.keys(seoTitleDetails?.hTagsChanges?.warnings).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("tagswarnings")}>
                            <span className='count-text warnings' style={{ '--bgcolor': '#FFECBD', color: '#F9C447' }}>{seoTitleDetails?.hTagsChanges?.warnings && Object.keys(seoTitleDetails?.hTagsChanges?.warnings).length}</span>
                            <img src={WarningsIcon} alt="warnings" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.hTagsChanges?.suggestions && Object.keys(seoTitleDetails?.hTagsChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("tagssuggestions")}>
                            <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.hTagsChanges?.suggestions && Object.keys(seoTitleDetails?.hTagsChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.hTagsChanges?.errors && Object.keys(seoTitleDetails?.hTagsChanges?.errors).length == 0 && seoTitleDetails?.hTagsChanges?.warnings && Object.keys(seoTitleDetails?.hTagsChanges?.warnings).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'>
                {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
                  <button className="p-1 text-primary" style={{ border: 0 }} onClick={handleTagShow}>
                    <i className="ri-settings-4-fill font-size-16"></i>
                  </button>
                </>}
              </div>
            </div>
            <Collapse in={openCollapse == "tagserrors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.hTagsChanges?.errors?.missingH1Tag &&
                      <div className='content-item'>
                        <div className='content-title'>tags :</div>
                        <div className='content-body'>Missing H1 Tags</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "tagswarnings"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.hTagsChanges?.warnings?.headingStrWar &&
                      <div className='content-item'>
                        <div className='content-title'>Inconsistent Heading Structure :</div>
                        <div className='content-body'>
                          <div className="row text-capitalize">
                            <div className="col-md-3">
                              <strong className="mb-1 d-block">Existing structure</strong>
                              <ul>
                                {isArrayValid(seoTitleDetails?.hTagsChanges?.warnings?.headingStrWar?.headingStrCurrentFlow)?.map((item, i) => {
                                  return (
                                    <li key={i}><span>{item}</span></li>
                                  );
                                })}
                              </ul>
                            </div>
                            <div className="col-md-3">
                              <strong className="mb-1 d-block">suggested structure</strong>
                              <ul>
                                {isArrayValid(seoTitleDetails?.hTagsChanges?.warnings?.headingStrWar?.headingStrCorrectFlow)?.map((item, i) => {
                                  return (
                                    <li key={i}><span>{item}</span></li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    }
                    {seoTitleDetails?.hTagsChanges?.warnings?.hTagsMultipleWar &&
                      <div className='content-item'>
                        <div className='content-title'>Overusing Heading Tags :</div>
                        <div className='content-body text-capitalize'>
                          <ul>
                            {isArrayValid(seoTitleDetails?.hTagsChanges?.warnings?.hTagsMultipleWar)?.map((item, i) => {
                              return (
                                <li key={i}>
                                  {Object.keys(item).map(key => {
                                    return (
                                      <span key={key} className="me-3">
                                        {key} (<strong>{item[key]}</strong>)
                                      </span>
                                    );
                                  })}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={WarningsIcon} alt="warnings" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "tagssuggestions"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.hTagsChanges?.suggestions?.descriptiveH1Tags &&
                      <div className='content-item'>
                        <div className='content-title'>Use Descriptive H1 Tags :</div>
                        <div className='content-body'>
                          <ul>
                            {Object.keys(seoTitleDetails?.hTagsChanges?.suggestions?.descriptiveH1Tags).map(key => {
                              return (
                                <li key={key}>
                                  {key} (<strong>{seoTitleDetails?.hTagsChanges?.suggestions?.descriptiveH1Tags[key]}</strong>)
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={SuggestionIcon} alt="suggestions" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#f564a7' }}>
          <div className='title'>Internal linking</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.int_link_count ? seoDetails?.int_link_count : '0'}
            </>}
          </div>
          <div className='action-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' :
              <button className="p-1 text-primary" style={{ border: 0 }} onClick={handleInternalLinkNavigation}>
                <i className="ri-settings-4-fill font-size-16"></i>
              </button>
            }
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#f9c447' }}>
          <div className='title'>Social links</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.social_links_count ? seoDetails?.social_links_count : '0'}
            </>}
          </div>
          <div className='action-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' :
              <button className="p-1 text-primary" style={{ border: 0 }} onClick={handleSocialLinkNavigation}>
                <i className="ri-settings-4-fill font-size-16"></i>
              </button>
            }
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#648ff5' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Canonical</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.canonical ? <span className='blue'>{seoDetails?.canonical}<Link to={seoDetails?.canonical} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link ms-2"></i></Link></span> : '-'}
                    {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
                      {seoTitleDetails?.canonicalChanges && <>
                        <div className='errors-items'>
                          {seoTitleDetails?.canonicalChanges?.errors && Object.keys(seoTitleDetails?.canonicalChanges?.errors).length > 0 ? <>
                            <div className='errors-item' onClick={() => handleCollapse("canonicalerrors")}>
                              <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.canonicalChanges?.errors && Object.keys(seoTitleDetails?.canonicalChanges?.errors).length}</span>
                              <img src={ErrorsIcon} alt="errors" />
                            </div>
                          </> : ''}
                          {seoTitleDetails?.canonicalChanges?.suggestions && Object.keys(seoTitleDetails?.canonicalChanges?.suggestions).length ? <>
                            <div className='errors-item' onClick={() => handleCollapse("canonicalsuggestions")}>
                              <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.canonicalChanges?.suggestions && Object.keys(seoTitleDetails?.canonicalChanges?.suggestions).length}</span>
                              <img src={SuggestionIcon} alt="suggestions" />
                            </div>
                          </> : ''}
                          {seoTitleDetails?.canonicalChanges?.errors && Object.keys(seoTitleDetails?.canonicalChanges?.errors).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                        </div>
                      </>}
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'></div>
            </div>
            <Collapse in={openCollapse == "canonicalerrors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.canonicalChanges?.errors?.incorrectCanonical &&
                      <div className='content-item'>
                        <div className='content-title'>Incorrect Canonicalization :</div>
                        <div className='content-body'>Incorrectly implementing canonical tags.</div>
                      </div>
                    }
                    {seoTitleDetails?.canonicalChanges?.errors?.missCanonical &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Canonical Tags :</div>
                        <div className='content-body'>Pages without canonical tags.</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "canonicalsuggestions"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.canonicalChanges?.suggestions?.regAuditCanonical &&
                      <div className='content-item'>
                        <div className='content-title'>Regularly Audit :</div>
                        <div className='content-body'>Regularly Audit Canonical Tags</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={SuggestionIcon} alt="suggestions" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item accordion optimizations-images' style={{ '--bg-color': '#64f5d8' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Images</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.alt_links?.length ? seoDetails?.alt_links?.length : '0'}
                    {seoTitleDetails?.altLinksChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.altLinksChanges?.errors && Object.keys(seoTitleDetails?.altLinksChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("imagealt")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.altLinksChanges?.errors && Object.keys(seoTitleDetails?.altLinksChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.altLinksChanges?.warnings && Object.keys(seoTitleDetails?.altLinksChanges?.warnings).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("imagesize")}>
                            <span className='count-text warnings' style={{ '--bgcolor': '#FFECBD', color: '#F9C447' }}>{seoTitleDetails?.altLinksChanges?.warnings && Object.keys(seoTitleDetails?.altLinksChanges?.warnings).length}</span>
                            <img src={WarningsIcon} alt="warnings" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.altLinksChanges?.suggestions && Object.keys(seoTitleDetails?.altLinksChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("imagealtlength")}>
                            <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.altLinksChanges?.suggestions && Object.keys(seoTitleDetails?.altLinksChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.altLinksChanges?.errors && Object.keys(seoTitleDetails?.altLinksChanges?.errors).length == 0 && seoTitleDetails?.altLinksChanges?.warnings && Object.keys(seoTitleDetails?.altLinksChanges?.warnings).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'>
                {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
                  <i className="ri-arrow-down-s-line font-size-24" style={{ cursor: "pointer", lineHeight: "1" }} onClick={() => handleCollapse("imagelink")}></i>
                </>}
              </div>
            </div>
          </div>
        </div>
        <Collapse in={openCollapse == "imagealt" ? imageFilterStatus == "imagealt" : openCollapse == "imagesize" ? imageFilterStatus == "imagesize" : openCollapse == "imagealtlength" ? imageFilterStatus == "imagealtlength" : openCollapse == "imagelink" ? imageFilterStatus == "imagelink" : ''} timeout={300}>
          <div className='accordion-body'>
            <div className='card-content-body'>
              <ImagesLinkList
                data={imageFilterList}
                imageFilterStatus={imageFilterStatus}
              />
            </div>
          </div>
        </Collapse>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#f564a7' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Sitemap</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.sitemap ? <ul className='mb-0'>
                      {isArrayValid(seoDetails?.sitemap)?.map((item, i) => {
                        return (
                          <li key={i}><span className='blue'>{item}</span><Link to={item} className='ri-link font-size-14 ms-1' target='_blank' style={{ cursor: "pointer" }}></Link></li>
                        );
                      })}
                    </ul> : '-'}
                    {seoTitleDetails?.sitemapChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.sitemapChanges?.errors && Object.keys(seoTitleDetails?.sitemapChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("sitemaperrors")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.sitemapChanges?.errors && Object.keys(seoTitleDetails?.sitemapChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.sitemapChanges?.suggestions && Object.keys(seoTitleDetails?.sitemapChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("sitemapsuggestions")}>
                            <span className='count-text' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>{seoTitleDetails?.sitemapChanges?.suggestions && Object.keys(seoTitleDetails?.sitemapChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions" />
                          </div>
                        </> : ''}
                        {seoTitleDetails?.sitemapChanges?.errors && Object.keys(seoTitleDetails?.sitemapChanges?.errors).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'></div>
            </div>
            <Collapse in={openCollapse == "sitemaperrors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.sitemapChanges?.errors?.missSitemap &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Sitemap Index :</div>
                        <div className='content-body'>If your website has multiple sitemaps, create an XML sitemap index file to list all the individual sitemaps. This helps search engines discover all your sitemaps.</div>
                      </div>
                    }
                    {seoTitleDetails?.sitemapChanges?.errors?.blockedSitemap &&
                      <div className='content-item'>
                        <div className='content-title'>Blocked Sitemap by Robots.txt :</div>
                        <div className='content-body'>Check if your robots.txt file is blocking search engines from accessing your sitemap. If so, remove the Disallow rule for your sitemap URL.</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
            <Collapse in={openCollapse == "sitemapsuggestions"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.sitemapChanges?.suggestions?.submissionSug &&
                      <div className='content-item'>
                        <div className='content-title'>Sitemap Submission :</div>
                        <div className='content-body'>Sitemap Submission to Search Engines</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={SuggestionIcon} alt="suggestions" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#f9c447' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Schema urls</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.schema_urls ? seoDetails?.schema_urls : '-'}
                    {seoTitleDetails?.schemaChanges && <>
                      <div className='errors-items'>
                        {seoTitleDetails?.schemaChanges?.errors && Object.keys(seoTitleDetails?.schemaChanges?.errors).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("schemaerrors")}>
                            <span className='count-text' style={{ '--bgcolor': '#F8CACD', color: '#F24D6A' }}>{seoTitleDetails?.schemaChanges?.errors && Object.keys(seoTitleDetails?.schemaChanges?.errors).length}</span>
                            <img src={ErrorsIcon} alt="errors" />
                          </div>
                        </> : ''}
                        {/* {seoTitleDetails?.schemaChanges?.warnings && Object.keys(seoTitleDetails?.schemaChanges?.warnings).length > 0 ? <>
                          <div className='errors-item' onClick={() => handleCollapse("imagesize")}>
                            <span className='count-text warnings' style={{'--bgcolor' :'#FFECBD',color:'#F9C447'}}>{seoTitleDetails?.schemaChanges?.warnings && Object.keys(seoTitleDetails?.schemaChanges?.warnings).length}</span>
                            <img src={WarningsIcon} alt="warnings"/>
                          </div>
                        </> : ''}
                        {seoTitleDetails?.schemaChanges?.suggestions && Object.keys(seoTitleDetails?.schemaChanges?.suggestions).length ? <>
                          <div className='errors-item' onClick={() => handleCollapse("imagealtlength")}>
                            <span className='count-text' style={{'--bgcolor' :'#D9D5E0',color:'#2D023D'}}>{seoTitleDetails?.schemaChanges?.suggestions && Object.keys(seoTitleDetails?.schemaChanges?.suggestions).length}</span>
                            <img src={SuggestionIcon} alt="suggestions"/>
                          </div>
                        </> : ''} */}
                        {seoTitleDetails?.schemaChanges?.errors && Object.keys(seoTitleDetails?.schemaChanges?.errors).length == 0 ? <div className='errors-item p-0'><img src={CheckIcon} alt="CheckIcon" /></div> : ''}
                      </div>
                    </>}
                  </>}
                </div>
              </div>
              <div className='action-block'>
              </div>
            </div>
            <Collapse in={openCollapse == "schemaerrors"} timeout={300}>
              <div className='accordion-body'>
                <div className='card-content-body'>
                  <div className='accordion-content'>
                    {seoTitleDetails?.schemaChanges?.errors?.missSchema &&
                      <div className='content-item'>
                        <div className='content-title'>Missing Schema :</div>
                        <div className='content-body'>Missing Schema Markup</div>
                      </div>
                    }
                  </div>
                  <div className='content-icon'>
                    <img src={ErrorsIcon} alt="errors" />
                  </div>
                </div>
              </div>
            </Collapse>
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#648ff5' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>footer links</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.footer_links?.length ? seoDetails?.footer_links?.length : '0'}
                  </>}
                </div>
              </div>
              <div className='action-block'>
                {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
                  <i className="ri-arrow-down-s-line font-size-24" style={{ cursor: "pointer", lineHeight: "1" }} onClick={() => handleCollapse("footerlink")}></i>
                </>}
              </div>
            </div>
          </div>
        </div>
        <Collapse in={openCollapse == "footerlink"} timeout={300}>
          <div className='accordion-body'>
            <div className='card-content-body'>
              <FooterLinkList
                data={seoDetails?.footer_links}
              />
            </div>
          </div>
        </Collapse>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#64f5d8' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Robots</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.robots ? <ul>
                      {isArrayValid(seoDetails?.robots)?.map((item, i) => {
                        return (
                          <li key={i}><span>{item}</span></li>
                        );
                      })}
                    </ul>
                      : '-'}
                  </>}
                </div>
              </div>
              <div className='action-block'> </div>
            </div>
          </div>
        </div>
        <div className='optimizations-item accordion' style={{ '--bg-color': '#f564a7' }}>
          <div className='accordion-item'>
            <div className='title-header'>
              <div className='title'>Robots Tag</div>
              <div className='content-block'>
                <div className='content-item'>
                  {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
                    {seoDetails?.robots_content ? <ul>
                      {isArrayValid(seoDetails?.robots_content)?.map((item, i) => {
                        return (
                          <li key={i}><span>{item}</span></li>
                        );
                      })}
                    </ul>
                      : '-'}
                  </>}
                </div>
              </div>
              <div className='action-block'> </div>
            </div>
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#f9c447' }}>
          <div className='title'>External linking</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.ext_link_count ? seoDetails?.ext_link_count : '0'}
            </>}
          </div>
          <div className='action-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
              <button className="p-1 text-primary" style={{ border: 0 }} onClick={handleExternalLinkNavigation}>
                <i className="ri-settings-4-fill font-size-16"></i>
              </button>
            </>}
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#648ff5' }}>
          <div className='title'>contact links</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.contact_links?.length ? seoDetails?.contact_links?.length : '0'}
            </>}
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>

        <div className='optimizations-item' style={{ '--bg-color': '#64f5d8' }}>
          <div className='title'>links 301</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.links_301?.length ? seoDetails?.links_301?.length : '0'}
            </>}
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>
        {/* <div className='optimizations-item' style={{'--bg-color' : '#b064f5'}}>
          <div className='title'>links 404</div>
          <div className='content-block'>{seoDetails?.links_404?.length ? seoDetails?.links_404?.length : '0'}</div>
          <div className='action-block'>
            <button className='btn btn-secondary btn-sm'>Edit</button>
          </div>
        </div> */}

        <div className='optimizations-item' style={{ '--bg-color': '#f564a7' }}>
          <div className='title'>broken links</div>
          <div className='content-block'>
            <div className='item-list'>
              {seoDetails?.broken_link ? <>{seoDetails?.broken_link} {seoDetails?.broken_code ? <strong>({seoDetails?.broken_code})</strong> : ''}</> : '-'}
            </div>
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#f9c447' }}>
          <div className='title'>index type</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.index_type ? seoDetails?.index_type : '-'}
            </>}
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>
        <div className='optimizations-item' style={{ '--bg-color': '#648ff5' }}>
          <div className='title'>Faq</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.faqs == 1 ? "Yes" : "No"}
            </>}
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>
        {/* <div className='optimizations-item' style={{'--bg-color' : '#648ff5'}}>
          <div className='title'>video count</div>
          <div className='content-block'>{seoDetails?.video_count}</div>
          <div className='action-block'>
          </div>
        </div> */}
        <div className='optimizations-item' style={{ '--bg-color': '#64f5d8' }}>
          <div className='title'>youtub links</div>
          <div className='content-block'>
            {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '-' : <>
              {seoDetails?.yt_links ? seoDetails?.yt_links?.length : '-'}
            </>}
          </div>
          <div className='action-block'>
            {/* <button className='btn btn-secondary btn-sm'>Edit</button> */}
          </div>
        </div>
      </div>
    </>
  )
}

export default OptimizationsDetails
