import React, { useEffect, useState } from 'react'
import { Form, Spinner } from 'react-bootstrap';
import { userReportSetting, userReportUpdate } from '../../../../services/keyword-ranking';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid } from '../../../../helper';
import { useSelector } from 'react-redux';

const ReportSetting = ({ setSelectedCompany, selectedCompany, company, setShow }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state);
  const [tags, setTags] = useState([])
  const [disableReport, setDisableReport] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [addreport, setAddreport] = useState({
    schedule_type: 'weekly',
    email: null,
    company_id: null,
    errors: null,
  });

  const isValid = () => {
    let valid = false;
    let error = {};
    var IsEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    // if(addreport?.schedule_type == '' || addreport?.schedule_type == null || addreport?.schedule_type == undefined){
    //   error.schedule_type = 'Please fill this required field!'
    // }else{
    //   valid = true;
    // }
    // if(addreport?.email == '' || addreport?.email == null || addreport?.email == undefined){
    //   error.email = 'Please fill this required field!'
    // }else{
    //   valid = true;
    // }
    const emailTag = tags?.some((item) => !IsEmail?.test(item?.email));
    if (emailTag) {
      error.email = 'Please enter your valid email.'
    } else {
      valid = true;
    }
    // if (tags?.length) {
    //   if (selectedCompany?.id == '' || selectedCompany?.id == null || selectedCompany?.id == undefined) {
    //     error.company_id = 'Please fill this required field!'
    //   }
    // }
    setAddreport({ ...addreport, errors: error })
    return valid
  }

  const isValidEmail = () => {
    let valid = false;
    let error = {};
    // if(addreport?.email == '' || addreport?.email == null || addreport?.email == undefined){
    //   error.email = 'Please fill this required field!'
    // }else{
    //   valid = true;
    // }
    var IsEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    const emailTag = tags?.some((item) => !IsEmail.test(item?.email));
    if (emailTag) {
      error.email = 'Please enter your valid email.'
    } else {
      valid = true;
    }
    setAddreport({ ...addreport, errors: error })
    return valid
  }

  const handleUserReport = async (e) => {
    e.preventDefault();
    try {
      let error = {};
      if (disableReport) {
        setIsLoading(true);
        if (isValidEmail()) {
          const taglist = tags?.map((ele) => {
            return ele?.email?.toLowerCase()?.trim();
          });
          let payload = {
            // schedule_type: addreport?.schedule_type,
            schedule_type: 'weekly',
            project_id: atob(id),
            // company_id: selectedCompany?.id,
            user_id: userInfo?.userInfo?.id,
            emails: taglist ?? [],
          };
          const { data, status } = await userReportSetting(payload);
          if (status === 200) {
            toast.success(data?.message);
            setShow(false);
          }
        }
      } else {
        if (isValid()) {
          if (tags?.length) {
            setAddreport({ ...addreport, errors: error })
            // if (selectedCompany?.id == '' || selectedCompany?.id == null || selectedCompany?.id == undefined) {
            //   error.company_id = 'Please fill this required field!'
            // } else {
            setIsLoading(true);
            const taglist = tags?.map((ele) => {
              return ele?.email?.toLowerCase()?.trim();
            });
            let payload = {
              // schedule_type: addreport?.schedule_type,
              schedule_type: 'weekly',
              project_id: atob(id),
              // company_id: selectedCompany?.id,
              user_id: userInfo?.userInfo?.id,
              emails: taglist,
            };
            const { data, status } = await userReportSetting(payload)
            if (status === 200) {
              toast.success(data?.message);
              setShow(false);
            }
            // }
          }
        }
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
       
      errorToast(error);
    }
  }

  const handleChangeFields = (e) => {
    setAddreport({ ...addreport, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    fetchreportById()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atob(id)])

  const fetchreportById = async () => {
    try {
      var { data, status } = await userReportUpdate(atob(id));
      if (status === 200) {
        setAddreport({
          ...data?.data[0],
          email: ''
        })
        setTags(data?.data);
        if (!data?.data.length) {
          setDisableReport(false)
        } else {
          setDisableReport(true)
        }
      }
    } catch (error) {
      console.log('error', error)
    }
  };

  // useEffect(() => {
  //   if (addreport && company?.length > 0) {
  //     const obj = company?.find((el) => el?.id == addreport?.company_id);
  //     setSelectedCompany(obj);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [atob(id), company])

  function handleKeyDown(e) {
    if (e.keyCode !== 32) return
    const value = e.target.value
    if (!value.trim()) return
    if (tags && tags?.length) {
      setTags([...tags, { email: value }])
    } else {
      setTags([{ email: value }])
    }
    e.target.value = ''
    setAddreport({ ...addreport, [e.target.name]: '' });
  }

  const handleFocusOut = (e) => {
    const value = e.target.value
    if (!value.trim()) return
    if (tags && tags?.length) {
      setTags([...tags, { email: value }])
    } else {
      setTags([{ email: value }])
    }
    e.target.value = ''
    setAddreport({ ...addreport, [e.target.name]: '' });
  }

  function removeTag(index) {
    setTags(tags?.filter((el, i) => i !== index))
  }

  const handleAddWhiteLabel = () => {
    navigate(`/edit-profile?mode=white_label`);
  }
  return (
    <div className="modal-body">
      <form className='report-form' onSubmit={handleUserReport}>
        <div className='row'>
          <div className='col-12 mb-3'>
            <div className="switch-btn-groups">
              <Form.Label htmlFor="basic-url">Report Schedule:</Form.Label>
              <div className='row'>
                <div className='col-4'>
                  <Form.Check
                    type="radio"
                    id="yearly-switch"
                    label="Weekly"
                    name="schedule_type"
                    value="weekly"
                    // checked={addreport?.schedule_type == "weekly"}
                    checked={addreport?.schedule_type}
                    onChange={handleChangeFields}
                    disabled={disableReport}
                  />
                </div>
                {/* <div className='col-4'>
                  <Form.Check
                    type="radio"
                    id="monthly-switch"
                    label="Monthly"
                    name="schedule_type"
                    value="monthly"
                    checked={addreport?.schedule_type == "monthly"}
                    onChange={handleChangeFields}
                    disabled={disableReport}
                  />
                </div> */}
              </div>
              {/* {addreport?.errors && <small className="text-danger">{addreport?.errors?.schedule_type}</small>} */}
            </div>
          </div>
          <Form.Group className="mb-3 col-12">
            <div className='verified-email'>
              <Form.Label>Email</Form.Label>
              <h6 className='verified-title'>Verified : <span style={{ "--bg-color": `#198754` }}></span> </h6>
              <h6 className='verified-title'>Pending-Verify :  <span style={{ "--bg-color": `#45025e` }}></span></h6>
            </div>
            <div className="email-input-tag">
              {isArrayValid(tags)?.map((item, index) => (
                <div className={item?.is_verified == 1 ? "tag-item bg-green" : "tag-item"} key={index}>
                  <span className="text">{item?.email}</span>
                  <span className="close" onClick={() => removeTag(index)}>&times;</span>
                </div>
              ))}
              <input onKeyDown={handleKeyDown} onBlur={handleFocusOut} onChange={handleChangeFields} value={addreport?.email ?? ''} type="email" name='email' className="tags-input" placeholder="Enter Emails" />
            </div>
            {addreport?.errors && <small className="text-danger">{addreport?.errors?.email}</small>}
          </Form.Group>
          {/* <Form.Group className="mb-3 col-12">
            <Form.Label>White Label
              {role !== "super_admin" ? <OverlayTrigger
                key="tooltip"
                overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Add White label</Tooltip>}
              >
                <span className='add-whitelabel' onClick={handleAddWhiteLabel}><i className="ri-add-line"></i></span>
              </OverlayTrigger> : ''}

            </Form.Label>
            <SearchSelect
              options={company || []}
              getOptionLabel={(opt) => opt?.url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "")}
              getOptionValue={(opt) => opt?.url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "")}
              onChange={(obj) => {
                setSelectedCompany(obj)
              }}
              placeholder="Select Company"
              value={selectedCompany ?? ''}
            // isDisabled={disableReport}
            />
            {addreport?.errors && <small className="text-danger">{addreport?.errors?.company_id}</small>}
          </Form.Group> */}
        </div>
        <div className="text-end mt-3">
          <button className='btn btn-primary btn-sm' disabled={isLoading} type="submit" >
            Save {isLoading && <Spinner size='sm' className="ms-2" />}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ReportSetting