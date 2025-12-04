import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import ErrorPage from "./Pages/ErrorPage";
import TrafficLights from "./components/TrafficLights";
import StatsBar from "./components/StatsBar";


function App() {
  const [stats, setStats] = useState({ red: 0, yellow: 0, green: 0 });

  return (
   
    <div className="min-h-screen bg-base-200 text-base-content font-sans flex flex-col items-center">
      
      
      <div className="w-full max-w-4xl mt-4 px-4">
        <Header />
      </div>

      
      <main className="flex flex-col items-center gap-8 py-8 w-full max-w-4xl px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route
            path="/vertical"
            element={
              
              <div className="flex flex-col items-center w-full gap-6">
                <StatsBar stats={stats} />
                <TrafficLights direction="vertical" onStatsChange={setStats} />
              </div>
            }
          />
          
          <Route
            path="/horizontal"
            element={
              
              <div className="flex flex-col items-center w-full gap-6">
                <StatsBar stats={stats} />
                <TrafficLights direction="horizontal" onStatsChange={setStats} />
              </div>
            }
          />
          
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;