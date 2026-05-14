import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import { isArrayValid } from '../../../../helper';
import { useSelector } from 'react-redux';

const SelectOrTargetUrl = ({ urllist, addToTargetUrlKeyword }) => {
  const [searchValue, setSearchValue] = useState("");
  const [show, setShow] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [newTargetUrl, setNewTargetUrl] = useState({
    url_id: "",
    target_url: "",
  });
  return (
    <>
      <Button className='btn btn-primary btn-sm' onClick={handleShow} disabled={!userPermissions.includes('keyword_ranking')}><i className="ri-link-m font-size-16 me-2"></i> Target URL</Button>
      <Modal show={show} onHide={handleClose} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title">Target URL</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <Modal.Body>
          <div className="target-url-desc mb-4">If there’s a particular page that you want to a keyword to rank for, you can indicate it as the target URL.</div>
          <div className="form-group mb-3">
            <label className="form-label">Enter target URL:</label>
            <input
              type="text"
              className="form-control"
              placeholder='e.g. https://seranking.com/subscription'
              value={newTargetUrl.target_url ?? ''}
              onChange={(e) =>
                setNewTargetUrl({ url_id: '', target_url: e.target.value })
              }
            />
          </div>
          <label className="form-label">Or select target URL from suggested list:</label>
          <div className='url-box-list'>
            <div className="search-url">
              <input
                type="search"
                className="form-control"
                placeholder='Search URl'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <ul className='url-list'>
              {isArrayValid(urllist)?.filter((name) => name?.target_url?.match(new RegExp(searchValue, "i"))).map((el, i) => {
                return (
                  <li className={`url-item ${newTargetUrl === el && 'active'}`} key={i} onClick={() => { setNewTargetUrl(el) }}>
                    <div className="url-content">
                      <div className="url-link">{el?.target_url}</div>
                    </div>
                    <div className="url-controls">
                      <div className="link-url me-1">
                        <Link to={el?.target_url} target='_blank'><i className="ri-external-link-line"></i></Link>
                      </div>
                      <span className='check-icon'><i className="ri-check-line font-size-16"></i></span>
                    </div>
                  </li>
                );
              })
              }
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className='btn btn-secondary min-w-100 btn-sm'
            onClick={() => {
              handleClose(false);
              setNewTargetUrl({
                tag: "",
                target_url: "",
              });
            }}
          >Cancel</Button>
          <Button
            className='btn btn-primary min-w-100 btn-sm'
            disabled={!newTargetUrl.target_url && !newTargetUrl.tag}
            onClick={() => addToTargetUrlKeyword(newTargetUrl)}>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default SelectOrTargetUrl
