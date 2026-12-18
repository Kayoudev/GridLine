import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  service: string;
  version: string;
}

function App() {
  const [apiStatus, setApiStatus] = useState("connecting");

  useEffect(() => {
    fetch("/api/health")

      .then ((response) => {
        if (!response.ok) {
          throw new Error("API unavailable");
        }
        return response.json();
      })
      
      .then ((data: HealthResponse) => {
        setApiStatus(data.status);
      })

      .catch(() => {
        setApiStatus("offline");
      });
  }, []);

  return (
    <main className="min-h-screen bg-[#101820] text-[#E7EBF0]">
  
      <header className="flex items-center justify-between border-b border-[#293747] px-8 py-5">

        <div>
          <h1 className="text-2xl font-bold tracking-[0.2em]">
            GridLine
          </h1>
  
          <p className="mt-1 text-xs tracking-widest text-[#8494A6]">
            Motorsport Race Control
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm">
  
          <span
            className={`h-2 w-2 rounded-full ${
              apiStatus === "online"
                ? "bg-green-500"
                : apiStatus === "offline"
                  ? "bg-red-500"
                  : "bg-yellow-500"
            }`}
          />
  
          <span className="text-[#AAB7C5]">
            API {apiStatus.toUpperCase()}
          </span>
  
        </div>
      </header>
  

      <div className="p-8">

        <div className="mb-8">
  
          <p className="text-sm tracking-widest text-[#3671C6]">
            SYSTEM OVERVIEW
          </p>
  
          <h2 className="mt-2 text-3xl font-semibold">
            Welcome to GridLine
          </h2>
  
          <p className="mt-2 text-[#8494A6]">
            Motorsport Race Control & Data Platform
          </p>
  
        </div>
  

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  
          {[
            {
              name: "Live Timing",
              description: "Live session timing and driver standings",
            },
            {
              name: "Race Control",
              description: "Flags, incidents and race events",
            },
            {
              name: "Strategy Monitor",
              description: "Tyre compounds and pit stop analysis",
            },
            {
              name: "Telemetry",
              description: "Vehicle performance and telemetry data",
            },
            {
              name: "Track Map",
              description: "Circuit layout and driver positions",
            },
            {
              name: "Weather",
              description: "Track and environmental conditions",
            },
          ].map((item) => (

            <div
              key={item.name}
              className="rounded-lg border border-[#293747] bg-[#18232F] p-5 transition hover:border-[#3671C6]"
            >
  
              <h3 className="font-semibold">
                {item.name}
              </h3>
  
              <p className="mt-2 text-sm text-[#8494A6]">
                {item.description}
              </p>
  
              <span className="mt-5 inline-block text-xs tracking-wider text-[#3671C6]">
                MODULE INITIALIZED
              </span>
  
            </div>
  
          ))}
  
        </div>
      </div>
  

      <footer className="border-t border-[#293747] px-8 py-4 text-xs text-[#647587]">
        GRIDLINE v0.1.0 — DEVELOPMENT ENVIRONMENT
      </footer>
  
    </main>
  );
}

export default App;