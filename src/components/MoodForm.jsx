import { useRef, useEffect } from "react";

function MoodForm({ note, setNote, handleSubmit }) {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      <textarea
        ref={inputRef}
        placeholder="Write something about your mood..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows="4"
        cols="40"
      />
      <br />
      <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
        Save Mood
      </button>
    </div>
  );
}

export default MoodForm;
