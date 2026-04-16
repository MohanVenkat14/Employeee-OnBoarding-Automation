import React, { useState } from "react";
import OnboardingTable from "./components/OnboardingTable";
import OnboardingDetails from "./components/OnboardingDetails";
import AssetsTable from "./components/AssetsTable";
import AssetDetails from "./components/AssetDetails";
import "./components/styles.css";

function App() {
  const [view, setView] = useState("onboarding");
  const [selected, setSelected] = useState(null);

  return (
    <div className="app-container">
      <h1 className="title">Employee Management Dashboard</h1>

      {/* Navigation */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => { setView("onboarding"); setSelected(null); }}>
          Onboarding
        </button>

        <button onClick={() => { setView("assets"); setSelected(null); }}>
          Assets
        </button>
      </div>

      <div className="main-layout">
        {view === "onboarding" ? (
          <>
            <OnboardingTable onSelect={setSelected} selected={selected} />
           
            <OnboardingDetails record={selected} />
          </>
        ) : (
          <>
            <AssetsTable onSelect={setSelected} selected={selected} />
            <AssetDetails record={selected} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;