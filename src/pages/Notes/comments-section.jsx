import React, { useEffect, useState } from 'react'
import { BreadcrumbList, errorToast, isArrayValid, LoadingMessage, textCapitalize, UrlTooltip } from '../../helper';
import { DeleteProjectComments, GetComments, GetCommentsPinned } from '../../services/agency-dashboard';
import moment from 'moment';
import { ArchiveNoteIcon, CollaboratorsIcon, CreateDuplicateIcon, EditNoteIcon, MarkeImportantIcon, MarkeNotImportantIcon, NotesColorIcon, NotesDeleteIcon, NotesTitleIcons, PinNoteIcon, RemindersIcon, SettingIcon, UnPinNoteIcon } from '../../components/icons/icons';
import { Modal, Spinner } from 'react-bootstrap';
import DeleteModal from '../../components/common-modal/delete-modal';
import { toast } from 'react-toastify';
import AddCommentModal from '../AgencyDashboard/components/comments/add-comments-modal';
import PageTopheader from '../../components/connection-card/top-header';
import { CommentMessage, GridItems, tabItems } from './data';
import AvatarImg from "../../assets/images/default-avatar.png";
import UpdateCommentModal from '../AgencyDashboard/components/comments/update-comments-modal';
import ToolTipCustom from '../../components/tooltip';

