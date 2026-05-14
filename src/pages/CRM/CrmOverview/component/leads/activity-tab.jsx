import { errorToast, isArrayValid } from '../../../../../helper';
import { ActivityUserIcon, DeleteIcon, NotesIcon } from '../../../../../components/icons/icons';
import { useState } from 'react';
import { Spinner } from "react-bootstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import DatePicker from 'react-multi-date-picker';
import moment from 'moment';

export const ActivityTab = ({ setActivityData, activityData, setActivityStatus }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editContent, setEditContent] = useState("");

  const handleEdit = (id, el) => {
    setEditingNoteId(id);
    setEditContent(el);
  };

  const handleDelete = (id) => {
    setActivityData(prevData => prevData.filter(note => note.id !== id));
  };

  const handleCancelEdit = () => {
    const originalNote = activityData?.find(n => n.id === editingNoteId);
    setEditContent(originalNote?.text || "");
    setEditingNoteId(null);
    setActivityStatus(false);
  };

  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        due_date: editContent?.due_date || "",
        subject: editContent?.subject || "",
        owner: editContent?.owner || "",
        reminder: editContent?.reminder ?? false,
      },
      validationSchema: Yup.object({
        due_date: Yup.string().required("Please enter start date."),
        subject: Yup.string().trim().required("Please enter your subject."),
        owner: Yup.string().trim().required("Please enter your owner."),
        // reminder: Yup.boolean().oneOf([true], "Please check your reminder."),
      }),
      enableReinitialize: true,
      onSubmit: async (formData) => {
        try {
          setActivityData(prevData =>
            prevData.map(el =>
              el.id === editingNoteId ? { ...el, ...values } : el
            )
          );
          setActivityStatus(false);
          setIsProcessing(false);
          setEditingNoteId(null);
          setEditContent("");
          handleReset();
          // setIsProcessing(true);
          // const formData = new FormData();
          // formData.append("due_date", values.due_date);
          // formData.append("subject", values.subject);
          // formData.append("owner", values.owner);
          // formData.append("reminder", values.reminder);

          // const { data, status } = await StoreBillings(formData);

          // if (status === 200 || status === 201) {
          //   toast.success(data?.message);
          //   setActivityStatus(false) // close modal
          //   fetchBillings();
          // }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });
  return (
    <div className='chat-items-list upcoming-activity-block'>
      {isArrayValid(activityData)?.map((el) => (
        <div key={el?.id} className="chat-item" style={{ "--color": "#F7F6FF" }}>
          <div className="chat-file-icon"><ActivityUserIcon /></div>
          <div className="chat-chart-item">

            {editingNoteId === el.id ? (
              <div className='emails-tab-form p-0 pt-4'>
                <div className="row g-3 mb-4">
                  <div className="form-group col-md-6 col-lg-3">
                    <label className="form-label">Due Date</label>
                    <div className='daterangepicker-block coupon-datepicker'>
                      <DatePicker
                        highlightToday={false}
                        name="start_date"
                        value={values?.due_date || ''}
                        placeholder='Enter your date'
                        onChange={(date) => setFieldValue('due_date', date ? date.format("YYYY-MM-DD") : '')}
                      />
                    </div>
                    {errors?.due_date && touched?.due_date && (
                      <small className="text-danger">{errors?.due_date}</small>
                    )}
                  </div>
                  <div className="form-group col-md-6 col-lg-3">
                    <label className="form-label">Subject</label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Enter your subject"
                      name="subject"
                      value={values?.subject}
                      onChange={handleChange}
                    />
                    {errors?.subject && touched?.subject && (
                      <small className="text-danger">{errors?.subject}</small>
                    )}
                  </div>
                  <div className="form-group col-md-6 col-lg-3">
                    <label className="form-label">Owner</label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="Enter your owner name"
                      name="owner"
                      value={values?.owner}
                      onChange={handleChange}
                    />
                    {errors?.owner && touched?.owner && (
                      <small className="text-danger">{errors?.owner}</small>
                    )}
                  </div>
                  <div className="form-group col-md-6 col-lg-3">
                    <label className="form-label d-block">Reminder</label>
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input lg-custom-switch"
                        type="checkbox"
                        role="switch"
                        id="reminder"
                        checked={values?.reminder}
                        onChange={(e) => setFieldValue("reminder", e.target.checked)}
                      />
                    </div>
                    {errors?.reminder && touched?.reminder && (
                      <small className="text-danger">{errors?.reminder}</small>
                    )}
                  </div>
                </div>
                <div className="form-group text-end">
                  <button className='btn btn-sm btn-danger rounded-2 min-100 me-2' onClick={handleCancelEdit}>Cancel</button>
                  <button
                    className="btn-success btn btn-sm rounded-2 gap-2"
                    disabled={isProcessing}
                    onClick={handleSubmit}
                  >
                    <i className="ri-add-line align-middle font-size-18"></i> Add Activity {isProcessing && <Spinner className="ms-2" size="sm" />}
                  </button>
                </div>
              </div>
            ) : <div className='d-flex justify-content-between gap-2'>
              <div className='d-flex align-items-center gap-1 flex-wrap'>
                <div className="chat-message-text">{el?.subject}</div>
                <div className="date-author-name">
                  &nbsp; • &nbsp; {el.owner} &nbsp; • &nbsp; {moment(el.due_date)?.format("DD/MM/YY hh:mm")}
                </div>
              </div>
              <div className="chat-action-btn">
                <div className='icons' style={{ "--fillColor": "#165DF8" }} onClick={() => handleEdit(el.id, el)}><NotesIcon /></div>
                <div className='icons' style={{ "--fillColor": "#D93434" }} onClick={() => handleDelete(el.id)}>
                  <DeleteIcon />
                </div>
              </div>
            </div>}
          </div>
        </div>
      ))}
    </div>
  )
}

export const AddActivity = ({ setActivityStatus, setActivityData, activityData }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const { values, handleSubmit, handleChange, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        due_date: "",
        subject: "",
        owner: "",
        reminder: false,
      },
      validationSchema: Yup.object({
        due_date: Yup.string().required("Please enter start date."),
        subject: Yup.string().trim().required("Please enter your subject."),
        owner: Yup.string().trim().required("Please enter your owner."),
        // reminder: Yup.boolean().oneOf([true], "Please check your reminder."),
      }),
      onSubmit: async (formData) => {
        try {
          setActivityData(prev => [
            {
              id: Date.now(),
              ...values
            },
            ...prev
          ]);
          setActivityStatus(false);
          setIsProcessing(false);
          // setIsProcessing(true);
          // const formData = new FormData();
          // formData.append("due_date", values.due_date);
          // formData.append("subject", values.subject);
          // formData.append("owner", values.owner);
          // formData.append("reminder", values.reminder);

          // const { data, status } = await StoreBillings(formData);

          // if (status === 200 || status === 201) {
          //   toast.success(data?.message);
          //   setActivityStatus(false) // close modal
          //   fetchBillings();
          // }

          setIsProcessing(false);
        } catch (error) {
           
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });
  return (
    <div className='emails-tab-form'>
      <div className="row g-3 mb-4">
        <div className="form-group col-md-6 col-lg-3">
          <label className="form-label">Due Date</label>
          <div className='daterangepicker-block coupon-datepicker'>
            <DatePicker
              highlightToday={false}
              name="start_date"
              value={values?.due_date || ''}
              placeholder='Enter your date'
              onChange={(date) => setFieldValue('due_date', date ? date.format("YYYY-MM-DD") : '')}
            />
          </div>
          {errors?.due_date && touched?.due_date && (
            <small className="text-danger">{errors?.due_date}</small>
          )}
        </div>
        <div className="form-group col-md-6 col-lg-3">
          <label className="form-label">Subject</label>
          <input
            className="form-control"
            type="text"
            placeholder="Enter your subject"
            name="subject"
            value={values?.subject}
            onChange={handleChange}
          />
          {errors?.subject && touched?.subject && (
            <small className="text-danger">{errors?.subject}</small>
          )}
        </div>
        <div className="form-group col-md-6 col-lg-3">
          <label className="form-label">Owner</label>
          <input
            className="form-control"
            type="text"
            placeholder="Enter your owner name"
            name="owner"
            value={values?.owner}
            onChange={handleChange}
          />
          {errors?.owner && touched?.owner && (
            <small className="text-danger">{errors?.owner}</small>
          )}
        </div>
        <div className="form-group col-md-6 col-lg-3">
          <label className="form-label d-block">Reminder</label>
          <div className="form-switch custom-switch">
            <input
              className="form-check-input lg-custom-switch"
              type="checkbox"
              role="switch"
              id="reminder"
              checked={values?.reminder}
              onChange={(e) => setFieldValue("reminder", e.target.checked)}
            />
          </div>
          {errors?.reminder && touched?.reminder && (
            <small className="text-danger">{errors?.reminder}</small>
          )}
        </div>
      </div>
      <div className="form-group text-end">
        <button className='btn btn-sm btn-danger rounded-2 min-100 me-2' onClick={() => setActivityStatus(false)}>Cancel</button>
        <button
          className="btn-success btn btn-sm rounded-2 gap-2"
          disabled={isProcessing}
          onClick={handleSubmit}
        >
          <i className="ri-add-line align-middle font-size-18"></i> Add Activity {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
      </div>
    </div>
  );
};
