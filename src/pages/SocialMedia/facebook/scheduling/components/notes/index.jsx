import React, { useEffect, useState } from 'react'
import AddNotesModal from './AddNotes';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid } from '../../../../../../helper';
import UpdateNotesModal from './UpdateNotes';
import ReadMore from '../../../../../../components/read-more';
import { DeleteAuthors, NotesList } from '../../../../../../services/post-note';
import DeleteModal from '../../../../../../components/common-modal/delete-modal';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import usePermission from '../../../../../../helper/usePermission';

const PostNotes = () => {
  const { id } = useParams();
  const [notesList, setNotesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [updateShow, setUpdateShow] = useState(false);
  const [itemId, setItemId] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);

  const handleShowDelete = (id) => {
    setItemId(id);
    setShowDelete(true)
  };

  const handleUpdateClose = () => setUpdateShow(false);
  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const fetchNotesList = async () => {
    try {
      setLoading(true);
      const { data, status } = await NotesList(atob(id));
      if (status === 200) {
        setNotesList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    fetchNotesList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleDeleteNotes = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await DeleteAuthors(itemId);
      if (status === 200) {
        setShowDelete(false);
        await fetchNotesList();
        toast.success(data?.message);
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);
      
    }
  };
  return (
    <>
      <div className='card post-note-block mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>NOTES</h6>
          {hasPermissions(['planner']) ?
           <div className='add-btn' onClick={handleShow}><i className="ri-add-circle-fill"></i></div> :
            <OverlayTrigger
              key="tooltip"
              overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Connect Your admin to Permissions the scheduling</Tooltip>}
            >
              <div className='add-btn'><i className="ri-add-circle-fill"></i></div>
            </OverlayTrigger>
          }
          
        </div>
        <div className='card-body p-3'>
          {loading ?
            <div className="page-loading"><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
            <div className='notes-items'>
              <div className='row g-3'>
                {isArrayValid(notesList?.data)?.map((item, i) => {
                  return (
                    <div className='col-md-6' key={i}>
                      <div className='notes-item'>
                        <p> <ReadMore text={item?.note} maxLength={200} /></p>
                        <div className='action-btn'>
                          <button className='text-primary' onClick={() => handleUpdateShow(item?.id)}>
                            <i className="ri-pencil-fill"></i>
                          </button>
                          <button className='text-danger' onClick={() => handleShowDelete(item?.id)}>
                            <i className="ri-delete-bin-5-fill"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          }
        </div>
      </div>
      <Modal size={'lg'} show={show} onHide={handleClose} centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Add Notes </h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <AddNotesModal setShow={setShow} fetchNotesList={fetchNotesList} />
        </>
      </Modal>
      <Modal size={'lg'} show={updateShow} onHide={handleUpdateClose} centered >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Update Notes </h5>
            <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
          </div>
          <UpdateNotesModal
            fetchNotesList={fetchNotesList}
            setUpdateShow={setUpdateShow}
            itemId={itemId}
          />
        </>
      </Modal>
      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Notes'
        btnComponent={<button type="button" onClick={handleDeleteNotes} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default PostNotes