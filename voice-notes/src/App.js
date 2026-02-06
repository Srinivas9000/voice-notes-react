import React, { useState, useEffect } from "react";
import Recorder from "./components/Recorder";
import NotesList from "./components/NotesList";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("voiceNotes")) || [];
    setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("voiceNotes", JSON.stringify(notes));
  }, [notes]);

const addNote = (audioURL, title) => {
  const newNote = {
    id: Date.now(),
    audioURL,
    title,
    createdAt: new Date().toLocaleString()
  };
  setNotes([newNote, ...notes]);
};

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const renameNote = (id, newTitle) => {
    setNotes(
      notes.map(note =>
        note.id === id ? { ...note, title: newTitle } : note
      )
    );
  };

  return (
    <div className="app">
      <h1>🎙️ Voice Notes</h1>
      <Recorder addNote={addNote} />
      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        renameNote={renameNote}
      />
    </div>
  );
}

export default App;
