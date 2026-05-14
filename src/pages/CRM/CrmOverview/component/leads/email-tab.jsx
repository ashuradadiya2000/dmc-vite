import React, { useState } from 'react'
import { isArrayValid } from '../../../../../helper';
import { EmailsIcon, DeleteIcon, UpdateEmailsIcon } from '../../../../../components/icons/icons';

const EmailTab = ({ setEmailData, emailData }) => {

  // ✅ Start Edit
  const handleEdit = (id, text) => {
    // setEditingNoteId(id);
    // setEditContent(text);
  };

  const handleDelete = (id) => {
    // setEmailData(prevNotes => prevNotes.filter(note => note.id !== id));
  };
  return (
    <div className='chat-items-list emails-block'>
      {isArrayValid(emailData)?.map((el) => (
        <div key={el?.id} className="chat-item" style={{ "--color": "#F4F4F4" }}>
          <div className="chat-file-icon"><EmailsIcon /></div>
          <div className="chat-chart-item">
            <div className='d-flex justify-content-between gap-2'>
              <div className='d-flex align-items-center gap-1 flex-wrap'>
                <div className="chat-message-text" dangerouslySetInnerHTML={{ __html: el.text }} />
                <div className="date-author-name">
                  &nbsp; • &nbsp; {el.author} &nbsp; • &nbsp; {el.date}
                </div>
              </div>
              <div className="chat-action-btn">
                <div className='icons' style={{ "--fillColor": "#165DF8" }} onClick={() => handleEdit(el.id, el.text)}><UpdateEmailsIcon /></div>
                {/* <div className='icons' style={{ "--fillColor": "#D93434" }} onClick={() => handleDelete(el.id)}>
                  <DeleteIcon />
                </div> */}
              </div>
            </div>
            {/* {editingNoteId === el.id ? (
              <>
                <JoditEditor
                  value={editContent}
                  config={LeadEditorConfig}
                  onChange={(value) => setEditContent(value)}
                />
                <div className="mt-2 gap-2 d-flex">
                  <button className="btn btn-sm btn-success rounded-2 min-100" onClick={handleSaveEdit}>Save</button>
                  <button className='btn btn-sm btn-danger rounded-2 min-100' onClick={handleCancelEdit}>Cancel</button>
                </div>
              </>
            ) : (
              <div
                className="chat-message-text"
                dangerouslySetInnerHTML={{ __html: el.text }}
              />
            )} */}
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmailTab