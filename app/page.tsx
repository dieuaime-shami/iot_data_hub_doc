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
      
     
    </div>
  );
}