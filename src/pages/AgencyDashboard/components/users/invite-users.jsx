import React, { useEffect, useState } from 'react'
import { Modal, Spinner } from 'react-bootstrap'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';
import { UserInvitationStore } from '../../../../services/agency-dashboard';
import SearchSelect from '../../../../components/select';
import { RoleList } from '../../../../services/user-management';
import { errorToast, isArrayValid } from '../../../../helper';

const InviteUsersModal = ({ show, onHide, updateItem, fetchUserList }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [roleData, setRoleData] = useState([]);
  const [roleLoading, setRoleLoading] = useState([]);

  const { values, handleSubmit, handleChange, errors, touched, setFieldValue, handleReset, setErrors } = useFormik({
    initialValues: {
      project_id: updateItem?.id,
      first_name: "",
      last_name: "",
      email: "",
      designation: "",
      // department: "",
      // services: ""
    },
    validationSchema: Yup.object({
      first_name: Yup.string().trim().required("Please enter your first name."),
      last_name: Yup.string().required("Please enter your last name."),
      email: Yup.string().required("Please enter valide email."),
      designation: Yup.string().required("Please select your user type."),
      // department: Yup.string().required("Please enter your department."),
      // services: Yup.string().required("Please select your services."),
    }),

    onSubmit: async formData => {
      try {
        setIsProcessing(true);
        var { data, status } = await UserInvitationStore(formData);
        if (status === 200) {
          toast.success(data?.message);
          onHide();
          handleReset();
          await fetchUserList();
        }
        setIsProcessing(false);
      } catch (error) {
         
        setIsProcessing(false);
        errorToast(error);
      }
    }
  });
  const handleClose = () => {
    document.body.click();
    setErrors({});
    setFieldValue({});
    handleReset();
    onHide();
  }
  const fetchRoleList = async () => {
    try {
      setRoleLoading(true);
      const { data, status } = await RoleList();
      if (status === 200) {
        const sortedData = data?.data?.reverse();
        const dataList = isArrayValid(sortedData)?.map(option => ({
          value: option?.name?.toLowerCase(),
          label: option?.name
        }));
        setRoleData(dataList);
      }
      setRoleLoading(false);
    } catch (error) {
      setRoleLoading(false);
       
      errorToast(error);
    }
  };

  useEffect(() => {
    if (show) {
      fetchRoleList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);
  return (
    <>
      <Modal
        backdropClassName="backdrop-overly"
        className="agency-modal invite-user-modal"
        show={show}
        onHide={handleClose}
        size={'md'}
        centered
        backdrop="static"
      >
        <>
          <div className="modal-header">
            <h5 className="modal-title">Invite Users</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className='form-group'>
                <div className="row g-3">
                  <div className='col-md-6'>
                    <label className="form-label">First Name <span className="text-danger">*</span></label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="First Name"
                      name="first_name"
                      value={values?.first_name ?? ''}
                      onChange={handleChange}
                    />
                    {errors?.first_name && touched?.first_name && (
                      <small className="text-danger">{errors?.first_name}</small>
                    )}
                  </div>
                  <div className='col-md-6'>
                    <label className="form-label">Last Name <span className="text-danger">*</span></label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Last Name"
                      name="last_name"
                      value={values?.last_name ?? ''}
                      onChange={handleChange}
                    />
                    {errors?.last_name && touched?.last_name && (
                      <small className="text-danger">{errors?.last_name}</small>
                    )}
                  </div>
                </div>
              </div>
              <div className='form-group'>
                <label className="form-label">Email<span className="text-danger">*</span></label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Email"
                  name="email"
                  value={values?.email ?? ''}
                  onChange={handleChange}
                />
                {errors?.email && touched?.email && (
                  <small className="text-danger">{errors?.email}</small>
                )}
              </div>
              {/* <div className='form-group'>
                <div className="row g-3">
                  <div className='col-md-6'>
                    <label className="form-label">Department<span className="text-danger">*</span></label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Department"
                      name="department"
                      value={values?.department ?? ''}
                      onChange={handleChange}
                    />
                    {errors?.department && touched?.department && (
                      <small className="text-danger">{errors?.department}</small>
                    )}
                  </div>
                  <div className='col-md-6'>
                    <label className="form-label">Service<span className="text-danger">*</span></label>
                    <SearchSelect
                      options={serviceData || ""}
                      getOptionLabel={(opt) => opt.label}
                      getOptionValue={(opt) => opt.value}
                      placeholder="Select service"
                      onChange={(obj) => setFieldValue("services", obj?.value || null)}
                      value={serviceData?.find((user) => user.value === values.services) || null}
                    />
                    {errors?.services && touched?.services && (
                      <small className="text-danger">{errors?.services}</small>
                    )}
                  </div>
                </div>
              </div> */}
              <div className='form-group'>
                <label className="form-label">User Type<span className="text-danger">*</span></label>
                <SearchSelect
                  options={roleData || []}
                  placeholder="Select User Type"
                  className="text-capitalize"
                  getOptionLabel={(opt) => opt.label?.replaceAll('_', ' ')}
                  getOptionValue={(opt) => opt.value}
                  formatOptionLabel={(option) => (
                    <div className="access-item">
                      <span>{option?.label?.replaceAll('_', ' ')}</span>
                    </div>
                  )}
                  isLoading={roleLoading}
                  onChange={(obj) => setFieldValue("designation", obj?.value?.toLowerCase() || null)}
                  value={roleData?.find((user) => user.value === values.designation) || null}
                  maxMenuHeight={100}
                />
                {/* <div className="user-type row g-3">
                  <div className='col-md-6'>
                    <div className={`form-control ${values?.designation === "Project Manager" ? "active" : ""}`} onClick={() => setFieldValue("designation", "Project Manager")} >
                      <input
                        className="form-check-input"
                        type="radio"
                        name="designation"
                        value="Project Manager"
                        checked={values?.designation === "Project Manager"}
                        onChange={handleChange}
                      />
                      Project Manager
                    </div>
                  </div>
                  <div className='col-md-6'>
                    <div className={`form-control ${values?.designation === "Client" ? "active" : ""}`} onClick={() => setFieldValue("designation", "Client")} >
                      <input
                        className="form-check-input"
                        type="radio"
                        name="designation"
                        value="Client"
                        checked={values?.designation === "Client"}
                        onChange={handleChange}
                      />
                      Client
                    </div>
                  </div>
                </div> */}
                {errors?.designation && touched?.designation && (
                  <small className="text-danger">{errors?.designation}</small>
                )}
              </div>
              <div className="action-block">
                <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
                  Invite {isProcessing ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-right-line"></i>}
                </button>
              </div>
            </form>
          </div>
        </>
      </Modal>
    </>
  )
}

export default InviteUsersModal
