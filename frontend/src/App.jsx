import React from "react";
import DashboardSummary from "./components/DashboardSummary";

function App() {
  return (
    <div>
      <h1>e-Kredit Pranata TI</h1>
      <DashboardSummary kredit={0} status="Belum Ada" notif={[]} />
    </div>
  );
}

export default App;