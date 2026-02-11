function MoodHistory({ entries }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Mood History</h2>

      {entries.length === 0 ? (
        <p>No moods recorded yet.</p>
      ) : (
        entries.map(entry => (
          <div
            key={entry.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
              borderRadius: "8px"
            }}
          >
            <h4>
              {entry.mood.toUpperCase()} - {entry.date}
            </h4>
            <p>{entry.note}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MoodHistory;
