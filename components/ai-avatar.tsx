"use client";

import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface AIAvatarProps {
  message: string;
  isActive: boolean;
  size?: number;
  className?: string;
}

export const AIAvatar: React.FC<AIAvatarProps> = ({
  message,
  isActive,
  size = 400,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [displayedMessage, setDisplayedMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Typing animation effect
  useEffect(() => {
    if (!message) {
      setDisplayedMessage("");
      return;
    }

    setIsTyping(true);
    setDisplayedMessage("");
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex < message.length) {
        setDisplayedMessage((prev) => prev + message[currentIndex]);
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [message]);

  // Canvas animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;

    const drawUmbrellaLogo = (x: number, y: number, scale: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Umbrella top (red)
      ctx.fillStyle = "#DC143C";
      ctx.beginPath();
      ctx.arc(0, 0, 20, Math.PI, 0, false);
      ctx.fill();

      // Umbrella handle (white)
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 25);
      ctx.arc(-5, 25, 5, 0, Math.PI / 2);
      ctx.stroke();

      ctx.restore();
    };

    const drawScanlines = () => {
      ctx.save();
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = "#DC143C";
      for (let i = 0; i < size; i += 4) {
        const offset = (frame * 2) % 8;
        ctx.fillRect(0, i + offset, size, 2);
      }
      ctx.restore();
    };

    const drawGlitchEffect = () => {
      if (Math.random() > 0.97) {
        ctx.save();
        ctx.globalAlpha = 0.3;
        const glitchHeight = 5 + Math.random() * 20;
        const glitchY = Math.random() * size;

        ctx.fillStyle = "#DC143C";
        ctx.fillRect(0, glitchY, size, glitchHeight);

        ctx.fillStyle = "#00FFFF";
        ctx.fillRect(5, glitchY + 2, size - 10, glitchHeight - 4);

        ctx.restore();
      }
    };

    const drawWaveform = (
      centerX: number,
      centerY: number,
      radius: number,
      bars: number
    ) => {
      const barWidth = (Math.PI * 2) / bars;

      for (let i = 0; i < bars; i++) {
        const angle = i * barWidth - Math.PI / 2;
        const baseHeight = radius * 0.1;
        const maxHeight = radius * 0.3;

        let barHeight: number;
        if (isActive) {
          // Animated waveform when speaking
          const offset = (frame * 0.1 + i * 0.5) % (Math.PI * 2);
          barHeight = baseHeight + Math.sin(offset) * maxHeight;
        } else {
          // Minimal pulsing when idle
          barHeight = baseHeight * (1 + Math.sin(frame * 0.05) * 0.2);
        }

        const startX = centerX + Math.cos(angle) * radius;
        const startY = centerY + Math.sin(angle) * radius;
        const endX = centerX + Math.cos(angle) * (radius + barHeight);
        const endY = centerY + Math.sin(angle) * (radius + barHeight);

        // Gradient for bars
        const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
        gradient.addColorStop(0, "#DC143C");
        gradient.addColorStop(1, "#FF1744");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
    };

    const drawAvatar = () => {
      // Clear canvas
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, size, size);

      const centerX = size / 2;
      const centerY = size / 2;
      const avatarRadius = size * 0.25;

      // Draw outer glow
      const glowIntensity = isActive
        ? 0.3 + Math.sin(frame * 0.1) * 0.1
        : 0.15 + Math.sin(frame * 0.05) * 0.05;

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        avatarRadius,
        centerX,
        centerY,
        avatarRadius * 1.5
      );
      gradient.addColorStop(0, `rgba(220, 20, 60, ${glowIntensity})`);
      gradient.addColorStop(1, "rgba(220, 20, 60, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, avatarRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw main circle
      ctx.fillStyle = "#1A1A1A";
      ctx.beginPath();
      ctx.arc(centerX, centerY, avatarRadius, 0, Math.PI * 2);
      ctx.fill();

      // Draw pulsing border
      const pulseSize = isActive
        ? 3 + Math.sin(frame * 0.15) * 2
        : 2 + Math.sin(frame * 0.08) * 1;

      ctx.strokeStyle = "#DC143C";
      ctx.lineWidth = pulseSize;
      ctx.beginPath();
      ctx.arc(centerX, centerY, avatarRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw waveform
      drawWaveform(centerX, centerY, avatarRadius * 0.6, 32);

      // Draw center indicator
      if (isActive) {
        // Pulsing center when active
        const centerRadius = 8 + Math.sin(frame * 0.2) * 3;
        ctx.fillStyle = "#DC143C";
        ctx.beginPath();
        ctx.arc(centerX, centerY, centerRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(centerX, centerY, centerRadius * 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Static center when idle
        ctx.fillStyle = "#DC143C";
        ctx.beginPath();
        ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Umbrella logo watermark
      drawUmbrellaLogo(size - 50, size - 50, 0.8);

      // Draw scanlines overlay
      drawScanlines();

      // Occasional glitch effect
      drawGlitchEffect();

      frame++;
    };

    const animate = () => {
      drawAvatar();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [size, isActive]);

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {/* Canvas Container */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className="rounded-lg shadow-2xl shadow-umbrella-red/20"
          style={{
            imageRendering: "crisp-edges",
          }}
        />

        {/* Status indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/80 px-3 py-1.5 rounded border border-umbrella-red/30">
          <div
            className={cn(
              "w-2 h-2 rounded-full",
              isActive
                ? "bg-umbrella-red animate-pulse"
                : "bg-muted-foreground/50"
            )}
          />
          <span className="text-xs font-mono text-umbrella-red uppercase tracking-wider">
            {isActive ? "ACTIVE" : "STANDBY"}
          </span>
        </div>
      </div>

      {/* Message Display Card */}
      <Card className="w-full max-w-2xl border-umbrella-red/30 bg-black/50 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-mono text-umbrella-red uppercase tracking-wider flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-umbrella-red rounded-full animate-pulse" />
            UMBRELLA CORPORATION - AI SYSTEM
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="font-mono text-sm leading-relaxed min-h-[60px]">
            {displayedMessage || (
              <span className="text-muted-foreground italic">
                Awaiting input...
              </span>
            )}
            {isTyping && (
              <span className="inline-block w-2 h-4 ml-1 bg-umbrella-red animate-pulse" />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Bar */}
      <div className="flex gap-4 text-xs font-mono text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="text-umbrella-red">●</span>
          <span>STATUS: OPERATIONAL</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-umbrella-red">●</span>
          <span>SYS: v2.1.0</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-umbrella-red">●</span>
          <span>SECURE LINK: ACTIVE</span>
        </div>
      </div>
    </div>
  );
};
