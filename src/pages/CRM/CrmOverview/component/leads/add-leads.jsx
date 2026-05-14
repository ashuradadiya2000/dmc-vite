import { useState } from "react";
import { Spinner } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import { emailRegex, errorToast } from "../../../../../helper";
import PhoneInputBox from "../../../../../components/phone-number";
import { useNavigate, useParams } from "react-router-dom";

const AddLeadsPage = ({ setShow, fetchBillings }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, setFieldValue } =
    useFormik({
      initialValues: {
        full_name: "",
        company: "",
        mobile: "",
        email: "",
        website: "",
        servicerequested: "",
        leadsource: "",
        leadstatus: "",
        location: "",
        leadowner: "",
        industry: "",
        description: "",
      },
      validationSchema: Yup.object({
        full_name: Yup.string().trim().required("Please enter your full name."),
        company: Yup.string().trim().required("Please enter your company."),
        mobile: Yup.string().required("Please enter your mobile number."),
        email: Yup.string().trim().required("Please enter your valid email.").email("Invalid email format").matches(emailRegex, "Invalid email address"),
        website: Yup.string().trim().required("Please enter your website."),
        servicerequested: Yup.string().trim().required("Please enter your service requested."),
        leadsource: Yup.string().trim().required("Please enter your lead source."),
        leadstatus: Yup.string().trim().required("Please enter your lead status."),
        location: Yup.string().trim().required("Please enter your location."),
        leadowner: Yup.string().trim().required("Please enter your lead owner."),
        industry: Yup.string().trim().required("Please enter your industry."),
        description: Yup.string().trim().required("Please enter your description."),
      }),
      onSubmit: async (formData) => {
        try {
          setIsProcessing(true);
          const formData = new FormData();
          formData.append("hosting", values.hosting);
          formData.append("cost", values.cost);
          formData.append("date", values.date);
          formData.append("type", values.type);

          // const { data, status } = await StoreBillings(formData);

          // if (status === 200 || status === 201) {
          //   toast.success(data?.message);
          //   setShow(false); // close modal
          //   fetchBillings();
          // }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          setShow(false);
          errorToast(error);
        }
      },
    });

  const handleBack = (key) => {
    navigate(`/project/${id}/crm`);
    localStorage.setItem('crm_active_key', key)
  };

  return (
    <div className='crm-overview-page add-lead-section'>
      <div className='card p-0'>
        <div className="chart-title-block">
          <h4><i className="ri-arrow-left-line" onClick={() => handleBack("leads")}></i>Create Lead</h4>
          <div className="btn-action-block">
            <button className="btn btn-gray-light btn-sm">Edit Page Layout</button>
            <button className="btn btn-gray-light btn-sm" onClick={() => handleBack("leads")}>Cancel</button>
            <button className="btn btn-primary btn-sm"><i className="ri-add-line align-middle me-2 font-size-16"></i>Save</button>
          </div>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-4 gx-xxl-5 mb-4">
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="full_name"
                    className="form-control"
                    type="text"
                    placeholder="Full Name"
                    name="full_name"
                    value={values?.full_name}
                    onChange={handleChange}
                  />
                  <label for="full_name">Full Name</label>
                  {errors?.full_name && touched?.full_name && (
                    <small className="text-danger">{errors?.full_name}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="company"
                    className="form-control"
                    type="text"
                    placeholder="Company"
                    name="company"
                    value={values?.company}
                    onChange={handleChange}
                  />
                  <label for="company">Company</label>
                  {errors?.company && touched?.company && (
                    <small className="text-danger">{errors?.company}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating phone-number-input">
                  <PhoneInputBox
                    value={values?.mobile}
                    onChange={(value, data, event, formattedValue) => setFieldValue("mobile", formattedValue)}
                  />
                  {errors?.mobile && touched?.mobile && (
                    <small className="text-danger">{errors?.mobile}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="email"
                    className="form-control"
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={values?.email}
                    onChange={handleChange}
                  />
                  <label for="email">Email</label>
                  {errors?.email && touched?.email && (
                    <small className="text-danger">{errors?.email}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="website"
                    className="form-control"
                    type="text"
                    placeholder="Website"
                    name="website"
                    value={values?.website}
                    onChange={handleChange}
                  />
                  <label for="website">Website</label>
                  {errors?.website && touched?.website && (
                    <small className="text-danger">{errors?.website}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="servicerequested"
                    className="form-control"
                    type="text"
                    placeholder="Service Requested"
                    name="servicerequested"
                    value={values?.servicerequested}
                    onChange={handleChange}
                  />
                  <label for="servicerequested">Service Requested</label>
                  {errors?.servicerequested && touched?.servicerequested && (
                    <small className="text-danger">{errors?.servicerequested}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="leadsource"
                    className="form-control"
                    type="text"
                    placeholder="Lead Source"
                    name="leadsource"
                    value={values?.leadsource}
                    onChange={handleChange}
                  />
                  <label for="leadsource">Lead Source</label>
                  {errors?.leadsource && touched?.leadsource && (
                    <small className="text-danger">{errors?.leadsource}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="leadstatus"
                    className="form-control"
                    type="text"
                    placeholder="Lead Status"
                    name="leadstatus"
                    value={values?.leadstatus}
                    onChange={handleChange}
                  />
                  <label for="leadstatus">Lead Status</label>
                  {errors?.leadstatus && touched?.leadstatus && (
                    <small className="text-danger">{errors?.leadstatus}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="location"
                    className="form-control"
                    type="text"
                    placeholder="Location"
                    name="location"
                    value={values?.location}
                    onChange={handleChange}
                  />
                  <label for="location">Location</label>
                  {errors?.location && touched?.location && (
                    <small className="text-danger">{errors?.location}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="leadowner"
                    className="form-control"
                    type="text"
                    placeholder="Lead Owner"
                    name="leadowner"
                    value={values?.leadowner}
                    onChange={handleChange}
                  />
                  <label for="leadowner">Lead Owner</label>
                  {errors?.leadowner && touched?.leadowner && (
                    <small className="text-danger">{errors?.leadowner}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="industry"
                    className="form-control"
                    type="text"
                    placeholder="Industry"
                    name="industry"
                    value={values?.industry}
                    onChange={handleChange}
                  />
                  <label for="industry">Industry</label>
                  {errors?.industry && touched?.industry && (
                    <small className="text-danger">{errors?.industry}</small>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-floating">
                  <input
                    id="description"
                    className="form-control"
                    type="text"
                    placeholder="Description"
                    name="description"
                    value={values?.description}
                    onChange={handleChange}
                  />
                  <label for="description">Description</label>
                  {errors?.description && touched?.description && (
                    <small className="text-danger">{errors?.description}</small>
                  )}
                </div>
              </div>
            </div>
            <div className="form-group text-end">
              <button
                className="btn btn-primary btn-sm"
                disabled={isProcessing}
                type="submit"
              >
                Submit {isProcessing && <Spinner className="ms-2" size="sm" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddLeadsPage;
