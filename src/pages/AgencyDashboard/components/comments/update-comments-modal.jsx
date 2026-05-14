import React, { useEffect, useState } from 'react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorToast, isArrayValid } from '../../../../helper';
import { Form, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { ShowComments, UpdateComments } from '../../../../services/agency-dashboard';
import { useSelector } from 'react-redux';
import { CommentEditorConfig } from '../../../../components/EditorToolbar';
import { ProjectDropdown } from '../project-chart/common-chart';
import { NotesTitleIcons } from '../../../../components/icons/icons';
import TextEditorSection from '../../../Report/components/Formatting/text-editor';
import { LabelColors } from '../../../Notes/data';

const UpdateCommentModal = ({ item, handleClose, fetchComment, setSelectTab = () => { } }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [selectNoteType, setSelectNoteType] = useState({ personal: true, project: false });
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const [commentsItem, setCommentsItem] = useState(null);

  useEffect(() => {
    if (item?.id === null || item?.id === '' || item?.id === undefined) return;
    fetchCommentsDetail();
  }, [item?.id]);

  const fetchCommentsDetail = async () => {
    try {
      const { data, status } = await ShowComments(item?.id);
      if (status === 200) {
        setCommentsItem(data?.data);
        if (data?.data?.project_id) {
          setSelectNoteType({ personal: false, project: true })
        }
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const colorOptions = LabelColors?.map((color, index) => ({
    value: color,
    label: `Color ${index + 1}`,
    color,
  }));

  const { values, handleSubmit, errors, touched, handleReset, setFieldValue } =
    useFormik({
      initialValues: {
        comment: commentsItem?.comment || "",
        color_code: commentsItem?.color_code || "",
        commented_user_id: commentsItem?.commented_user_id || userInfo?.id,
        is_important: commentsItem?.is_important === 1 ? true : false,
        ...(commentsItem?.project_id && { project_id: commentsItem?.project_id }),

      },
      validate: (values) => {
        const errors = {};

        // Remove HTML tags and check if there's any text content
        const plainText = values.comment?.replace(/<[^>]*>/g, "").trim();

        // Check for table tags
        const hasTable = /<table[^>]*>/i.test(values.comment);

        if (!plainText) {
          errors.comment = "Please enter your notes.";
        } else if (hasTable) {
          errors.comment = "Tables are not allowed in notes.";
        }

        return errors;
      },
      enableReinitialize: true,
      onSubmit: async (payload) => {
        try {
          setIsProcessing(true);
          const { data, status } = await UpdateComments(commentsItem?.id, payload);
          if (status === 200) {
            toast.success(data?.message);
            setSelectTab(selectNoteType?.project ? 'project_note' : 'my_note');
            handleClose();
            handleReset();
            await fetchComment();
          }
          setIsProcessing(false);
        } catch (error) {
          setIsProcessing(false);
          errorToast(error);
        }
      },
    });

  const handleNoteType = (type) => {
    setSelectNoteType({
      personal: type === 'personal',
      project: type === 'project'
    });
  };

  return (
    <div className={`modal-body p-4 agency-dashboard-overview ${item?.key === "color" ? 'h-auto' : ''}`}>
      <div className='title-list-block'>
        <h5 className='mb-0'>{item?.key === "color" ? 'Change background color' : <><span><NotesTitleIcons /></span>Update Note</>}</h5>
      </div>
      {item?.key !== "color" && <>
        <div className="form-group mb-3">
          <label className="form-label">What type of note is this?</label>
          <div className='checkbox-list-item'>
            <div className="checkbox checkbox-primary">
              <input
                type="radio"
                name="noteType"
                id="personal"
                className="form-check-input"
                checked={selectNoteType?.personal === true}
                onChange={() => handleNoteType('personal')}
              />
              <label htmlFor="personal">Personal</label>
            </div>

            <div className="checkbox checkbox-primary">
              <input
                type="radio"
                name="noteType"
                id="project"
                className="form-check-input"
                checked={selectNoteType?.project === true}
                onChange={() => handleNoteType('project')}
              />
              <label htmlFor="project">Project</label>
            </div>
          </div>
        </div>
        {selectNoteType?.project === true &&
          <div className="form-group mb-3 project-list-menu">
            <label className="form-label">Select project</label>
            <ProjectDropdown
              projectData={projectDataList}
              value={projectDataList?.find((el) => el?.project_id === values?.project_id) ?? ''}
              onChange={(obj) => setFieldValue("project_id", obj?.project_id)}
            />
          </div>
        }
        <div className="form-group mb-4 note-editor-input">
          <TextEditorSection
            config={CommentEditorConfig}
            value={values?.comment ?? ''}
            onChange={(val) => setFieldValue("comment", val || null)}
            placeholder="Type something here.."
          />
          {errors?.comment && touched?.comment && (
            <small className="text-danger">{errors?.comment}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <div className='notes-switch'>
            <Form.Check
              label="Mark as important"
              type="switch"
              checked={values?.is_important === true}
              onChange={(e) => setFieldValue("is_important", e.target.checked ? true : false)}
            />
          </div>
        </div>
      </>}
      <div className="form-group mb-4">
        {item?.key !== "color" && <label className="form-label">Select color</label>}
        <div className='notes-color-card'>
          {isArrayValid(colorOptions)?.map((item, i) => {
            return (
              <div key={i} className={`color-item ${item?.value === values?.color_code ? 'active' : ''}`} onClick={() => setFieldValue("color_code", item?.value || null)}>
                <span style={{ backgroundColor: item?.color }}><i className="ri-check-double-line"></i></span>
                {/* {item?.label} */}
              </div>
            );
          })}
        </div>
      </div>
      <div className="form-group">
        <button className="btn btn-sm btn-primary rounded-2 min-100 gap-2" disabled={isProcessing} onClick={handleSubmit}>
          {item?.key === "color" ? 'Save' : 'Update'} {isProcessing && <Spinner className="ms-2" size="sm" />}
        </button>
        <button className='btn btn-sm btn-secondary rounded-2 min-100 ms-2' onClick={handleClose}>Cancel</button>
      </div>
    </div >
  );
}

export default UpdateCommentModal