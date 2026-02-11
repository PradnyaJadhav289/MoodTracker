import { useState, useEffect, useMemo } from "react";
import MoodSelector from "./components/MoodSelector";
import MoodForm from "./components/MoodForm";
import MoodHistory from "./components/Moodhistory.jsx";
import MoodAnalytics from "./components/MoodAnalytics";

const moodColors = {
  happy: "#FFD93D",
  sad: "#6C9BCF",
  angry: "#FF6B6B",
  neutral: "#B0BEC5",
  tired: "#9575CD"
};

function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState(() => {
    const stored = localStorage.getItem("moods");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("moods", JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    if (selectedMood) {
      document.body.style.backgroundColor = moodColors[selectedMood];
    }
  }, [selectedMood]);

  const handleSubmit = () => {
    if (!selectedMood) return alert("Select a mood!");

    const newEntry = {
      id: Date.now(),
      mood: selectedMood,
      note,
      date: new Date().toLocaleDateString()
    };

    setEntries(prev => [...prev, newEntry]);
    setNote("");
    setSelectedMood(null);
  };

  const moodStats = useMemo(() => {
    return entries.reduce((acc, curr) => {
      acc[curr.mood] = (acc[curr.mood] || 0) + 1;
      return acc;
    }, {});
  }, [entries]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>MoodMirror 🌈</h1>

      <MoodSelector
        selectedMood={selectedMood}
        setSelectedMood={setSelectedMood}
      />

      <MoodForm note={note} setNote={setNote} handleSubmit={handleSubmit} />

      <MoodAnalytics moodStats={moodStats} />

      <MoodHistory entries={entries} />
    </div>
  );
}

export default App;