const NotesDashboard = ({ projectId }) => {
  const [commentData, setCommentData] = useState([]);
  const [addCommentModal, setAddCommentModal] = useState(false);
  const [updateCommentModal, setUpdateCommentModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [pinnedLoading, setPinnedLoading] = useState(null);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [selectItems, setSelectItems] = useState('');
  const [selectTab, setSelectTab] = useState('my_note');
  const [selectedView, setSelectedView] = useState('grid');
  const [selectItem, setSelectItem] = useState("");

  const handleUpdateShow = (item, key) => {
    setSelectItem({ ...item, key: key });
    setUpdateCommentModal(true);
  }

  const handleUpdateClose = () => {
    setUpdateCommentModal(false);
  }

  const handleAddShow = () => {
    setAddCommentModal(true);
  }

  const handleAddClose = () => {
    setAddCommentModal(false);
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
      const { data, status } = await GetComments(selectTab);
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
    if (selectTab) {
      fetchComment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectTab]);

  const handleDeleteNotes = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteProjectComments(selectItems?.id);
      if (status === 200) {
        toast.success(data?.message);
        fetchComment();
        setShowDelete(false);
        setSelectItems('');
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };

  const handleNotesPinned = async (el, ind) => {
    try {
      setPinnedLoading(ind);
      const { data, status } = await GetCommentsPinned(el?.id);
      if (status === 200) {
        toast.success(data?.message);
        fetchComment();
      }
      setPinnedLoading(null);
    } catch (error) {
      setPinnedLoading(null);
    }
  };

  const NoteCardFooter = (el) => {
    const obj = el?.item
    return (
      <>
        <div className={selectedView === 'grid' ? 'me-auto' : 'ms-auto'}>
          {selectedView === 'grid' && <UrlTooltip value={obj?.url} title={obj?.title} />}
          {obj?.created_at ? <div className="date-author-name">{moment(obj?.created_at).format("DD MMM YYYY [at] h:mm A")}</div> : ''}
        </div>
        <div className='icons-list-hover'>
          <ToolTipCustom className="icons-item" values="Change Color" icons={<div onClick={() => handleUpdateShow(obj, 'color')}><NotesColorIcon /></div>} />
          <ToolTipCustom className="icons-item" values="Reminders" icons={<RemindersIcon />} />
          <ToolTipCustom className="icons-item" values="Archived Notes" icons={<ArchiveNoteIcon />} />
          {selectedView === 'list' ? <>
            <ToolTipCustom className="icons-item" values="Marks as not-important" icons={<MarkeNotImportantIcon />} />
            <ToolTipCustom className="icons-item" values="Create duplicate" icons={<CreateDuplicateIcon />} />
            <ToolTipCustom className="icons-item" values="Invite collaborators" icons={<CollaboratorsIcon />} />
          </> : ''}
          <ToolTipCustom className="icons-item" values={`${obj?.pinned === 1 ? 'Unpin' : 'Pin'} note`}
            icons={<div onClick={() => handleNotesPinned(obj, obj?.id)}> {pinnedLoading === obj?.id ? <Spinner animation="border" variant="secondary" size="sm" /> : obj?.pinned === 1 ? <UnPinNoteIcon /> : <PinNoteIcon />} </div>
            } />
          {selectedView === 'list' ? <>
            <ToolTipCustom className="icons-item" values="Edit note" icons={<div onClick={() => handleUpdateShow(obj)}><EditNoteIcon /></div>} />
            <ToolTipCustom className="icons-item" values="Delete note" icons={<div onClick={() => handleShowDelete(obj)}><NotesDeleteIcon /></div>} />
          </> :
            <div className="dropdown commented-dropdown-menu">
              <button className="dropdown-toggle" style={{ border: 0 }} type="button" id={obj?.id} data-bs-toggle="dropdown" aria-expanded="false">
                <i className="ri-more-2-fill font-size-16"></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby={obj?.id}>
                <li className="dropdown-item" onClick={() => handleUpdateShow(obj)}>
                  <EditNoteIcon />Edit note
                </li>
                <li className="dropdown-item text-danger">
                  <NotesDeleteIcon />Delete note
                </li>
              </ul>
            </div>
          }
        </div>
      </>
    )
  }
  return (
    <>
      <div className="comment-wrapper-block">
        <div className='title-list-block mb-2'>
          <BreadcrumbList
            className='mb-0'
            pageName="Notes"
          />
        </div>
        <PageTopheader
          bgColor="90deg, #2D023D 0%, #540B94 100%"
          pageName={<><NotesTitleIcons /><h5><strong>Manage Notes</strong></h5></>}
        />
        <div className='title-list-block mb-4'>
          <ul className='comment-tab-list me-auto'>
            {isArrayValid(tabItems)?.map(item => (
              <li key={item?.key} className={selectTab === item?.key ? 'active' : ''} onClick={() => setSelectTab(item?.key)} >
                {item?.label}
              </li>
            ))}
          </ul>
          <ul className='comment-view-list'>
            {isArrayValid(GridItems)?.map(item => (
              <li key={item?.key} className={selectedView === item?.key ? 'active' : ''} onClick={() => setSelectedView(item?.key)} title={textCapitalize(item?.key)}>
                {item?.icons}
              </li>
            ))}
          </ul>
          <div className="dropdown commented-dropdown-menu">
            <button className="dropdown-toggle" style={{ border: 0 }} type="button" id="note-setting" data-bs-toggle="dropdown" aria-expanded="false">
              <SettingIcon />
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="note-setting">
              <li className="dropdown-item"> <ArchiveNoteIcon />Archived Notes </li>
              <li className="dropdown-item"> <RemindersIcon />Reminders </li>
              <li className="dropdown-item text-danger"> <NotesDeleteIcon />Trash </li>
            </ul>
          </div>
          <button className='btn btn-sm btn-primary gap-2' onClick={handleAddShow}><i className="ri-add-line align-middle font-size-18"></i> Add Notes</button>
        </div>
        {loading ? <LoadingMessage className="page-loading" /> : commentData?.length > 0 ?
          <>
            {isArrayValid(commentData)?.map((item) => {
              return (
                item?.data?.length > 0 && <div className="commented-card-item">
                  <h5 className='mb-3'>{item?.title ?? ''}</h5>
                  <div className='row g-3'>
                    {isArrayValid(item?.data)?.map((el) => {
                      const user = el?.commented_user ?? {};
                      return (
                        <div key={el?.id} className={selectedView === 'list' ? "col-12" : "col-sm-6 col-lg-4 col-xxl-3"} style={{ "--bg-color": el?.color_code + '1a', "--color": el?.color_code }}>
                          <div className={`comment-chart-item ${selectedView}`}>
                            <div className='comment-header-section'>
                              <div className={`comment-user-image ${selectedView === 'grid' ? 'me-auto' : ''}`}>
                                <div className='user-image'>
                                  <img src={user?.profile_url ? user?.profile_url : AvatarImg} alt="" />
                                </div>
                                <div className={`name-email-block ${el?.is_important ? 'sort-name' : ''}`}>
                                  <div className='user-name'>{user?.first_name} {user?.last_name}</div>
                                  <div className='user-email' title={user?.email}> <strong>{user?.email}</strong></div>
                                </div>
                              </div>
                              {selectedView === 'grid' && el?.pinned === 1 && <div className='pinned-icons'><PinNoteIcon /></div>}
                              {el?.is_important ? <div className='btn btn-important btn-sm'>Important</div> : ''}
                              {selectedView === 'list' && <NoteCardFooter item={el} />}
                            </div>
                            <CommentMessage comment={el?.comment} onClick={() => handleUpdateShow(el)} maxLength={100} />
                            {selectedView === 'grid' ? <div className='comment-date'>
                              <NoteCardFooter item={el} />
                            </div> :
                              el?.url && <div className='comment-date'>
                                <UrlTooltip value={el?.url} title={el?.title} />
                              </div>
                            }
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
      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="agency-overview-modal add-note-modal" size='lg' show={addCommentModal} onHide={handleAddClose} centered>
        <>
          <AddCommentModal item={{ id: projectId }} handleClose={handleAddClose} fetchComment={fetchComment} setSelectTab={setSelectTab} />
        </>
      </Modal>

      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="agency-overview-modal add-note-modal" size='lg' show={updateCommentModal} onHide={handleUpdateClose} centered>
        <>
          <UpdateCommentModal item={selectItem} handleClose={handleUpdateClose} fetchComment={fetchComment} setSelectTab={setSelectTab} />
        </>
      </Modal>
    </>
  )
}

export default NotesDashboard