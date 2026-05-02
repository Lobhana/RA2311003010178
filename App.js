import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [viewed, setViewed] = useState([]);

  useEffect(() => {
    // Dummy Data (since API requires authorization)
    const notifications = [
      { id: "1", type: "Placement", message: "Amazon hiring", timestamp: "2026-04-22 17:51:18" },
      { id: "2", type: "Result", message: "Mid sem result", timestamp: "2026-04-22 17:50:54" },
      { id: "3", type: "Event", message: "Tech fest", timestamp: "2026-04-22 17:50:06" },
      { id: "4", type: "Placement", message: "Google hiring", timestamp: "2026-04-22 17:49:42" },
      { id: "5", type: "Result", message: "Project review", timestamp: "2026-04-22 17:50:18" },
      { id: "6", type: "Event", message: "Farewell", timestamp: "2026-04-22 17:51:06" },
      { id: "7", type: "Result", message: "External exam", timestamp: "2026-04-22 17:50:30" },
      { id: "8", type: "Placement", message: "Microsoft hiring", timestamp: "2026-04-22 17:49:00" },
      { id: "9", type: "Result", message: "Assignment marks", timestamp: "2026-04-22 17:48:30" },
      { id: "10", type: "Event", message: "Workshop", timestamp: "2026-04-22 17:47:00" }
    ];

    // Priority Logic
    const getPriority = (type) => {
      if (type === "Placement") return 3;
      if (type === "Result") return 2;
      return 1;
    };

    const sorted = notifications
      .map((n) => ({
        ...n,
        priority: getPriority(n.type),
      }))
      .sort((a, b) => {
        if (b.priority !== a.priority) return b.priority - a.priority;
        return new Date(b.timestamp) - new Date(a.timestamp);
      });

    setData(sorted);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notification System</h2>

      {/* Filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>

      {/* Notifications */}
      {data
        .filter((item) => !filter || item.type === filter)
        .slice(0, 10)
        .map((item) => (
          <div
            key={item.id}
            onClick={() => {
              if (!viewed.includes(item.id)) {
                setViewed([...viewed, item.id]);
              }
            }}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
              backgroundColor: viewed.includes(item.id)
                ? "#d3d3d3"
                : "#ffffff",
              cursor: "pointer",
            }}
          >
            <h4>{item.type}</h4>
            <p>{item.message}</p>
            <small>{item.timestamp}</small>
          </div>
        ))}
    </div>
  );
}

export default App;