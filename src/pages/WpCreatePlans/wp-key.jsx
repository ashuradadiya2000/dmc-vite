import  { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify';
import { Modal, Spinner} from 'react-bootstrap';
import { WpGenerateKey, WpGetKey } from '../../services/wp-subscription';
import { Link } from 'react-router-dom';
import copy from "copy-to-clipboard";
import { errorToast } from '../../helper';

const WpKeyUpdate = () => {
  const [loading, setLoading] = useState(false);
  const [wpKey, setWpKey] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);

  const WpGetWpKeys = async () => {
    try {
      const { data, status } = await WpGetKey();
      if (status === 200) {
        setWpKey(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  }

  useEffect(() => {
    WpGetWpKeys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleWpKey = async () => {
    try {
      setLoading(true);
      const { data, status } = await WpGenerateKey();
      if (status === 200) {
        toast.success(data?.message);
        setWpKey(data?.data);
        setShowDelete(false);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  const textRef = useRef();
  const [copyMessage, setCopyMessage] = useState('');
  const copyToClipboard = () => {
    let copyText = textRef.current.value;
    let isCopy = copy(copyText);
    if (isCopy) {
      setCopyMessage('Copied!');
      setTimeout(() => {
        setCopyMessage('');
      }, 4000);
    }
  };
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/">Dashboard</Link></li>
        <li>Whatsapp AI Key</li>
      </div>
      <div className="card api-card mb-0">
        <div className="card-body p-4">
          <div className='row'>
            <div className='col-md-8 col-xxl-6'>
              <div className='form-group'>
                <label className="form-label text-nowrap">Whatsapp AI key</label>
                <div className='input-btn-block'>
                  <div className='input-group'>
                    <input
                      disabled
                      placeholder="Wp key"
                      type="text"
                      className="form-control"
                      value={wpKey ?? ''}
                      ref={textRef}
                    />
                    <span onClick={copyToClipboard} className='custom-tooltip copy-btn input-group-text'><i className="ri-file-copy-line"></i>
                    <span className='hover-tooltip'>{copyMessage ? copyMessage : 'Copy to Clipboard'}</span>
                    </span>
                  </div>
                  <button className='btn btn-primary btn-sm white-space' onClick={handleShowDelete}>
                    Whatsapp key
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal show={showDelete} onHide={handleCloseDelete} centered size={'md'} className='detele-modal update-wp-key-modal'>
        <div className="modal-body">
          <div className="delete-icons">
            <div className="icon-content"><i className="ri-check-line"></i></div>
          </div>
          <div className="content-block">
            <h5>Api key</h5>
            <div className="font-size-16">Are you sure, you want to Api Key update?</div>
          </div>
          <div className="action-btn text-center">
            <button type="button" onClick={handleCloseDelete} className="btn btn-secondary btn-sm">Cancel</button>
            <button type="button" onClick={handleWpKey} disabled={loading} className="btn btn-primary btn-sm">
              Yes, Update {loading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default WpKeyUpdate
