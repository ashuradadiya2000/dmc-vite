import React, { useState } from 'react'
import { isArrayValid } from '../../../../../helper';

const TimeLineTab = ({ setTimeLineData, timeLineData }) => {

  // ✅ Start Edit
  const handleEdit = (id, text) => {
    // setEditingNoteId(id);
    // setEditContent(text);
  };

  const handleDelete = (id) => {
    // setTimeLineData(prevNotes => prevNotes.filter(note => note.id !== id));
  };
  return (
    <div className='chat-items-list emails-block'>
      {isArrayValid(timeLineData)?.map((el) => (
        <div key={el?.id} className="chat-item" style={{ "--color": "#F4F4F4" }}>
          <div className="chat-file-icon">{el?.icons}</div>
          <div className="chat-chart-item">
            <div className='d-flex justify-content-between gap-2'>
              <div className='d-flex align-items-center gap-1 flex-wrap'>
                <div className="chat-message-text" dangerouslySetInnerHTML={{ __html: el?.text }} />
                {el?.price ? <div className="price-text">₹{el?.price}</div> : <>&nbsp; - &nbsp;<div className="dec-text">{el?.name}</div></>}
              </div>
              {el?.dueDate ? <div className="chat-action-btn">
                Due Date - {el?.dueDate}
              </div> : ''}
            </div>
            <div className="date-author-name mt-1">
              {el?.author} &nbsp; - &nbsp; {el?.starDate}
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

export default TimeLineTab