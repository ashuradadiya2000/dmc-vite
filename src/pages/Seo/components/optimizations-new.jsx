import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap';
import AssignTaskModal from './assign-task-modal';
import { TargetedDeleteKeyword, getSeoDetails } from '../../../services/seo';
import { toast } from 'react-toastify';
import { Link, useParams } from 'react-router-dom';
import { errorToast, isArrayValid, LoadingMessage } from '../../../helper';
import EditTitleModal from './title-modal';
import TagsModal from './tags-modal';
import EditDescModal from './desc-modal';
import DeleteModal from '../../../components/common-modal/delete-modal';
import OptimizationsDetailsPage from './optimizations-details-new';
import moment from 'moment';
import InternalLinkingNew from './pages/InternalLinking/index_new';
import SocialLinkingNew from './pages/SocialLinking/index_new';
import ImagesLinkListNew from './pages/ImagesList/index_new';

const OptimizationsPage = () => {
  const { id } = useParams();
  const [seoDetails, setSeoDetails] = useState([]);
  const [seoTitleDetails, setSeoTitleDetails] = useState([]);
  const [assignShow, setAssignShow] = useState(false);
  const [editShow, setEditShow] = useState(false);
  const [editDescShow, setEditDescShow] = useState(false);
  const [tagModalShow, setTagModalShow] = useState(false);
  const [internalModalShow, setInternalModalShow] = useState(false);
  const [socialModalShow, setSocialModalShow] = useState(false);
  const [imageModalShow, setImageModalShow] = useState(false);
  const [selectKeywordId, setSelectKeywordId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const optimizations_id = localStorage.getItem('optimizations_id');
  const optimizations_url = localStorage.getItem('optimizations_url') && atob(localStorage.getItem('optimizations_url'));
  const last_edited_date = localStorage.getItem('last_edited_date');

  const handleAssignClose = () => setAssignShow(false);

  const handleEditClose = () => setEditShow(false);
  const handleEditShow = () => setEditShow(true);

  const handleEditDesClose = () => setEditDescShow(false);
  const handleEditDesShow = () => setEditDescShow(true);

  const handleTagClose = () => setTagModalShow(false);
  const handleTagShow = () => setTagModalShow(true);

  const handleInternalClose = () => setInternalModalShow(false);
  const handleInternalShow = () => setInternalModalShow(true);

  const handleSocialClose = () => setSocialModalShow(false);
  const handleSocialShow = () => setSocialModalShow(true);

  const handleImageClose = () => setImageModalShow(false);
  const handleImageShow = () => setImageModalShow(true);

  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setSelectKeywordId(id);
    setShowDelete(true);
  };

  useEffect(() => {
    FetchSeoDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const FetchSeoDetails = async () => {
    try {
      const { data, status } = await getSeoDetails(optimizations_id);
      if (status === 200) {
        setSeoDetails(data?.data?.onPageSeoDetail);
        setSeoTitleDetails(data?.data)
      }
    } catch (error) {
      
      errorToast(error);
    }
  };

  const SuggestedKeywordDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await TargetedDeleteKeyword(selectKeywordId);
      if (status === 200) {
        setShowDelete(false);
        await FetchSeoDetails();
        toast.success(data?.message);
      }
      setIsLoading(false);
    } catch (error) {
      
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };

  return (
    <>
      <div className='optimizations-wrapper'>
        <h4 className="g-title me-0 mb-3">On-Page Optimisation</h4>
        <div className="breadcrumb">
          <li><Link to="/project">Dashboard</Link></li>
          <li><Link to={window.location.href}>SEO</Link></li>
          <li><Link to={`/project/${id}/on-page-seo`}>On-Page</Link></li>
          <li><Link to={window.location.href}>Details</Link></li>
          <li><span className="word-wrap">{optimizations_url ? <>{optimizations_url}</> : ''}</span></li>
        </div>
        {seoDetails?.length == 0 ? <LoadingMessage className="page-loading" /> : <>
          {seoTitleDetails?.brokenLinkChanges?.errors?.brokenLink ? '' : <>
            {seoDetails?.defaultKeywords?.length > 0 || seoDetails?.targeted_keywords?.length > 0 ? <div className="keyword-items">
              <div className="item-title">Suggested Keywords</div>
              <ul className='keyword-tags-list item-content'>
                {isArrayValid(seoDetails?.defaultKeywords)?.map((item, i) => {
                  return (
                    <li key={i}>{item?.keyword}</li>
                  );
                })}
                {isArrayValid(seoDetails?.targeted_keywords)?.map((item, i) => {
                  return (
                    <li key={i} className="bg-primary">{item?.targeted_keyword} <span className='close-icon ri-close-fill' onClick={() => handleShowDelete(item?.id)}></span></li>
                  );
                })}
              </ul>
            </div> : ''}
          </>}
          <OptimizationsDetailsPage
            seoDetails={seoDetails}
            seoTitleDetails={seoTitleDetails}
            handleEditShow={handleEditShow}
            handleTagShow={handleTagShow}
            handleEditDesShow={handleEditDesShow}
            handleInternalShow={handleInternalShow}
            handleSocialShow={handleSocialShow}
            handleImageShow={handleImageShow}
          />
        </>}
      </div>
      <Modal show={assignShow} onHide={handleAssignClose} centered className='assign-task-modal'>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Assign Task</h5>
            <button type="button" className="btn-close" onClick={handleAssignClose} ></button>
          </div>
          <AssignTaskModal
            handleAssignClose={handleAssignClose}
          />
        </>
      </Modal>
      <Modal show={editShow} onHide={handleEditClose} centered className='assign-task-modal' size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">title tag {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleEditClose} ></button>
          </div>
          <EditTitleModal
            setEditShow={setEditShow}
            handleEditClose={handleEditClose}
            titleId={seoDetails?.id}
          />
        </>
      </Modal>
      <Modal show={editDescShow} onHide={handleEditDesClose} centered className='assign-task-modal' size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">Meta Discription {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleEditDesClose} ></button>
          </div>
          <EditDescModal
            setEditDescShow={setEditDescShow}
            handleEditDesClose={handleEditDesClose}
            titleId={seoDetails?.id}
          />
        </>
      </Modal>
      <Modal scrollable={true} show={tagModalShow} onHide={handleTagClose} className='assign-task-modal' centered size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">H* Tags {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleTagClose} ></button>
          </div>
          <TagsModal
            seoDetails={seoDetails}
          />
        </>
      </Modal>
      <Modal scrollable={true} show={internalModalShow} onHide={handleInternalClose} className='assign-task-modal' centered size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">Internal Linking {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleInternalClose} ></button>
          </div>
          <InternalLinkingNew
            titleId={seoDetails?.id}
          />
        </>
      </Modal>
      <Modal show={socialModalShow} onHide={handleSocialClose} className='assign-task-modal' centered size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">Social Links {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleSocialClose} ></button>
          </div>
          <SocialLinkingNew
            titleId={seoDetails?.id}
          />
        </>
      </Modal>
      <Modal show={imageModalShow} onHide={handleImageClose} className='assign-task-modal' centered size="lg">
        <>
          <div className="modal-header">
            <h5 className="modal-title">Images {last_edited_date && <em>(Last Edited: {moment(last_edited_date).format("DD MMM YYYY")})</em>}</h5>
            <button type="button" className="btn-close" onClick={handleImageClose} ></button>
          </div>
          <ImagesLinkListNew
            data={seoDetails?.alt_links}
            titleId={seoDetails?.id}
          />
        </>
      </Modal>
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='keyword'
        btnComponent={<button type="button" onClick={SuggestedKeywordDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default OptimizationsPage
