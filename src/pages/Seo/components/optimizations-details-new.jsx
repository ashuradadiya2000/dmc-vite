import React, { useState } from 'react'
import { Collapse } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { isArrayValid } from '../../../helper';
import SuggestionIcon from "../../../assets/images/suggestion.png"
import FooterLinkList from './pages/FooterLinkList';
import moment from 'moment';
import { AllGoodIcons, ErrorsIcons, SeoEditIcons, WarningIcons } from '../../../components/icons/icons';

const OptimizationsDetailsPage = ({ seoDetails, handleEditShow, handleTagShow, seoTitleDetails, handleEditDesShow, handleInternalShow, handleSocialShow, handleImageShow }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const last_edited_date = localStorage.getItem('last_edited_date');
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

  const SEOCard = ({
    title,
    icon,
    lastEditedDate,
    changes,
    items,
    onEdit,
    onCollapse,
    singleTagLink,
    tagLink,
    tagList,
    answerList,
    singleTagList,
    itemKey = 'title',
  }) => {
    const hasErrors = changes?.errors && Object.keys(changes.errors).length > 0;
    const hasWarnings = changes?.warnings && Object.keys(changes.warnings).length > 0;
    const hasSuggestions = changes?.suggestions && Object.keys(changes.suggestions).length > 0;
    const allGood = !hasErrors && !hasWarnings;

    return (
      <div className='accordion-item'>
        <div className='title-header'>
          <div className='title'>
            <img src={icon} alt="" />
            <strong>{title}</strong>
            {lastEditedDate && (
              <em>Last Edited: {moment(lastEditedDate).format("DD-MM-YYYY")}</em>
            )}
            {changes && (
              <div className='errors-items'>
                {hasErrors && (
                  <div className='errors-item' style={{ '--bgcolor': '#F748501A', color: '#F74850' }}>
                    <ErrorsIcons /> Errors
                  </div>
                )}
                {hasWarnings && (
                  <div className='errors-item' style={{ '--bgcolor': '#FFC0091F', color: '#FFC009' }}>
                    <WarningIcons /> Warning
                  </div>
                )}
                {hasSuggestions && (
                  <div className='errors-item' style={{ '--bgcolor': '#D9D5E0', color: '#2D023D' }}>
                    <img src={SuggestionIcon} alt="suggestions" /> Suggestions
                  </div>
                )}
                {allGood && (
                  <div className='errors-item' style={{ '--bgcolor': '#00BA001A', color: '#00BA00' }} >
                    <AllGoodIcons /> All Good
                  </div>
                )}
              </div>
            )}
          </div>
          <div className='content-item'>
            {items?.length > 0 ? isArrayValid(items)?.map((item, index) => (
              <div key={index} className='input-list'> {item[itemKey] || '-'} </div>
            )) : items ? items : singleTagLink ? <div className='tag-link'> {singleTagLink} <Link target='_blank' to={singleTagLink}><i className="ri-external-link-fill"></i></Link> </div> : tagLink ? isArrayValid(tagLink)?.map((item, index) => (
              <div key={index} className='tag-link'> {item}<Link target='_blank' to={item}><i className="ri-external-link-fill"></i></Link> </div>
            )) :
              tagList ? isArrayValid(tagList)?.map((item, index) => (
                <div key={index} className='tag-item-list'> {item} </div>
              )) : singleTagList ? <div className='tag-item-list'> {singleTagList} </div> : answerList ? answerList : '-'}
            {onEdit &&
              <button className="btn btn-sm btn-primary" onClick={() => onEdit(items)} >
                <SeoEditIcons /> Edit
              </button>
            }
            {onCollapse && <button className="btn btn-sm btn-primary" onClick={onCollapse} >
              <SeoEditIcons /> Edit
            </button>}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className='optimizations-items-list'>
        <SEOCard
          title="Title Tag:"
          icon={require("../../../assets/images/seo-icons/title.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.titleChanges}
          items={seoDetails?.titles}
          itemKey="title"
          onEdit={handleEditShow}
        />
        <SEOCard
          title="Meta Description:"
          icon={require("../../../assets/images/seo-icons/description.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.descChanges}
          items={seoDetails?.descriptions}
          itemKey="desc"
          onEdit={handleEditDesShow}
        />
        <SEOCard
          title="H* Tags:"
          icon={require("../../../assets/images/seo-icons/h-tags.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.hTagsChanges}
          items={tagsSum}
          itemKey="tags"
          onEdit={handleTagShow}
        />
        <SEOCard
          title="Internal linking:"
          icon={require("../../../assets/images/seo-icons/internal.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.int_link_count}
          onEdit={handleInternalShow}
        />
        <SEOCard
          title="Social links:"
          icon={require("../../../assets/images/seo-icons/social.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.social_links_count}
          onEdit={handleSocialShow}
        />
        <SEOCard
          title="Images:"
          icon={require("../../../assets/images/seo-icons/description.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.altLinksChanges}
          items={seoDetails?.alt_links?.length}
          onCollapse={handleImageShow}
        />

        {/* <Collapse in={openCollapse == "imagealt" ? imageFilterStatus == "imagealt" : openCollapse == "imagesize" ? imageFilterStatus == "imagesize" : openCollapse == "imagealtlength" ? imageFilterStatus == "imagealtlength" : openCollapse == "imagelink" ? imageFilterStatus == "imagelink" : ''} timeout={300}>
          <div className='accordion-body'>
            <div className='card-content-body'>
              <ImagesLinkList
                data={imageFilterList}
                imageFilterStatus={imageFilterStatus}
              />
            </div>
          </div>
        </Collapse> */}

        <SEOCard
          title="Canonical:"
          icon={require("../../../assets/images/seo-icons/cononical.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.canonicalChanges}
          singleTagLink={seoDetails?.canonical}
        />
        <SEOCard
          title="Sitemap:"
          icon={require("../../../assets/images/seo-icons/sitemap.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.sitemapChanges}
          tagLink={seoDetails?.sitemap}
        />
        <SEOCard
          title="Robots:"
          icon={require("../../../assets/images/seo-icons/robot.png")}
          lastEditedDate={last_edited_date}
          tagLink={seoDetails?.robots}
        />
        <SEOCard
          title="Schema URLs:"
          icon={require("../../../assets/images/seo-icons/schema.png")}
          lastEditedDate={last_edited_date}
          changes={seoTitleDetails?.schemaChanges}
          items={seoDetails?.schema_urls}
        />

        <SEOCard
          title="Footer Links:"
          icon={require("../../../assets/images/seo-icons/footer-links.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.footer_links?.length}
          onCollapse={() => handleCollapse('footerlink')}
        />
        <Collapse in={openCollapse == "footerlink"} timeout={300}>
          <div className='accordion-body'>
            <div className='card-content-body'>
              <FooterLinkList
                data={seoDetails?.footer_links}
              />
            </div>
          </div>
        </Collapse>

        <SEOCard
          title="Robot Tags:"
          icon={require("../../../assets/images/seo-icons/robot-tags.png")}
          lastEditedDate={last_edited_date}
          tagList={seoDetails?.robots_content}
        />
        <SEOCard
          title="External Linking:"
          icon={require("../../../assets/images/seo-icons/external.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.ext_link_count}
          onEdit={handleExternalLinkNavigation}
        />
        <SEOCard
          title="Contact Links:"
          icon={require("../../../assets/images/seo-icons/contact-links.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.contact_links?.length}
        />
        <SEOCard
          title="Links 301:"
          icon={require("../../../assets/images/seo-icons/links.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.links_301?.length}
        />
        <SEOCard
          title="Broken Links:"
          icon={require("../../../assets/images/seo-icons/broken-link.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.broken_link}
        />
        <SEOCard
          title="Index Type:"
          icon={require("../../../assets/images/seo-icons/index-type.png")}
          lastEditedDate={last_edited_date}
          singleTagList={seoDetails?.index_type}
        />

        <SEOCard
          title="FAQ:"
          icon={require("../../../assets/images/seo-icons/faq.png")}
          lastEditedDate={last_edited_date}
          answerList={seoDetails?.faqs == 1 ? "Yes" : "No"}
        />

        <SEOCard
          title="Youtube Links:"
          icon={require("../../../assets/images/seo-icons/youtube.png")}
          lastEditedDate={last_edited_date}
          items={seoDetails?.yt_links?.length}
        />
      </div>
    </>
  )
}

export default OptimizationsDetailsPage
