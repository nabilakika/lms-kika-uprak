"use client";

import { useState } from "react";

export default function GuruDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  return (
    <div>
      <h1>Dashboard Guru</h1>

      <button onClick={() => setActiveMenu("Dashboard")}>
        Dashboard
      </button>

      <button onClick={() => setActiveMenu("Materi")}>
        Materi
      </button>

      <button onClick={() => setActiveMenu("Tugas")}>
        Tugas
      </button>

      <p>Menu aktif: {activeMenu}</p>
    </div>
  );
}