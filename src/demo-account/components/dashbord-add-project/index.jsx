import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { RemoveUrlDomain, isValidHttpUrl } from "../../../helper";
import { SAVE_DATE_INFO } from "../../../redux/constants/actionTypes";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function DashboardAddProject({ audit_page }) {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [title, setTitle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(null);
  const [titleError, setTitleError] = useState("");
  const [urlError, setUrlError] = useState("");
  function isValid() {
    let isValid = true;
    if (audit_page) {
      if (!url && !title) {
        isValid = false;
        setTitleError("Please fill this required field !");
      } else {
        setTitleError("");
      }
    } else {
      if (!title) {
        isValid = false;
        setTitleError("Please fill this required field !");
      } else {
        setTitleError("");
      }
    }
    if (audit_page) {
      if (!url) {
        isValid = false;
        setUrlError("Please fill this required field !");
      } else {
        setUrlError("");
      }
      if (url !== '') {
        if (isValidHttpUrl(url)) {
          isValid = true;
        } else {
          setUrlError("Please enter a valid url");
          isValid = false;
        }
      }
    }

    return isValid;
  }
  const handleAddProject = async (event) => {
    try {
      event.preventDefault();
      setLoading(true);
      if (isValid()) {
        navigate(window.location.pathname)
        setTimeout(() => {
          navigate(window.location.pathname)
        }, 200);
        dispatch({ type: SAVE_DATE_INFO, payload: { custom: false, customlist: [], start: null, end: null, selected: false } });

      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
       
    }
  };

  const handleKeyDown = (e) => {
    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();
      const selectionStart = e.target.selectionStart;
      const selectionEnd = e.target.selectionEnd;
      const currentValue = url;
      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setUrl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setUrl(updatedValue);
      }
    }
  };

  const handleInputChange = (e) => {
    let value = e.target.value?.trimStart();
    if (!value) {
      setUrl('');
      return;
    }
    if (!value.startsWith('https://') && !value.startsWith('http://')) {
      value = 'https://' + value;
    }
    setUrl(value);
  };
  return (
    <>
      <form onSubmit={handleAddProject} className="add-project-flow">
        {audit_page &&
          <div className="mb-3">
            <label className="form-label" htmlFor="url"> URL <span className="text-danger">*</span> </label>
            <input type="text" className="form-control" id="url" placeholder="https://www.demo.com" name="url" value={url ?? ''} onChange={handleInputChange} onKeyDown={handleKeyDown} />
            <small className="text-danger">{urlError}</small>
          </div>
        }
        <div className="mb-3">
          <label className="form-label" htmlFor="title"> Company Name <span className="text-danger">*</span> </label>
          <input type="text" className="form-control" id="title" name="title" placeholder="Enter your company name" value={title?.trimStart() ?? RemoveUrlDomain(url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, ""))} onChange={(e) => setTitle(e.target.value)} />
          <small className="text-danger">{titleError}</small>
        </div>
        <div className="card-footer text-end">
          <button className='btn btn-primary btn-sm min-w-100 ms-auto' disabled={loading} type="submit">
            Submit {loading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </form>
    </>
  );
}
