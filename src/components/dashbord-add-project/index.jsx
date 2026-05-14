import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RemoveUrlDomain, errorToast, isValidHttpUrl, safeBtoa } from "../../helper";
import { addProject } from "../../services/projects";
import { SAVE_DATE_INFO } from "../../redux/constants/actionTypes";
import { Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { LimitCard } from "../icons/icons";
import ConnectAdminModal from "../../pages/SubscriptionPlanList/ConnectAdmin-modal";

export default function DashboardAddProject({ setIsUpdated = () => { }, setShowAdd, audit_page, setUserModalShow = () => { }, setProjectItem, setShow }) {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions } = useSelector((state) => state?.user);
  const [title, setTitle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(null);
  const [titleError, setTitleError] = useState("");
  const [urlError, setUrlError] = useState("");
  const sub_user_list = localStorage.getItem("sub_user_list");;
  const [exitLimit, setExitLimit] = useState(false);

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
          setUrlError("Please enter a valid domain (e.g., https://example.com)");
          isValid = false;
        }
      }
    }

    return isValid;
  }

  const handleAddProject = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      if (isValid()) {
        dispatch({ type: SAVE_DATE_INFO, payload: { custom: false, customlist: [], start: null, end: null, selected: false } });
        let payload = {
          title: title?.trim()?.replace(/\s+/g, ' ') || RemoveUrlDomain(url?.replace(/\/+$/, '')?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')?.replace(/\.[a-z]{2,6}$/, "")),
          url: audit_page ? url?.replace(/\/+$/, '')?.toLowerCase() : null,
        };
        const { data, status } = await addProject(payload);
        if (status === 200) {
          setIsUpdated(true);
          localStorage.setItem('table_name', btoa(data?.data?.id));
          localStorage.setItem('project_title', safeBtoa(data?.data?.title));
          navigate(window.location.pathname + '?checkproject=1&checkplanservices=1&mode=show_api')
          setTimeout(() => {
            navigate(window.location.pathname)
          }, 200);
          if (data?.data?.url) {
            localStorage.setItem('project_name', btoa(data?.data?.url));
            localStorage.removeItem('project_url');
          } else {
            localStorage.setItem('project_url', false);
          }
          localStorage.setItem('new_project_setup', true);
          localStorage.removeItem('project_modal');

          if (audit_page) {
            setProjectItem(data?.data);
          }
          if (sub_user_list > 0) {
            setShowAdd(true);
            setUserModalShow(true);
          } else if (!userPermissions?.includes('team_and_users') && audit_page) {
            setShowAdd(false);
            setShow(true);
          } else {
            navigate(`/project/${btoa(data?.data?.id)}/connections`);
            setTimeout(() => {
              navigate(window.location.pathname);
            }, 400);
            setShowAdd(false);
          }
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      if (error?.response?.data?.hasLimitOver === true) {
        localStorage.removeItem('table_name');
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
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
  const handleConnectClose = () => {
    setExitLimit(false);
    setShowAdd(false);
  }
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
          {userInfo?.parent_id ?
            <ConnectAdminModal
              show={exitLimit}
              onHide={handleConnectClose}
            /> :
            exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
          }
        </div>
      </form>
    </>
  );
}
