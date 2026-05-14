import React, { useState } from 'react'
import AddNotesModal from './AddNotes';
import { Modal, Spinner } from 'react-bootstrap';
import { isArrayValid } from '../../../../../../../helper';
import ReadMore from '../../../../../../../components/read-more';

const PostNotes = () => {
  const [notesList, setNotesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <>
      <div className='card post-note-block mb-0'>
        <div className='title-text'>
          <h6 className='mb-0'>NOTES</h6>
          <div className='add-btn' onClick={handleShow}><i className="ri-add-circle-fill"></i></div>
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
                        {/* <div className='action-btn'>
                          <button className='text-primary' onClick={() => handleUpdateShow(item?.id)}>
                            <i className="ri-pencil-fill"></i>
                          </button>
                          <button className='text-danger' onClick={() => handleShowDelete(item?.id)}>
                            <i className="ri-delete-bin-5-fill"></i>
                          </button>
                        </div> */}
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
          <AddNotesModal setShow={setShow} />
        </>
      </Modal>
    </>
  )
}

export default PostNotes