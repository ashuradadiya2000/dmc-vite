import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import { TokenDataShow, UpdateTokenDetail } from '../../../services/google-token';
import { errorToast } from '../../../helper';

const UpdateTokenModal = ({ fetchGoogleTokenList, setUpdateShow, itemId }) => {
  const { token } = useSelector((state) => state?.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [updateToken, setUpdateToken] = useState({
    developer_token: null,
    client_id: null,
    client_secret: null,
    adword_acc_id: null,
    errors: null,
  });

  useEffect(() => {
    if (itemId === null || itemId === '' || itemId === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, itemId]);

  const fetchById = async () => {
    try {
      var { data, status } = await TokenDataShow(itemId);
      if (status === 200) {
        setUpdateToken(data?.data);
      }
    } catch (error) {
      
    }
  };

  const handleUpdateToken = async (e) => {
    e.preventDefault();
    try {
      setIsProcessing(true);
      let error = {};
      if (updateToken?.developer_token === '' || updateToken?.developer_token === null || updateToken?.developer_token === undefined) {
        error.developer_token = 'Please fill this required field!';
      }
      if (updateToken?.client_id === '' || updateToken?.client_id === null || updateToken?.client_id === undefined) {
        error.client_id = 'Please fill this required field!';
      }
      if (updateToken?.client_secret === '' || updateToken?.client_secret === null || updateToken?.client_secret === undefined) {
        error.client_secret = 'Please fill this required field!';
      }
      if (updateToken?.adword_acc_id === '' || updateToken?.adword_acc_id === null || updateToken?.adword_acc_id === undefined) {
        error.adword_acc_id = 'Please fill this required field!';
      }
      setUpdateToken({ ...updateToken, errors: error });
      if (Object.keys(error)?.length == 0) {
        const formData = new FormData();
        formData.append('developer_token', updateToken?.developer_token);
        formData.append('client_id', updateToken?.client_id);
        formData.append('client_secret', updateToken?.client_secret);
        formData.append('adword_acc_id', updateToken?.adword_acc_id);
        var { data, status } = await UpdateTokenDetail(itemId, formData);
        if (status === 200) {
          await fetchGoogleTokenList();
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
    setUpdateToken({ ...updateToken, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="modal-body">
        <form className="add-features-form" onSubmit={handleUpdateToken}>
          <div className='row'>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Developer Token</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Token"
                value={updateToken?.developer_token ?? ''}
                onChange={handleChangeFields}
                name="developer_token"
              />
              {updateToken?.errors && (
                <small className="text-danger">{updateToken?.errors?.developer_token}</small>
              )}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Client Id</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Client Id"
                value={updateToken?.client_id ?? ''}
                onChange={handleChangeFields}
                name="client_id"
              />
              {updateToken?.errors && (
                <small className="text-danger">{updateToken?.errors?.client_id}</small>
              )}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Client Secret Key</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Secret Key"
                value={updateToken?.client_secret ?? ''}
                onChange={handleChangeFields}
                name="client_secret"
              />
              {updateToken?.errors && (
                <small className="text-danger">{updateToken?.errors?.client_secret}</small>
              )}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Adword Id</label>
              <input
                type="adword_acc_id"
                className="form-control"
                placeholder="Enter Adword Id"
                value={updateToken?.adword_acc_id ?? ''}
                onChange={handleChangeFields}
                name="adword_acc_id"
              />
              {updateToken?.errors && (
                <small className="text-danger">{updateToken?.errors?.adword_acc_id}</small>
              )}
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

export default UpdateTokenModal;
