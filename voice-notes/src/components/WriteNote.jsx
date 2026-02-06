import React, { useState } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/github.css";
import { useEffect } from "react";

function WriteNote({ addTextNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    document.querySelectorAll("pre code").forEach((block) => {
      hljs.highlightAuto(block.textContent);
    });
  }, []);

  const handleAdd = () => {
    if (!title || !content) return;
    addTextNote(title, content);
    setTitle("");
    setContent("");
  };

  return (
    <div className="write-note">
      <h3>📝 Write Note</h3>

      <input
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <button onClick={handleAdd} className="btn save">
        ➕ Add Note
      </button>
    </div>
  );
}

export default WriteNote;
