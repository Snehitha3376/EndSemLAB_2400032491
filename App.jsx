import React, { useState } from "react";

export default function StudentSearch() {
  const [query, setQuery] = useState("");

  const students = [
    { roll: "1001", name: "Alex" },
    { roll: "1002", name: "Brian" },
    { roll: "1003", name: "Sneha" },
    { roll: "1004", name: "David" }
  ];

  const filtered = students.filter(s =>
    (s.name + s.roll).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or roll..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <ul>
        {filtered.map(s => (
          <li key={s.roll}>
            {s.roll} - {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}