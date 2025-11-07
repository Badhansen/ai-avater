import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full space-y-8 text-center">
        {/* Logo Section */}
        <div className="space-y-4">
          <div className="inline-block p-6 border-2 border-umbrella-red rounded-full animate-pulse">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M40 20C30 20 20 25 20 35C20 35 20 40 40 40C60 40 60 35 60 35C60 25 50 20 40 20Z"
                fill="#DC143C"
              />
              <rect x="38" y="35" width="4" height="30" fill="#FFFFFF" />
              <path
                d="M38 65C38 65 30 65 30 72C30 72 30 75 38 75"
                stroke="#FFFFFF"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </div>

          <h1 className="text-5xl font-bold font-mono text-umbrella-red uppercase tracking-wider">
            Umbrella Corporation
          </h1>
          <p className="text-xl font-mono text-muted-foreground">
            AI Avatar System
          </p>
        </div>

        {/* Description */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground">
            A reusable Next.js component featuring an animated AI avatar with
            Umbrella Corporation aesthetic, complete with canvas-based
            animations, scanline effects, and cyberpunk styling.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left">
          {[
            "Canvas-based rendering with 60fps animations",
            "Animated waveform audio visualizer",
            "Scanline overlay & glitch effects",
            "Typing animation for messages",
            "Umbrella Corporation branding",
            "Fully typed with TypeScript",
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-umbrella-gray border border-umbrella-red/30 rounded"
            >
              <span className="text-umbrella-red text-xl">✓</span>
              <span className="font-mono text-sm">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-8">
          <Link
            href="/demo"
            className="inline-block px-8 py-4 bg-umbrella-red hover:bg-umbrella-red/80 text-white font-mono text-lg uppercase tracking-wider rounded transition-all hover:scale-105 hover:shadow-lg hover:shadow-umbrella-red/50"
          >
            View Interactive Demo
          </Link>
        </div>

        {/* Tech Stack */}
        <div className="pt-8 space-y-3">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            Built with
          </p>
          <div className="flex justify-center gap-4 text-sm font-mono text-umbrella-red">
            <span>Next.js 15</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span>shadcn/ui</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-12 text-xs font-mono text-muted-foreground">
          <p>[ CLASSIFIED - SECURITY LEVEL 5 REQUIRED ]</p>
        </div>
      </div>
    </main>
  );
}
