"use client";

import { useEffect, useState } from "react";
import { connectWebSocket, disconnectWebSocket } from "@/lib/ws-client";
import { useStore } from "@/lib/store";
import ApInbox from "@/components/ApInbox";
import AgentBrain from "@/components/AgentBrain";
import TreasuryWidget from "@/components/TreasuryWidget";
import AttackFlash from "@/components/AttackFlash";
import InteractiveEval from "@/components/InteractiveEval";

export default function Home() {
  const [connected, setConnected] = useState(false);
  const evaluated = useStore((s) => s.evaluated);

  useEffect(() => {
    const shouldUseWebSocket = window.location.hostname === "localhost";
    if (shouldUseWebSocket) {
      connectWebSocket();
    } else {
      (window as unknown as Record<string, unknown>).__ws_connected = true;
    }

    // Check connection status
    const interval = setInterval(() => {
      setConnected(!!(window as unknown as Record<string, unknown>).__ws_connected);
    }, 1000);
    return () => {
      clearInterval(interval);
      if (shouldUseWebSocket) {
        disconnectWebSocket();
      }
    };
  }, []);

  // Update connection status from store
  useEffect(() => {
    if (evaluated > 0) setConnected(true);
  }, [evaluated]);

  // Pre-populate invoice list from the server's init message
  // The ws-client handles populating invoices as they're evaluated

  return (
    <div className="h-screen flex flex-col bg-bg-base">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-bg-elevated flex-shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-accent-amber tracking-wider font-mono">
            ARGUS
          </h1>
          <span className="text-xs text-text-muted bg-bg-row px-2 py-0.5 rounded font-mono">
            Hermes Agent · treasury ops
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Session ID */}
          <div className="text-xs text-text-muted font-mono">
            session: argus-demo-2026
          </div>

          {/* Connection status */}
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                connected ? "bg-signal-green" : "bg-signal-amber"
              }`}
            />
            <span className="text-xs text-text-muted font-mono">
              {connected ? "LIVE" : "WAITING"}
            </span>
          </div>

          {/* Clock */}
          <div className="text-xs text-text-muted font-mono" suppressHydrationWarning>
            {new Date().toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </div>
        </div>
      </header>

      {/* Three-pane body */}
      <main className="flex-1 grid grid-cols-[20rem_1fr_24rem] overflow-hidden">
        {/* Left: AP Inbox */}
        <div className="border-r border-border bg-bg-elevated overflow-hidden">
          <ApInbox />
        </div>

        {/* Center: Agent Brain */}
        <div className="overflow-hidden">
          <AgentBrain />
        </div>

        {/* Right: Treasury Widget */}
        <div className="border-l border-border bg-bg-elevated overflow-hidden">
          <TreasuryWidget />
        </div>
      </main>

      {/* Interactive Evaluation Panel */}
      <InteractiveEval />

      {/* Footer */}
      <footer className="h-8 flex items-center justify-between px-6 border-t border-border bg-bg-elevated flex-shrink-0">
        <div className="text-xs text-text-muted">
          Demo data: anonymised AP batch · launched by Hermes Agent
        </div>
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-signal-green" />
            egress proxy active
          </span>
          <span>|</span>
          <span>stripe test mode</span>
          <span>|</span>
          <span>NemoClaw-pattern enforcement</span>
        </div>
      </footer>

      {/* Attack Flash Overlay */}
      <AttackFlash />
    </div>
  );
}