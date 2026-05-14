import JoditEditor from 'jodit-react'
import React, { useState } from 'react'
import { LeadEditorConfig } from '../../../../../components/EditorToolbar'
import { DeleteIcon, FilesIcon, NotesIcon, PinIcon } from '../../../../../components/icons/icons'
import { isArrayValid } from '../../../../../helper'

const NotesTab = ({ setNotes, notes }) => {
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editContent, setEditContent] = useState("");

  // ✅ Delete Note
  const handleDelete = (id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  // ✅ Start Edit
  const handleEdit = (id, text) => {
    setEditingNoteId(id);
    setEditContent(text);
  };

  // ✅ Save Edit
  const handleSaveEdit = () => {
    if (!editContent.trim()) return;
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === editingNoteId ? { ...note, text: editContent } : note
      )
    );
    setEditingNoteId(null);
    setEditContent("");
  };

  const handleCancelEdit = () => {
    const originalNote = notes.find(n => n.id === editingNoteId);
    setEditContent(originalNote?.text || "");
    setEditingNoteId(null);
  };
  return (
    <>
      <div className='chat-items-list note-items-list'>
        {isArrayValid(notes)?.map((note) => (
          <div key={note?.id} className="chat-item" style={{ "--color": "#FFF6D6" }}>
            <div className="chat-file-icon"><FilesIcon /></div>
            <div className="chat-chart-item">
              <div className='d-flex justify-content-between gap-2 mb-2'>
                <div className="date-author-name">
                  {note.date} &nbsp; • &nbsp; {note.author}
                </div>
                <div className="chat-action-btn">
                  <div className='icons'><PinIcon /></div>
                  <div className='icons' onClick={() => handleEdit(note.id, note.text)}><NotesIcon /></div>
                  <div className='icons' onClick={() => handleDelete(note.id)}>
                    <DeleteIcon />
                  </div>
                </div>
              </div>
              {editingNoteId === note.id ? (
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
                  dangerouslySetInnerHTML={{ __html: note.text }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default NotesTab