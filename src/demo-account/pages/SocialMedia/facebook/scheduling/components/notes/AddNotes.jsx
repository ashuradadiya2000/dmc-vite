import React, { useState } from 'react';
import { Spinner } from 'react-bootstrap';

const AddNotesModal = ({ setShow }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  return (
    <>
      <div className="modal-body">
        <div className="row">
          <div className='form-group mb-3 col-md-12'>
            <label className="form-label">Notes <span className="text-danger">*</span></label>
            <textarea
              className="form-control"
              type="text"
              placeholder="Please input your text here"
              name="note"
              rows="5"
            ></textarea>
          </div>
        </div>
        <div className="form-group text-end">
          <button className='btn btn-secondary btn-sm' type="buttton" onClick={() => setShow(false)}> Cancel </button>
          <button className='btn btn-primary btn-sm ms-2' disabled={isProcessing} type="button" >
            Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
    </>
  );
};

export default AddNotesModal;
