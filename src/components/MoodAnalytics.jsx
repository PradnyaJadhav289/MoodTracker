function MoodAnalytics({ moodStats }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Mood Analytics 📊</h2>

      {Object.keys(moodStats).length === 0 ? (
        <p>No data yet.</p>
      ) : (
        Object.entries(moodStats).map(([mood, count]) => (
          <div key={mood}>
            <strong>{mood}</strong>: {count}
            <div
              style={{
                height: "10px",
                width: `${count * 30}px`,
                backgroundColor: "black",
                margin: "5px auto"
              }}
            />
          </div>
        ))
      )}
    </div>
  );
}

export default MoodAnalytics;
