import React, { useEffect, useState } from "react";
function CampusList() {
  const [campus, setCampus] = useState([]);
  useEffect(() => {
    fetch("http://localhost:5000/campus")
      .then((res) => res.json())
      .then((data) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const next7Days = new Date(today);
        next7Days.setDate(today.getDate() + 7);
        let upcomingCount = 0;
        let alertShown = sessionStorage.getItem("eventAlertShown");
        const processed = data
          .map((item) => {
            const match = item.description.match(
              /(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})(?:,\s*(\d{4}))?/i
            );
            if (!match) {
              return { ...item, upcoming: false };
            }
            const month = match[1];
            const day = match[2];
            const year = match[3] || today.getFullYear();
            const eventDate = new Date(`${month} ${day}, ${year}`);
            eventDate.setHours(0, 0, 0, 0);
            if (eventDate < today) return null;
            let upcoming = false;
            let daysLeft = null;
            if (eventDate <= next7Days) {
              upcoming = true;
              daysLeft = Math.ceil(
                (eventDate - today) / (1000 * 60 * 60 * 24)
              );
              upcomingCount++;
            }
            return { ...item, upcoming, daysLeft };
          })
          .filter(Boolean);
        if (upcomingCount > 0 && !alertShown) {
          alert(`📢 ${upcomingCount} upcoming campus event(s) this week!`);
          sessionStorage.setItem("eventAlertShown", "true");
        }

        setCampus(processed);
      })
      .catch(() => alert("Failed to load campus activities"));
  }, []);
  return (
    <div className="box">
      <h2>Campus Activities</h2>
      {campus.map((item) => (
        <div
          key={item._id}
          className="card"
          style={
            item.upcoming
              ? {
                  borderLeft: "6px solid #22c55e",
                  boxShadow: "0 0 20px rgba(34,197,94,0.5)",
                }
              : {}
          }
        >
          <h3>
            {item.title}
            {item.upcoming && (
              <span
                style={{
                  background: "#22c55e",
                  color: "#022c22",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  marginLeft: "10px",
                }}
              >
                {item.daysLeft === 0 ? "Today" : `${item.daysLeft} days left`}
              </span>
            )}
          </h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
export default CampusList;