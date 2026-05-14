import React, { useState } from 'react';
import { useFormik } from "formik";
import { emailRegex, errorToast, isArrayValid } from '../../../../helper';
import { Form, Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { AddProjectComments } from '../../../../services/agency-dashboard';
import { useSelector } from 'react-redux';
import TextEditorSection from '../../../Report/components/Formatting/text-editor';
import { CommentEditorConfig } from '../../../../components/EditorToolbar';
import { ProjectDropdown } from '../project-chart/common-chart';
import { ArchiveNoteIcon, CollaboratorsIcon, MarkeNotImportantIcon, NotesColorIcon, NotesTitleIcons, RemindersIcon } from '../../../../components/icons/icons';
import { LabelColors } from '../../../Notes/data';
import ToolTipCustom from '../../../../components/tooltip';

const AddCommentModal = ({ handleClose, fetchComment, setSelectTab = () => { } }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [selectNoteType, setSelectNoteType] = useState({ personal: true, project: false });
  const { projectDataList } = useSelector((state) => state?.projectListItem);

  const colorOptions = LabelColors?.map((color, index) => ({
    value: color,
    label: `Color ${index + 1}`,
    color,
  }));

  const { values, handleSubmit, errors, touched, handleReset, setFieldValue, handleChange, setFieldError, setFieldTouched } =
    useFormik({
      initialValues: {
        comment: "",
        commented_user_id: userInfo?.id,
        is_important: false,
        color_code: colorOptions[3]?.value || '',
        ...(selectNoteType?.project === true && { project_id: projectDataList?.length > 0 ? projectDataList[0]?.project_id : "" }),

      },
      validate: (values) => {
        const errors = {};

        // Remove HTML tags and check if there's any text content
        const plainText = values?.comment?.replace(/<[^>]*>/g, "").trim();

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
      onSubmit: async (formData) => {
        try {
          setIsProcessing(true);
          const { data, status } = await AddProjectComments(formData);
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

  const [addModalShow, setAddModalShow] = useState(false);
  const [keyName, setKeyName] = useState(null);
  const [emails, setEmails] = useState([])

  const handleModalShow = (key) => {
    if (key) {
      setKeyName(key);
    }
    setAddModalShow(true);
  }

  const handleModalClose = () => {
    setAddModalShow(false);
    setFieldValue('email', []);
    setFieldTouched("email", false);
    setEmails([]);
    setKeyName(null);
  }

  const addEmail = (email, e) => {
    const value = email.trim();
    if (!value) return;

    // 1. Validate format
    if (!emailRegex.test(value)) {
      setFieldError("email", "Please enter a valid email address.");
      return;
    }

    // 2. Prevent duplicate emails
    if (emails.some(t => t.email.toLowerCase() === value.toLowerCase())) {
      setFieldError("email", "This email is already added.");
      return;
    }

    // 3. Add email tag
    const newTags = [...emails, { email: value }];
    setEmails(newTags);
    setFieldValue("email", newTags.map(t => t.email));

    // 4. Clear input
    if (e) e.target.value = "";
  };

  const handleKeyDown = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    addEmail(e.target.value, e);
  };

  const handleFocusOut = (e) => {
    addEmail(e.target.value, e);
  };

  const handleRemoveEmail = (index) => {
    const newEmail = emails?.filter((_, i) => i !== index);
    setEmails(newEmail);
    setFieldValue("email", newEmail?.map(t => t.email));
  };

  return (
    <>
      <div className='modal-body p-4 agency-dashboard-overview'>
        <div className='title-list-block'>
          <h5 className='mb-0'><span><NotesTitleIcons /></span>Create New Note</h5>
        </div>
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
          {/* <input
            type="text"
            name="title"
            className="form-control"
            placeholder='Title'
            onChange={handleChange}
          /> */}
          <TextEditorSection
            placeholder="Write your note"
            config={CommentEditorConfig}
            value={values?.comment ?? ''}
            onChange={(val) => setFieldValue("comment", val || null)}
          />
          {/* <div className='icons-list-hover'>
            <ToolTipCustom className="icons-item" values="Invite collaborators" icons={<div onClick={() => handleModalShow('collaborators')}><CollaboratorsIcon /></div>} />
            <ToolTipCustom className="icons-item" values="Change Color" icons={<div onClick={() => handleModalShow('color')}><NotesColorIcon /></div>} />
            <ToolTipCustom className="icons-item" values="Reminders" icons={<RemindersIcon />} />
            <ToolTipCustom className="icons-item" values="Archived Notes" icons={<ArchiveNoteIcon />} />
            <ToolTipCustom className="icons-item" values="Marks as not-important" icons={<MarkeNotImportantIcon />} />
          </div> */}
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
        <div className="form-group mb-4">
          <label className="form-label">Select color</label>
          <div className='notes-color-card'>
            {isArrayValid(colorOptions)?.map((item, i) => {
              return (
                <div key={i} className={`color-item ${item?.value === values?.color_code ? 'active' : ''}`} onClick={() => setFieldValue("color_code", item?.value || null)}>
                  <span style={{ backgroundColor: item?.color }}><i className="ri-check-double-line"></i></span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="form-group">
          <button className="btn btn-sm btn-primary rounded-2 min-100 gap-2" disabled={isProcessing} onClick={handleSubmit}>
            Create {isProcessing && <Spinner className="ms-2" size="sm" />}
          </button>
          <button className='btn btn-sm btn-secondary rounded-2 min-100 ms-2' onClick={handleClose}>Cancel</button>
        </div>
      </div>
      <Modal backdropClassName="backdrop-overly" backdrop="static" keyboard={false} className="agency-overview-modal note-add-feature" size={keyName === 'collaborators' ? 'lg' : 'md'} show={addModalShow} onHide={handleModalClose} centered>
        <>
          <div className={'modal-body p-4 agency-dashboard-overview h-auto'}>
            <div className='title-list-block'>
              <h5 className='mb-0'>{keyName === 'color' ? 'Change background color' : 'Invite collaborators'}</h5>
            </div>
            <div className='mb-4'>
              {keyName === 'color' ?
                <div className='notes-color-card'>
                  {isArrayValid(colorOptions)?.map((item, i) => {
                    return (
                      <div key={i} className={`color-item ${item?.value === values?.color_code ? 'active' : ''}`} onClick={() => setFieldValue("color_code", item?.value || null)}>
                        <span style={{ backgroundColor: item?.color }}><i className="ri-check-double-line"></i></span>
                      </div>
                    );
                  })}
                </div> :
                keyName === 'collaborators' ?
                  <>
                    <div className="email-input-tag">
                      {isArrayValid(emails)?.map((item, index) => (
                        <div className="tag-item" key={index}>
                          <span className="text">{item?.email}</span>
                          <span className="close" onClick={() => handleRemoveEmail(index)}>&times;</span>
                        </div>
                      ))}
                      <input type="text" name="email" placeholder="Type E-mail address" className="tags-input" onKeyDown={handleKeyDown} onBlur={handleFocusOut} onChange={() => setFieldTouched("email", true)} />
                    </div>
                    {errors?.email && touched?.email && (<small className="text-danger">{errors?.email}</small>)}
                  </>
                  : ''}
            </div>
            <div className="form-group">
              <button className="btn btn-sm btn-primary rounded-2 min-100 gap-2" disabled={keyName === 'collaborators' ? emails?.length === 0 || errors?.email : ''} onClick={handleModalClose}> {keyName === 'collaborators' ? 'Invite' : 'Save'} </button>
              <button className='btn btn-sm btn-secondary rounded-2 min-100 ms-2' onClick={handleModalClose}>Cancel</button>
            </div>
          </div>
        </>
      </Modal>
    </>
  );
}

export default AddCommentModal