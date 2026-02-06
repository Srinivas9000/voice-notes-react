import React, { useState, useRef, useEffect } from "react";

function Recorder({ addNote }) {
  const [recording, setRecording] = useState(false);
  const [title, setTitle] = useState("");
  const [seconds, setSeconds] = useState(0);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  // 🔹 Format time MM:SS
  const formatTime = (time) => {
    const mins = String(Math.floor(time / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorderRef.current = new MediaRecorder(stream);

    mediaRecorderRef.current.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm"
      });

      audioChunksRef.current = [];
      const audioURL = URL.createObjectURL(audioBlob);

      addNote(audioURL, title || "Untitled Voice Note");
      setTitle("");
      setSeconds(0);
    };

    // ▶ Start timer
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    mediaRecorderRef.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    clearInterval(timerRef.current);
    setRecording(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="recorder">

      {/* 📝 Note Title Card */}
      <div className="title-card">
        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={recording}
        />
      </div>

      {!recording ? (
        <button onClick={startRecording} className="btn start">
          🎤 Start Recording
        </button>
      ) : (
        <button onClick={stopRecording} className="btn stop">
          ⏹ Stop Recording
        </button>
      )}

      {/* ⏱ Recording Timer */}
      {recording && (
        <div className="timer">
          ⏱ Recording Time: <strong>{formatTime(seconds)}</strong>
        </div>
      )}
    </div>
  );
}

export default Recorder;
