import React, { useState } from 'react';
import ErrorsIcon from "../../../../../assets/images/errors.png";
import WarningsIcon from "../../../../../assets/images/warnings.png";
import SuggestionIcon from "../../../../../assets/images/suggestion.png";
import CompletedIcon from "../../../../../assets/images/completed.png";
import { Spinner } from 'react-bootstrap';

const Suggestionist = ({ suggestedList, callback, setTitleStatus, titleStatus, loadingList }) => {
  const suggestion_status = localStorage.getItem("suggestion_status")
  const [status, setStatus] = useState(suggestion_status ?? 'all');

  const handleSeoFilter = (value) => {
    setTitleStatus('');
    if (value) {
      callback(value);
    }
    localStorage.setItem("suggestion_status", value);
    setStatus(value);
  };

  const errorList = suggestedList?.errors || [];
  const warningList = suggestedList?.warnings || [];
  const suggestionList = suggestedList?.suggestions || [];

  return (
    <>
      {status !== "error" && status !== "suggestion" && status !== "warning" && status !== "completed" &&
        <h6 className='mb-3 mb-md-4'>Total Page Crawled : <strong>{loadingList ? <Spinner animation="grow" size="sm" /> : suggestedList?.totalPageCrawled}</strong></h6>
      }
      {status === "error" || status === "warning" || status === "suggestion" || status === "completed" ?
        <ul className='seo-status-link'>
          <li className={status === "all" ? 'active' : ''} onClick={() => handleSeoFilter("all")}>All</li>
          <li className={status === "error" ? 'active' : ''} onClick={() => handleSeoFilter("error")}>Errors</li>
          <li className={status === "warning" ? 'active' : ''} onClick={() => handleSeoFilter("warning")}>Warnings</li>
          <li className={status === "suggestion" ? 'active' : ''} onClick={() => handleSeoFilter("suggestion")}>Suggestions</li>
          <li className={status === "completed" ? 'active' : ''} onClick={() => handleSeoFilter("completed")}>Optimized Links</li>
        </ul>
        : ''}
      <div className='row mb-4 g-4'>
        {status !== "suggestion" && status !== "warning" && status !== "completed" &&
          <div className={status === "all" ? 'col-sm-6 col-md' : 'col'}>
            <div className='errors-item-list' onClick={() => handleSeoFilter("error")} style={{ "--bg-gradient": '105deg, #f94242 0%, #FFA7B6 100%', "--color": "#f94242" }}>
              <div className='icons'>
                <img src={ErrorsIcon} alt="errors" />
              </div>
              <h4>{loadingList ? <Spinner animation="grow" size="sm" /> : suggestedList?.errorsCount} <span>Errors Found</span></h4>
              <img src={ErrorsIcon} alt="errors" className='bg-image' />
            </div>
          </div>
        }
        {status !== "error" && status !== "suggestion" && status !== "completed" &&
          <div className={status === "all" ? 'col-sm-6 col-md' : 'col'}>
            <div className='errors-item-list' onClick={() => handleSeoFilter("warning")} style={{ "--bg-gradient": '105deg, #FF9B31 0%, #ffe7b4 100%', "--color": "#FF9B31" }}>
              <div className='icons'>
                <img src={WarningsIcon} alt="warnings" />
              </div>
              <h4>{loadingList ? <Spinner animation="grow" size="sm" /> : suggestedList?.warningCount} <span>Warnings Found </span></h4>
              <img src={WarningsIcon} alt="warnings" className='bg-image' />
            </div>
          </div>
        }
        {status !== "error" && status !== "warning" && status !== "completed" &&
          <div className={status === "all" ? 'col-sm-6 col-md' : 'col'}>
            <div className='errors-item-list' onClick={() => handleSeoFilter("suggestion")} style={{ "--bg-gradient": '105deg, #7536aa 0%, #f6d6fc 100%', "--color": "#7536aa" }}>
              <div className='icons'>
                <img src={SuggestionIcon} alt="suggestions" />
              </div>
              <h4>{loadingList ? <Spinner animation="grow" size="sm" /> : suggestedList?.suggestionsCount} <span>Suggestions Found</span></h4>
              <img src={SuggestionIcon} alt="suggestions" className='bg-image' />
            </div>
          </div>
        }
        {status !== "error" && status !== "suggestion" && status !== "warning" &&
          <div className={status === "all" ? 'col-sm-6 col-md' : 'col'}>
            <div className='errors-item-list' onClick={() => handleSeoFilter("completed")} style={{ "--bg-gradient": '105deg, #5ec86a 0%, #bafec2 100%', "--color": "#5ec86a" }}>
              <div className='icons'>
                <img src={CompletedIcon} alt="completed" />
              </div>
              <h4> {loadingList ? <Spinner animation="grow" size="sm" /> : suggestedList?.completedCount} <span>Optimized Links</span></h4>
              <img src={CompletedIcon} alt="completed" className='bg-image' />
            </div>
          </div>
        }
      </div>
      {status === "error" &&
        <ul className='suggested-list-items' style={{ '--bgcolor': '#f6e2e5', color: '#f94242' }}>
          {errorList?.missTitleErrorSum ? <li className={titleStatus === 'misstitle' ? 'is_active' : ''} onClick={() => setTitleStatus("misstitle")}><strong>{errorList?.missTitleErrorSum}</strong> Missing Title <span>(comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.dupTitleErrorSum ? <li className={titleStatus === 'duptitle' ? 'is_active' : ''} onClick={() => setTitleStatus("duptitle")}><strong>{errorList?.dupTitleErrorSum}</strong> Duplicate Title <span> (Comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.defaultTitleErrorSum ? <li className={titleStatus === 'defaulttitle' ? 'is_active' : ''} onClick={() => setTitleStatus("defaulttitle")}><strong>{errorList?.defaultTitleErrorSum}</strong> Default Title <span> (Comes under Title tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.missDescErrorSum ? <li className={titleStatus === 'missdesc' ? 'is_active' : ''} onClick={() => setTitleStatus("missdesc")}><strong>{errorList?.missDescErrorSum}</strong>  Missing Descriptions <span>(Comes under Description Tag) </span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.dupDescErrorSum ? <li className={titleStatus === 'dupdesc' ? 'is_active' : ''} onClick={() => setTitleStatus("dupdesc")}><strong>{errorList?.dupDescErrorSum}</strong> Duplicate Descriptions <span>(Comes under Description Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.defaultDescErrorSum ? <li className={titleStatus === 'defaultdesc' ? 'is_active' : ''} onClick={() => setTitleStatus("defaultdesc")}><strong>{errorList?.defaultDescErrorSum}</strong> Default Descriptions <span>(Comes under Description Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.missH1ErrorSum ? <li className={titleStatus === 'missh1' ? 'is_active' : ''} onClick={() => setTitleStatus("missh1")}><strong>{errorList?.missH1ErrorSum}</strong> Missing H1 Tags <span>(Comes under Heading Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.missCanonicalErrorSum ? <li className={titleStatus === 'misscanonical' ? 'is_active' : ''} onClick={() => setTitleStatus("misscanonical")}><strong>{errorList?.missCanonicalErrorSum}</strong> Missing Canonical Tags <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.inCanonicalErrorSum ? <li className={titleStatus === 'incanonical' ? 'is_active' : ''} onClick={() => setTitleStatus("incanonical")}><strong>{errorList?.inCanonicalErrorSum}</strong> Incorrect Implementation <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.atlLinkTextErrorSum ? <li className={titleStatus === 'atllinktext' ? 'is_active' : ''} onClick={() => setTitleStatus("atllinktext")}><strong>{errorList?.atlLinkTextErrorSum}</strong> Missing Alt Text for Images <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.missSitemapErrorSum ? <li className={titleStatus === 'misssitemap' ? 'is_active' : ''} onClick={() => setTitleStatus("misssitemap")}><strong>{errorList?.missSitemapErrorSum}</strong> Missing XML Sitemap <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.blockedSitemapErrorSum ? <li className={titleStatus === 'blockedsitemap' ? 'is_active' : ''} onClick={() => setTitleStatus("blockedsitemap")}><strong>{errorList?.blockedSitemapErrorSum}</strong> Missing Robots.txt File or Incorrectly Configured <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.missSchemaErrorSum ? <li className={titleStatus === 'missschema' ? 'is_active' : ''} onClick={() => setTitleStatus("missschema")}><strong>{errorList?.missSchemaErrorSum}</strong> Missing Schema Markup <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.titleNotUpdatedErrorSum ? <li className={titleStatus === 'titlenot' ? 'is_active' : ''} onClick={() => setTitleStatus("titlenot")}><strong>{errorList?.titleNotUpdatedErrorSum}</strong> Default Titles has not Updated <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.descNotUpdatedErrorSum ? <li className={titleStatus === 'descnot' ? 'is_active' : ''} onClick={() => setTitleStatus("descnot")}><strong>{errorList?.descNotUpdatedErrorSum}</strong> Default desc has not Updated <i className="ri-external-link-line"></i></li> : ''}
          {errorList?.brokenLinkErrorSum ? <li className={titleStatus === 'brokenlink' ? 'is_active' : ''} onClick={() => setTitleStatus("brokenlink")}><strong>{errorList?.brokenLinkErrorSum}</strong> Broken link <i className="ri-external-link-line"></i></li> : ''}
        </ul>
      }
      {status === "warning" &&
        <ul className='suggested-list-items' style={{ '--bgcolor': '#FFECBD', color: '#FF9B31' }}>
          {warningList?.specialCharTitleWarSum ? <li className={titleStatus === 'specialchartile' ? 'is_active' : ''} onClick={() => setTitleStatus("specialchartile")}><strong>{warningList?.specialCharTitleWarSum}</strong> Improper use of special characters <span>(comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.keyStuffTitleWarSum ? <li className={titleStatus === 'keystufftile' ? 'is_active' : ''} onClick={() => setTitleStatus("keystufftile")}><strong>{warningList?.keyStuffTitleWarSum}</strong> Keyword Stuffing found into meta title. <span> (comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.lengthTitleWarSum ? <li className={titleStatus === 'lengthtitle' ? 'is_active' : ''} onClick={() => setTitleStatus("lengthtitle")}><strong>{warningList?.lengthTitleWarSum}</strong> Default Title <span> (Comes under Title tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.specialCharDescWarSum ? <li className={titleStatus === 'specialchardesc' ? 'is_active' : ''} onClick={() => setTitleStatus("specialchardesc")}><strong>{warningList?.specialCharDescWarSum}</strong>  Missing Descriptions <span>(Comes under Description Tag) </span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.keyStuffDescWarSum ? <li className={titleStatus === 'keystuffDesc' ? 'is_active' : ''} onClick={() => setTitleStatus("keystuffDesc")}><strong>{warningList?.keyStuffDescWarSum}</strong> Keyword Stuffing found into meta descriptions <span>(Comes under Description Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.lengthDescWarSum ? <li className={titleStatus === 'lengthdesc' ? 'is_active' : ''} onClick={() => setTitleStatus("lengthdesc")}><strong>{warningList?.lengthDescWarSum}</strong>Meta descriptions exceeding 150-160 characters <span>(Comes under Description Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.headingSrtH1WarSum ? <li className={titleStatus === 'headingsrtH1' ? 'is_active' : ''} onClick={() => setTitleStatus("headingsrtH1")}><strong>{warningList?.headingSrtH1WarSum}</strong> Missing H1 Tags <span>(Comes under Heading Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.hTagsMultipleWarSum ? <li className={titleStatus === 'hTagsmultiple' ? 'is_active' : ''} onClick={() => setTitleStatus("hTagsmultiple")}><strong>{warningList?.hTagsMultipleWarSum}</strong> Multiple H1 Tags <span>(Comes under Heading Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {warningList?.altSizeWarSum ? <li className={titleStatus === 'altsize' ? 'is_active' : ''} onClick={() => setTitleStatus("altsize")}><strong>{warningList?.altSizeWarSum}</strong> Large image file sizes <i className="ri-external-link-line"></i></li> : ''}
        </ul>
      }

      {status === "suggestion" &&
        <ul className='suggested-list-items' style={{ '--bgcolor': '#f6d6fc', color: '#7536aa' }}>
          {suggestionList?.missKeyTitleSugSum ? <li className={titleStatus === 'missKey' ? 'is_active' : ''} onClick={() => setTitleStatus("missKey")}><strong>{suggestionList?.missKeyTitleSugSum}</strong> Missing Keywords <span>(comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.stopWordTitleSugSum ? <li className={titleStatus === 'stopWord' ? 'is_active' : ''} onClick={() => setTitleStatus("stopWord")}><strong>{suggestionList?.stopWordTitleSugSum}</strong> Excessive Stop Words in Title Tag <span> (Comes under Title Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.missKeyDescSugSum ? <li className={titleStatus === 'misskeydesc' ? 'is_active' : ''} onClick={() => setTitleStatus("misskeydesc")}><strong>{suggestionList?.missKeyDescSugSum}</strong> Missing Keywords Descriptions <span> (Comes under Description Tag)</span> <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.descriptiveH1SugSum ? <li className={titleStatus === 'descriptiveH1' ? 'is_active' : ''} onClick={() => setTitleStatus("descriptiveH1")}><strong>{suggestionList?.descriptiveH1SugSum}</strong>Use Descriptive H1 Tags <span>(Comes under Heading Tag) </span> <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.regAuditCanonicalSugSum ? <li className={titleStatus === 'regauditcanonical' ? 'is_active' : ''} onClick={() => setTitleStatus("regauditcanonical")}><strong>{suggestionList?.regAuditCanonicalSugSum}</strong>Regularly Audit Canonical Tags <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.altTextLenSugSum ? <li className={titleStatus === 'alttextlen' ? 'is_active' : ''} onClick={() => setTitleStatus("alttextlen")}><strong>{suggestionList?.altTextLenSugSum}</strong>Alt Tag Length <i className="ri-external-link-line"></i></li> : ''}
          {suggestionList?.submissionSugSum ? <li className={titleStatus === 'submission' ? 'is_active' : ''} onClick={() => setTitleStatus("submission")}><strong>{suggestionList?.submissionSugSum}</strong>Sitemap Submission to Search Engines <i className="ri-external-link-line"></i></li> : ''}
        </ul>
      }
    </>
  )
}

export default Suggestionist
