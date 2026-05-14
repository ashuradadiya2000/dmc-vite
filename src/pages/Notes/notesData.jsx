import React, { useEffect, useState } from 'react'
import { errorToast, isArrayValid, LoadingMessage } from '../../helper';
import { DeleteProjectComments, GetCommentsPinned, GetProjectComments } from '../../services/agency-dashboard';
import moment from 'moment';
import { DeleteIcon, EditNoteIcon, NotesDeleteIcon, PinNoteIcon } from '../../components/icons/icons';
import { Modal, Spinner } from 'react-bootstrap';
import DeleteModal from '../../components/common-modal/delete-modal';
import { toast } from 'react-toastify';
import AddCommentModal from '../AgencyDashboard/components/comments/add-comments-modal';
import AvatarImg from "../../assets/images/default-avatar.png";
import UpdateCommentModal from '../AgencyDashboard/components/comments/update-comments-modal';
import { CommentMessage } from './data';

const NotesCard = ({ projectId, setShow, show }) => {
  const [commentData, setCommentData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [selectItems, setSelectItems] = useState('');
  const [pinnedLoading, setPinnedLoading] = useState(false);
  const [updateCommentModal, setUpdateCommentModal] = useState(false);
  const [selectItem, setSelectItem] = useState("");

  const handleUpdateShow = (item) => {
    setSelectItem(item);
    setUpdateCommentModal(true);
  }

  const handleUpdateClose = () => {
    setUpdateCommentModal(false);
  }

  const handleShowDelete = (item) => {
    setSelectItems(item);
    setShowDelete(true);
  };

  const handleCloseDelete = () => {
    setShowDelete(false);
  }

  const fetchComment = async () => {
    setCommentData([]);
    try {
      setLoading(true);
      const { data, status } = await GetProjectComments(projectId);
      if (status === 200) {
        if (data?.data?.length > 0) {
          const pinnedData = data?.data?.filter(el => el?.pinned === 1);
          const unPinnedData = data?.data?.filter(el => el?.pinned === 0);
          setCommentData([
            { title: "Pinned Notes", data: pinnedData, },
            { title: "My Notes", data: unPinnedData, },
          ]);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    if (projectId) {
      fetchComment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleAddCommentModalClose = () => {
    setShow(false);
  }

  const handleDeleteNotes = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteProjectComments(selectItems?.id);
      if (status === 200) {
        toast.success(data?.message);
        setCommentData(prev => prev?.filter(item => item?.id !== selectItems?.id));
        setShowDelete(false);
        setSelectItems('');
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };

  const handleNotesPinned = async (el) => {
    try {
      setPinnedLoading(true);
      const { data, status } = await GetCommentsPinned(el?.id);
      if (status === 200) {
        toast.success(data?.message);
        fetchComment();
      }
      setPinnedLoading(false);
    } catch (error) {
      setPinnedLoading(false);
    }
  };
  return (
    <>
      <div className="comment-wrapper-block">
        {loading ? <LoadingMessage className="page-loading" /> : commentData?.length > 0 ?
          <>
            {isArrayValid(commentData)?.map((item) => {
              return (
                item?.data?.length > 0 && <div className='commented-card-item'>
                  <h5 className='mb-3'>{item?.title ?? ''}</h5>
                  <div className='row g-3'>
                    {isArrayValid(item?.data)?.map((el) => {
                      const user = el?.commented_user ?? {};
                      return (
                        <div key={el?.id} className="col-sm-6 col-lg-4 col-xxl-3" style={{ "--bg-color": el?.color_code + '1a', "--color": el?.color_code }}>
                          <div className="comment-chart-item">
                            <div className='comment-header-section'>
                              <div className="comment-user-image">
                                <div className='user-image'>
                                  <img src={user?.profile_url ? user?.profile_url : AvatarImg} alt="" /></div>
                                <div>
                                  <div className='user-name'>{user?.first_name} {user?.last_name}</div>
                                  <div className='user-email'>{user?.email}</div>
                                </div>
                              </div>
                              {el?.pinned === 1 && <div className='pinned-icons'><PinNoteIcon /></div>}
                              <div className="dropdown commented-dropdown-menu">
                                <button className="dropdown-toggle" style={{ border: 0 }} type="button" id={el?.id} data-bs-toggle="dropdown" aria-expanded="false">
                                  <i className="ri-more-2-fill font-size-16"></i>
                                </button>
                                <ul className="dropdown-menu" aria-labelledby={el?.id}>
                                  <li className="dropdown-item" onClick={() => handleUpdateShow(el)}>
                                    <EditNoteIcon />Edit note
                                  </li>
                                  <li className="dropdown-item" disabled={pinnedLoading} onClick={() => handleNotesPinned(el)}>
                                    <PinNoteIcon />{el?.pinned === 1 ? 'Unpin' : 'Pin'} note {pinnedLoading && <Spinner animation="border" variant="secondary" size="sm" />}
                                  </li>
                                  {/* <li className="dropdown-item" onClick={() => handleShowDelete(el)}>
                                    <CollaboratorsIcon />Invite collaborators
                                  </li>
                                  <li className="dropdown-item" onClick={() => handleShowDelete(el)}>
                                    <ArchiveNoteIcon />Archive Note
                                  </li>
                                  <li className="dropdown-item" onClick={() => handleShowDelete(el)}>
                                    <NotesColorIcon />Change color
                                  </li> */}
                                  <li className="dropdown-item text-danger" onClick={() => handleShowDelete(el)}>
                                    <NotesDeleteIcon />Delete note
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <CommentMessage comment={el?.comment} onClick={() => handleUpdateShow(el)} maxLength={100} />
                            <div className='comment-date'>
                              {el?.created_at ? <div className="date-author-name">{moment(el?.created_at).format("DD MMM YYYY")}<br />{moment(el?.created_at).format("h:mm A")}</div> : ''}
                              {el?.is_important ? <div className='btn btn-important btn-sm'>Important</div> : ''}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </> : <div className='google-loading page-loading'>No Data Found </div>}
      </div>
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Comment'
        btnComponent={<button type="button" onClick={handleDeleteNotes} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="add-note-modal agency-overview-modal" size='lg' show={show} onHide={handleAddCommentModalClose} centered>
        <>
          <AddCommentModal item={{ id: projectId }} handleClose={handleAddCommentModalClose} fetchComment={fetchComment} />
        </>
      </Modal>
      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="add-note-modal agency-overview-modal add-note-modal" size='lg' show={updateCommentModal} onHide={handleUpdateClose} centered>
        <>
          <UpdateCommentModal item={selectItem} handleClose={handleUpdateClose} fetchComment={fetchComment} />
        </>
      </Modal>
    </>
  )
}

export default NotesCard