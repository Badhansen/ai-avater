"use client";

import { useState } from "react";
import { AIAvatar } from "@/components/ai-avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function DemoPage() {
  const [message, setMessage] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [input, setInput] = useState("");

  // Simulated AI responses
  const aiResponses = [
    "Welcome to the Umbrella Corporation AI system. How may I assist you today?",
    "Analyzing data... All systems operational. Security protocols are active.",
    "T-Virus research data has been updated. Access level: CLASSIFIED.",
    "Biohazard containment measures are in place. Facility status: SECURE.",
    "Neural network synchronization complete. Ready for advanced queries.",
    "Accessing mainframe... Database connection established. What information do you require?",
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Simulate sending and receiving message
    setIsActive(true);

    // Simulate AI processing
    setTimeout(() => {
      const response =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];
      setMessage(response);

      // Keep active for duration of message
      setTimeout(() => {
        setIsActive(false);
      }, response.length * 50);
    }, 1000);

    setInput("");
  };

  const handleQuickAction = (action: string) => {
    setIsActive(true);

    let response = "";
    switch (action) {
      case "status":
        response =
          "System Status: All operational parameters within normal range. Security: Level 5. Network: Connected.";
        break;
      case "scan":
        response =
          "Initiating biometric scan... Scan complete. No anomalies detected. Clearance: AUTHORIZED.";
        break;
      case "report":
        response =
          "Generating daily report... 47 experiments in progress. 12 requiring immediate attention. 3 critical alerts.";
        break;
    }

    setMessage(response);
    setTimeout(() => {
      setIsActive(false);
    }, response.length * 50);
  };

  return (
    <div className="min-h-screen bg-umbrella-dark p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 py-8">
          <h1 className="text-4xl font-bold font-mono text-umbrella-red uppercase tracking-wider">
            Umbrella Corporation
          </h1>
          <p className="text-lg font-mono text-muted-foreground">
            AI Avatar System - Interactive Demo
          </p>
          <div className="flex justify-center gap-2 text-xs font-mono text-umbrella-red">
            <span>[ AUTHORIZED ACCESS ONLY ]</span>
          </div>
        </div>

        {/* Main Avatar Component */}
        <div className="flex justify-center">
          <AIAvatar
            message={message}
            isActive={isActive}
            size={400}
            className="w-full"
          />
        </div>

        {/* Interactive Controls */}
        <Card className="border-umbrella-red/30 bg-black/50 backdrop-blur">
          <CardContent className="p-6 space-y-6">
            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter command or query..."
                  className="flex-1 bg-umbrella-gray border border-umbrella-red/30 rounded px-4 py-3 font-mono text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-umbrella-red focus:ring-1 focus:ring-umbrella-red"
                  disabled={isActive}
                />
                <button
                  type="submit"
                  disabled={isActive || !input.trim()}
                  className="px-6 py-3 bg-umbrella-red hover:bg-umbrella-red/80 disabled:bg-umbrella-red/30 disabled:cursor-not-allowed text-white font-mono text-sm uppercase tracking-wider rounded transition-colors"
                >
                  {isActive ? "Processing..." : "Send"}
                </button>
              </div>
            </form>

            {/* Quick Actions */}
            <div className="space-y-3">
              <div className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                Quick Actions:
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleQuickAction("status")}
                  disabled={isActive}
                  className="px-4 py-2 bg-umbrella-gray border border-umbrella-red/30 hover:border-umbrella-red hover:bg-umbrella-red/10 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono text-xs uppercase tracking-wider rounded transition-all"
                >
                  System Status
                </button>
                <button
                  onClick={() => handleQuickAction("scan")}
                  disabled={isActive}
                  className="px-4 py-2 bg-umbrella-gray border border-umbrella-red/30 hover:border-umbrella-red hover:bg-umbrella-red/10 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono text-xs uppercase tracking-wider rounded transition-all"
                >
                  Biometric Scan
                </button>
                <button
                  onClick={() => handleQuickAction("report")}
                  disabled={isActive}
                  className="px-4 py-2 bg-umbrella-gray border border-umbrella-red/30 hover:border-umbrella-red hover:bg-umbrella-red/10 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono text-xs uppercase tracking-wider rounded transition-all"
                >
                  Daily Report
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Documentation */}
        <Card className="border-umbrella-red/30 bg-black/50 backdrop-blur">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-lg font-mono text-umbrella-red uppercase tracking-wider">
              Component Integration
            </h3>

            <div className="space-y-4 text-sm font-mono">
              <div>
                <div className="text-muted-foreground mb-2">
                  Basic Usage:
                </div>
                <pre className="bg-umbrella-gray p-4 rounded overflow-x-auto border border-umbrella-red/20">
                  <code>{`import { AIAvatar } from "@/components/ai-avatar";

export default function MyComponent() {
  const [message, setMessage] = useState("");
  const [isActive, setIsActive] = useState(false);

  return (
    <AIAvatar
      message={message}
      isActive={isActive}
      size={400}
      className="w-full"
    />
  );
}`}</code>
                </pre>
              </div>

              <div>
                <div className="text-muted-foreground mb-2">Props:</div>
                <ul className="space-y-2 text-xs">
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">●</span>
                    <span>
                      <code className="text-umbrella-red">message</code>: string
                      - The AI response text to display
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">●</span>
                    <span>
                      <code className="text-umbrella-red">isActive</code>:
                      boolean - Whether avatar is currently speaking
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">●</span>
                    <span>
                      <code className="text-umbrella-red">size?</code>: number -
                      Canvas size (default 400x400)
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">●</span>
                    <span>
                      <code className="text-umbrella-red">className?</code>:
                      string - Additional styling
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-muted-foreground mb-2">Features:</div>
                <ul className="space-y-2 text-xs">
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>Animated waveform visualizer synced to state</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>Pulsing red glow and border effects</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>Scanline overlay and glitch effects</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>Umbrella Corporation logo watermark</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>Typing animation for incoming messages</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-umbrella-red">✓</span>
                    <span>60fps canvas animations with cleanup</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs font-mono text-muted-foreground py-4">
          <p>Umbrella Corporation © 2025 - All Rights Reserved</p>
          <p className="mt-1 text-umbrella-red">
            [ CLASSIFIED - SECURITY LEVEL 5 REQUIRED ]
          </p>
        </div>
      </div>
    </div>
  );
}
