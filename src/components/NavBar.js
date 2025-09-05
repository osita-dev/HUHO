import { useState } from "react";

export default function NavBar() {
  const [active, setActive] = useState("all");

  const tabs = [
    { id: "all", label: "All" },
    { id: "tech", label: "Sandra Gallery" },
  ];

  return (
    <div className="top-navbar">
      <div className="tab-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`tab-item ${active === tab.id ? "active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
