import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { AddTokenDetail } from '../../../services/google-token';
import { errorToast } from '../../../helper';

const AddTokenModal = ({ fetchGoogleTokenList, setShow }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [addToken, setAddToken] = useState({
    developer_token: null,
    client_id: null,
    client_secret: null,
    adword_acc_id: null,
    errors: null,
  });

  const handleAddToken = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (addToken?.developer_token === '' || addToken?.developer_token === null || addToken?.developer_token === undefined) {
        error.developer_token = 'Please fill this required field!';
      }
      if (addToken?.client_id === '' || addToken?.client_id === null || addToken?.client_id === undefined) {
        error.client_id = 'Please fill this required field!';
      }
      if (addToken?.client_secret === '' || addToken?.client_secret === null || addToken?.client_secret === undefined) {
        error.client_secret = 'Please fill this required field!';
      }
      if (addToken?.adword_acc_id === '' || addToken?.adword_acc_id === null || addToken?.adword_acc_id === undefined) {
        error.adword_acc_id = 'Please fill this required field!';
      }
      setAddToken({ ...addToken, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('developer_token', addToken?.developer_token);
        formData.append('client_id', addToken?.client_id);
        formData.append('client_secret', addToken?.client_secret);
        formData.append('adword_acc_id', addToken?.adword_acc_id);
        var { data, status } = await AddTokenDetail(formData);
        if (status === 200) {
          await fetchGoogleTokenList();
          toast.success(data?.message);
          setShow(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
       
      setShow(false);
      setIsProcessing(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setAddToken({ ...addToken, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleAddToken}>
          <div className='row'>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Developer Token</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Token"
                value={addToken?.developer_token ?? ''}
                onChange={handleChangeFields}
                name="developer_token"
              />
              {addToken?.errors && <small className="text-danger">{addToken?.errors?.developer_token}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Client Id</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Client Id"
                value={addToken?.client_id ?? ''}
                onChange={handleChangeFields}
                name="client_id"
              />
              {addToken?.errors && <small className="text-danger">{addToken?.errors?.client_id}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Client Secret Key</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Secret Key"
                value={addToken?.client_secret ?? ''}
                onChange={handleChangeFields}
                name="client_secret"
              />
              {addToken?.errors && <small className="text-danger">{addToken?.errors?.client_secret}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Adword Id</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Adword Id"
                value={addToken?.adword_acc_id ?? ''}
                onChange={handleChangeFields}
                name="adword_acc_id"
              />
              {addToken?.errors && <small className="text-danger">{addToken?.errors?.adword_acc_id}</small>}
            </div>
          </div>
          <div className="action-btn text-end">
            <button type="submit" style={{ minWidth: '78px' }} disabled={isProcessing} className="btn btn-primary btn-sm">
              Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddTokenModal;
