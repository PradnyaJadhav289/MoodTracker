const moods = [
  { type: "happy", emoji: "😄" },
  { type: "sad", emoji: "😢" },
  { type: "angry", emoji: "😡" },
  { type: "neutral", emoji: "😐" },
  { type: "tired", emoji: "😴" }
];

function MoodSelector({ selectedMood, setSelectedMood }) {
  return (
    <div>
      <h3>Select Your Mood</h3>
      {moods.map(mood => (
        <button
          key={mood.type}
          onClick={() => setSelectedMood(mood.type)}
          style={{
            fontSize: "30px",
            margin: "10px",
            border:
              selectedMood === mood.type
                ? "3px solid black"
                : "1px solid gray"
          }}
        >
          {mood.emoji}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
