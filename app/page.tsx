"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", gap: "1.5rem", fontFamily: "sans-serif" }}>
      <p style={{ fontSize: "4rem", fontWeight: "bold" }}>{count}</p>
      <button onClick={() => setCount(count + 1)} style={{ padding: "0.75rem 2rem", fontSize: "1rem", cursor: "pointer", borderRadius: "8px", border: "1px solid #ccc" }}>
        +1
      </button>
    </div>
  );
}
