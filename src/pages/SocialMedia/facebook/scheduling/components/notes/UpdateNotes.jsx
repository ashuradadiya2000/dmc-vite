import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { NotesDetails, UpdateNotes } from '../../../../../../services/post-note';
import { useParams } from 'react-router-dom';
import { errorToast } from '../../../../../../helper';

const UpdateNotesModal = ({ fetchNotesList, setUpdateShow, itemId }) => {
  const { id } = useParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [updateValues, setUpdateValues] = useState({
    note: '',
    media_type: '',
  });
  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await NotesDetails(itemId);
      if (status === 200) {
        setUpdateValues(data?.data);
      }
    } catch (error) {
      
    }
  };
  const handleUpdateNotes = async () => {
    try {
      setIsProcessing(true);
      let error = {};
      if (!updateValues?.note) {
        error.note = 'Please enter your notes.';
      }
      setUpdateValues({ ...updateValues, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('project_id', atob(id));
        formData.append('note', updateValues?.note);
        formData.append('media_type', updateValues?.media_type ?? 'facebook');
        var { data, status } = await UpdateNotes(itemId, formData);
        if (status === 200) {
          await fetchNotesList();
          toast.success(data?.message);
          setUpdateShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      
      setIsProcessing(false);
      setUpdateShow(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setUpdateValues({ ...updateValues, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="modal-body">
        <div className="row">
          <div className='form-group mb-3 col-md-12'>
            <label className="form-label">Notes<span className="text-danger">*</span></label>
            <textarea
              className="form-control"
              type="text"
              placeholder="Please input your text here"
              name="note"
              value={updateValues?.note}
              onChange={handleChangeFields}
              rows="5"
            ></textarea>
            {updateValues?.errors && (
              <small className="text-danger">{updateValues?.errors?.note}</small>
            )}
          </div>
          {/* <div className='form-group mb-3 col-md-6'>
            <label className="form-label">Media Type</label>
            <input
              className="form-control"
              type="text"
              placeholder="Enter media type"
              disabled
              name="media_type"
              value={updateValues?.media_type}
              onChange={handleChangeFields}
            />
            {updateValues?.errors && (
              <small className="text-danger">{updateValues?.errors?.media_type}</small>
            )}
          </div> */}
        </div>
        <div className="form-group text-end">
          <button className='btn btn-secondary btn-sm' type="buttton" onClick={() => setUpdateShow(false)}> Cancel </button>
          <button className='btn btn-primary btn-sm ms-2' disabled={isProcessing} type="button" onClick={handleUpdateNotes} >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
    </>
  );
};

export default UpdateNotesModal;
