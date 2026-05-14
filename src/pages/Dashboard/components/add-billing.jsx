import { useState } from "react";
import { toast } from "react-toastify";
import { Spinner } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import DatePicker from "react-multi-date-picker";
import SearchSelect from "../../../components/select";
import { errorToast } from "../../../helper";
import { StoreBillings } from "../../../services/agency-dashboard";

const AddBillingModal = ({ setShow, fetchBillings }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, setFieldValue } =
    useFormik({
      initialValues: {
        hosting: "",
        cost: "",
        date: "",
        type: "",
      },
      validationSchema: Yup.object({
        hosting: Yup.string().required("Please select your hosting."),
        cost: Yup.string().required("Please enter your cost."),
        date: Yup.string().required("Please select your Date."),
        type: Yup.string().required("Please select your type."),
      }),

      onSubmit: async (formData) => {
        try {
          setIsProcessing(true);
          const formData = new FormData();
          formData.append("hosting", values.hosting);
          formData.append("cost", values.cost);
          formData.append("date", values.date);
          formData.append("type", values.type);

          const { data, status } = await StoreBillings(formData);

          if (status === 200 || status === 201) {
            toast.success(data?.message);
            setShow(false); // close modal
            fetchBillings();
          }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          setShow(false);
          errorToast(error);
        }
      },
    });

  const hostingData = [
    { value: "aws", label: "AWS" },
    { value: "hosting_cost", label: "Hosting Cost" },
    { value: "employee_cost", label: "Employee Cost" },
    { value: "dataforseo", label: "Dataforseo" },
    { value: "marketing_cost", label: "Marketing Cost" },
  ];
  const typeData = [
    { value: "daily", label: "Daily" },
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
  ];
  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label">Select Item</label>
            <SearchSelect
              options={hostingData || ""}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              placeholder="Select hosting"
              onChange={(obj) => setFieldValue("hosting", obj?.value || null)}
              value={
                hostingData?.find((el) => el.value === values.hosting) || null
              }
            />
            {errors?.hosting && touched?.hosting && (
              <small className="text-danger">{errors?.hosting}</small>
            )}
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Cost</label>
            <input
              className="form-control"
              type="number"
              placeholder="Enter Discount"
              name="cost"
              value={values?.cost}
              onChange={handleChange}
            />
            {errors?.cost && touched?.cost && (
              <small className="text-danger">{errors?.cost}</small>
            )}
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Date</label>
            <div className="daterangepicker-block coupon-datepicker">
              <DatePicker
                name="date"
                // minDate={
                //   new Date(
                //     today.getFullYear(),
                //     today.getMonth(),
                //     today.getDate() + 1
                //   )
                // }
                value={values?.date}
                placeholder="Select date"
                onChange={(date) => {
                  setFieldValue("date", date.format("YYYY-MM-DD"));
                }}
              />
            </div>
            {errors?.date && touched?.date && (
              <small className="text-danger">{errors?.date}</small>
            )}
          </div>
          <div className="form-group mb-3">
            <label className="form-label">Type</label>
            <SearchSelect
              options={typeData || ""}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              placeholder="Select type"
              onChange={(obj) => setFieldValue("type", obj?.value || null)}
              value={typeData?.find((el) => el.value === values.type) || null}
            />
            {errors?.type && touched?.type && (
              <small className="text-danger">{errors?.type}</small>
            )}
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
    </>
  );
};

export default AddBillingModal;
