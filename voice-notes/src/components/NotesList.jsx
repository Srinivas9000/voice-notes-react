import React, { useState } from "react";

function NotesList({ notes, deleteNote, renameNote }) {
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const startEdit = (note) => {
    setEditingId(note.id);
    setNewTitle(note.title);
  };

  const saveEdit = (id) => {
    renameNote(id, newTitle);
    setEditingId(null);
  };

  const downloadAudio = (url, title) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (notes.length === 0) {
    return <p className="empty">No voice notes yet</p>;
  }

  return (
    <div className="notes-list">
      {notes.map(note => (
        <div key={note.id} className="note-card">

          {editingId === note.id ? (
            <>
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="rename-input"
              />
              <button onClick={() => saveEdit(note.id)} className="btn save">
                💾 Save
              </button>
            </>
          ) : (
            <>
              <h3>{note.title}</h3>
              <audio controls src={note.audioURL}></audio>
              <p>{note.createdAt}</p>

              <div className="actions">
                <button onClick={() => startEdit(note)} className="btn rename">
                  ✏️ Rename
                </button>

                <button
                  onClick={() => downloadAudio(note.audioURL, note.title)}
                  className="btn download"
                >
                  ⬇️ Download
                </button>

                <button
                  onClick={() => deleteNote(note.id)}
                  className="btn delete"
                >
                  ❌ Delete
                </button>
              </div>
            </>
          )}

        </div>
      ))}
    </div>
  );
}

export default NotesList;
