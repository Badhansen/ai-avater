# AI Avatar - Umbrella Corporation

A reusable Next.js component featuring an animated AI avatar with Umbrella Corporation aesthetic, complete with canvas-based animations, scanline effects, and cyberpunk styling.

## Features

- ✅ **Canvas-based rendering** with 60fps animations using `requestAnimationFrame`
- ✅ **Animated waveform visualizer** that syncs to avatar state
- ✅ **Umbrella Corporation branding** with red (#DC143C) and white theme
- ✅ **Scanline overlay** and **glitch effects** for cyberpunk aesthetic
- ✅ **Typing animation** for incoming messages
- ✅ **Multiple animation states**: Idle, Speaking, and Processing
- ✅ **Fully typed** with TypeScript
- ✅ **shadcn/ui** components for consistent UI
- ✅ **Proper cleanup** on component unmount

## Installation

This project uses Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Component Usage

### Basic Example

```tsx
import { AIAvatar } from "@/components/ai-avatar";
import { useState } from "react";

export default function MyComponent() {
  const [message, setMessage] = useState("Welcome to Umbrella Corporation");
  const [isActive, setIsActive] = useState(false);

  return (
    <AIAvatar
      message={message}
      isActive={isActive}
      size={400}
      className="w-full"
    />
  );
}
```

### Props Interface

```typescript
interface AIAvatarProps {
  message: string;      // The AI response text to display
  isActive: boolean;    // Whether avatar is currently speaking
  size?: number;        // Canvas size (default 400x400)
  className?: string;   // Additional Tailwind classes
}
```

### Animation States

1. **Idle**: Gentle pulsing red glow with minimal waveform movement
2. **Speaking** (`isActive={true}`): Animated waveform bars synced to text, pulsing center indicator
3. **Processing**: Uses the active state with a loading message

## Component Architecture

### Canvas Animations

The component uses HTML5 Canvas with `requestAnimationFrame` for smooth 60fps animations:

- **Avatar Circle**: Circular design with pulsing red border
- **Waveform Visualizer**: 32 animated bars radiating from center
- **Umbrella Logo**: Vector-drawn watermark in corner
- **Scanlines**: Animated overlay moving down the canvas
- **Glitch Effects**: Randomized visual glitches for cyberpunk feel

### React Hooks

- `useRef`: Canvas element manipulation and animation frame tracking
- `useEffect`: Animation loops and typing animation
- Proper cleanup on unmount to prevent memory leaks

## Demo

Run the development server and visit:

- `/` - Landing page with component overview
- `/demo` - Interactive demo with chat interface

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **HTML5 Canvas** - Graphics rendering

## Customization

### Colors

The Umbrella Corporation color scheme is defined in `tailwind.config.ts`:

```typescript
colors: {
  umbrella: {
    red: "#DC143C",
    white: "#FFFFFF",
    dark: "#0A0A0A",
    gray: "#1A1A1A",
  },
}
```

### Canvas Size

Adjust the `size` prop to change canvas dimensions:

```tsx
<AIAvatar message={message} isActive={isActive} size={600} />
```

### Animation Speed

Modify animation speeds in `components/ai-avatar.tsx`:

- Typing speed: Line 30 (`30ms` interval)
- Pulse speed: Line 113 (`frame * 0.15`)
- Waveform speed: Line 123 (`frame * 0.1`)

## File Structure

```
/home/user/ai-avater/
├── app/
│   ├── demo/
│   │   └── page.tsx          # Interactive demo
│   ├── globals.css           # Global styles & CSS variables
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── ai-avatar.tsx         # Main AIAvatar component
│   └── ui/
│       └── card.tsx          # shadcn Card component
├── lib/
│   └── utils.ts              # Utility functions
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## License

This project is for demonstration purposes.

---

**Umbrella Corporation © 2025 - All Rights Reserved**

[ CLASSIFIED - SECURITY LEVEL 5 REQUIRED ]
