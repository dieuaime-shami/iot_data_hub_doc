"use client";

import { useState } from "react";

export default function Home() {
  const [active, setActive] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const docsData = [
    {
      id: "overview",
      name: "Overview",
      tagline: "Overview System",
      title: "Build enterprise data workflows seamlessly",
      description: "Connect your external field hardware, route incoming streams safely across telemetry networks, and map real-time operational data views instantly into unified cloud environments."
    },
    {
      id: "device-setup",
      name: "Devices",
      tagline: "Hardware Configuration",
      title: "Connect endpoints and workspaces securely",
      description: "IoTDataHub offers simple management features to keep active device parameters structured elegantly.",
      cards: [
        { badge: "Registry Suite", title: "Centralized Lists", desc: "Seamlessly discover, audit, search and locate all registered project systems dynamically." },
        { badge: "Data Channels", title: "Route Ingestion", desc: "Map targeted hardware sensor feeds over to processing nodes without any runtime coding modifications required." },
        { badge: "Identity Protocol", title: "Token Shielding", desc: "Utilize access keys on every machine payload transaction to strictly block peripheral exploits." }
      ]
    },
    {
      id: "channels-&-routes",
      name: "Channels",
      tagline: "Networking Engines",
      title: "Event routing syntax and structural design",
      description: "Define operational behavior maps to correctly steer payload sequences dynamically down to remote visual dashboard terminals.",
      codeBlock: `We are developing \nthis page for\nStudent's and \nDeveloper's reference.`
    },
    {
      id: "alerts-&-rules",
      name: "Subscriptions",
      tagline: "Incident Rules",
      title: "Monitor status shifts and operational anomalies",
      description: "Deploy real-time rule assertions over active channel telemetry streams to watch for threshold disruptions.",
      cards: [
        { title: "Threshold Triggers", desc: "Instantly alert active engineers if parameters spike beyond target safe boundaries." },
        { title: "Webhook Dispatches", desc: "Relay incident warning records directly downstream to monitoring slack nodes, email servers, or messaging relays." },
        { title: "System Logs", desc: "Maintain precise historic validation audit records summarizing past hardware faults." }
      ]
    },
    {
      id: "api-reference",
      name: "Account",
      tagline: "Core Variables",
      title: "System Token Definitions",
      description: "Verify global core variables config variables applied across internal app layouts.",
      codeBlock: `We are developing \nthis page for\nStudent's and \nDeveloper's reference.`
    }
  ];

  const currentPage = docsData.find((item) => item.id === active) || docsData[0];

  const handleSelectMenu = (id: string) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div className="w-full min-h-screen bg-[#0f172a] text-slate-50 flex flex-col font-sans">
      
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#0f172a]/90 backdrop-blur-md">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 grid place-items-center rounded bg-[#ff7227] text-slate-50 font-extrabold text-lg">D</div>
            <span className="font-bold text-base text-slate-50 hidden sm:block">IoTDataHub Docs</span>
          </div>
          <div className="hidden md:flex flex-1 max-w-md relative items-center mx-4">
            <input type="search" placeholder="Search documentation…" className="w-full py-1.5 pl-3 pr-14 rounded border border-slate-800 bg-[#0f172a] text-sm text-slate-50 placeholder:text-slate-300 focus:border-[#ff7227]" />
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={() => handleSelectMenu("api-reference")} className="px-3 py-1.5 border border-slate-800 rounded text-xs font-medium text-slate-400 hover:text-slate-50 hover:bg-[#0f172a] cursor-pointer">Feedback</button>
            <button onClick={() => handleSelectMenu("device-setup")} className="px-3 py-1.5 rounded text-xs font-medium text-slate-50 bg-[#ff7227] hover:bg-[#d34006] cursor-pointer">Learn</button>
          </div>
        </div>
      </header>

      <div className="w-full border-b border-slate-800 bg-[#0f172a] block md:hidden sticky top-16 z-40">
        <button onClick={() => setMenuOpen(!menuOpen)} className="w-full px-4 h-11 flex items-center gap-2 text-left text-xs sm:text-sm font-medium text-slate-400 hover:text-slate-50 cursor-pointer">
          <svg className={`w-4 h-4 text-[#ff7227] transform ${menuOpen ? "rotate-90" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          <span>Menu</span>
          <span className="ml-auto text-[11px] bg-[#111827] text-[#ff7227] px-2 py-0.5 rounded font-semibold">
            {currentPage.name}
          </span>
        </button>
        
        {menuOpen && (
          <div className="w-full bg-[#111b2e] border-t border-slate-800 py-2 px-4 flex flex-col gap-0.5">
            {docsData.map((item) => (
              <button 
                key={item.id} 
                onClick={() => handleSelectMenu(item.id)} 
                className={`w-full text-left px-3 py-2.5 rounded text-xs font-medium cursor-pointer ${active === item.id ? "bg-[#ff7227]/10 text-[#ff7227] font-semibold" : "text-slate-400 hover:text-slate-50"}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row flex-1">
        
        <aside className="hidden md:block w-64 lg:w-72 border-r border-slate-800 bg-[#0f172a] md:sticky md:top-16 md:h-[calc(100vh-4rem)] overflow-y-auto px-4 py-8 lg:pl-8 lg:pr-4">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase text-[#ff7227] mb-0.5">Using IoTDataHub</p>
              <p className="text-slate-300 text-xs m-0">Features & Ecosystem</p>
            </div>
            
            <nav className="flex flex-col gap-0.5">
              {docsData.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => setActive(item.id)} 
                  className={`w-full block text-left px-3 py-1.5 rounded text-sm font-medium cursor-pointer ${active === item.id ? "bg-[#ff7227] text-slate-100 font-semibold" : "text-slate-400 hover:text-slate-50 hover:bg-[#0f172a]"}`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        </aside>

      
        <main className="flex-1 min-w-0 px-4 sm:px-6 md:px-8 lg:px-12 py-6 md:py-10 max-w-3xl">
          <article className="w-full flex flex-col gap-6">
            
         
            <div>
              <span className="text-xs font-bold text-[#ff7227] uppercase">{currentPage.tagline}</span>
              <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-slate-100 m-0 mt-2 leading-tight">
                {currentPage.title}
              </h1>
              <p className="text-slate-400 text-sm sm:text-base lg:text-lg m-0 mt-4 leading-relaxed font-light">
                {currentPage.description}
              </p>
            </div>

        
            {active === "overview" && (
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setActive("device-setup")} className="px-4 py-2 rounded text-xs sm:text-sm font-semibold text-slate-100 bg-[#ff7227] hover:bg-[#d34006] cursor-pointer">Getting Started Flow</button>
                <button onClick={() => setActive("channels-&-routes")} className="px-4 py-2 rounded text-xs sm:text-sm font-semibold text-slate-400 border border-slate-800 bg-transparent hover:text-slate-50 hover:bg-[#0f172a] cursor-pointer">Explore Device Setup</button>
              </div>
            )}

           
            {currentPage.cards && (
              <div className="grid grid-cols-1 gap-4 mt-2">
                {currentPage.cards.map((card, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-lg border border-slate-800 bg-[#0f172a]">
                    {card.badge && (
                      <span className="inline-block text-[10px] font-mono font-bold text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded bg-[#0f172a] mb-2.5">
                        {card.badge}
                      </span>
                    )}
                    <h3 className="text-sm sm:text-base font-semibold text-slate-100 m-0 mb-1">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 m-0 leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            )}

         
            {currentPage.codeBlock && (
              <div className="p-4 sm:p-5 rounded-lg border border-slate-800 bg-[#0f172a] mt-2 w-full overflow-hidden">
                <h3 className="text-sm sm:text-base font-semibold text-slate-100 m-0 mb-1">Architecture Specifications</h3>
                <p className="text-xs sm:text-sm text-slate-400 m-0 mb-3">Structured data payload example schema:</p>
                <pre className="font-mono text-xs bg-[#111b2e] rounded-md p-3.5 sm:p-4 overflow-x-auto text-slate-100 border border-slate-800 shadow-inner leading-relaxed max-w-full">
                  {currentPage.codeBlock}
                </pre>
              </div>
            )}

          </article>
        </main>
      </div>
    </div>
  );
}