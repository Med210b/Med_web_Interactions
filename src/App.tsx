import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, AnimatePresence, useScroll, animate, useInView } from 'motion/react';
import { Sparkles, Box, Zap, Focus, Magnet, Cuboid, Eye, Layers, RefreshCcw, Droplet, Cpu, Disc, Activity, Waves, Type, Layout, MousePointer2, Image as ImageIcon, AlignLeft, Check, Copy, Trash2, Heart, Volume2, Minus, ArrowLeft, Code } from 'lucide-react';
// @ts-ignore - Vite specific raw import
import appSource from './App.tsx?raw';

// --- 1. 3D Tilt Card ---
const TiltCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      onPointerMove={handleMouseMove}
      onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-64 w-full rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-8 shadow-2xl flex items-center justify-center cursor-crosshair"
    >
      <motion.div style={{ transform: "translateZ(70px)" }} className="w-20 h-20 rounded-2xl bg-amber-500/20 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)] border border-amber-500/50">
        <Box className="text-amber-400 w-10 h-10" />
      </motion.div>
    </motion.div>
  );
};

// --- 2. Glassmorphism Card ---
const GlassCard = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden rounded-3xl flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [-30, 30, -30], y: [-20, 20, -20] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-32 h-32 bg-purple-500 rounded-full blur-2xl opacity-70" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], x: [30, -30, 30], y: [20, -20, 20] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute w-32 h-32 bg-cyan-500 rounded-full blur-2xl opacity-70" 
        />
      </div>
      <div className="relative z-10 w-full h-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
        <Sparkles className="text-white w-12 h-12 drop-shadow-lg" />
      </div>
    </div>
  );
};

// --- 3. Glowing Border Card ---
const GlowCard = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl overflow-hidden bg-neutral-950 p-[2px] group">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#000000_0%,#000000_50%,#3b82f6_100%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
      />
      <div className="relative h-full w-full bg-neutral-900 rounded-[22px] flex items-center justify-center z-10">
        <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)]">
          <Zap className="text-blue-400 w-10 h-10" />
        </div>
      </div>
    </div>
  );
};

// --- 4. 3D Flip Card ---
const FlipCard3D = () => {
  return (
    <div className="group relative h-64 w-full cursor-pointer" style={{ perspective: "1000px" }}>
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center [backface-visibility:hidden]">
          <div className="flex flex-col items-center gap-3">
            <RefreshCcw className="text-emerald-400 w-10 h-10" />
            <span className="text-emerald-400 font-medium">Hover to Flip</span>
          </div>
        </div>
        <div className="absolute inset-0 rounded-3xl bg-emerald-900/20 border border-emerald-500/30 flex items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex flex-col items-center gap-3">
            <Sparkles className="text-emerald-300 w-10 h-10" />
            <span className="text-emerald-300 font-medium text-center px-4">3D Backface Revealed!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 5. Spotlight Hover Card ---
const SpotlightCard = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <div
      onPointerMove={handleMouseMove}
      className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 overflow-hidden flex items-center justify-center"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(168, 85, 247, 0.4),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <Focus className="text-purple-400 w-10 h-10" />
        <span className="text-purple-200 font-medium">Dynamic Spotlight</span>
      </div>
    </div>
  );
};

// --- 6. Magnetic Element ---
const MagneticCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.5);
    y.set((e.clientY - centerY) * 0.5);
  };

  return (
    <div 
      onPointerMove={handleMouseMove} 
      onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }}
      className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        ref={ref}
        style={{ x: springX, y: springY }}
        className="w-32 h-32 rounded-full bg-pink-500/20 border border-pink-500/50 flex flex-col items-center justify-center gap-2 shadow-[0_0_40px_rgba(236,72,153,0.2)] cursor-pointer"
      >
        <Magnet className="text-pink-400 w-8 h-8" />
        <span className="text-pink-300 font-medium text-sm">Pull Me</span>
      </motion.div>
    </div>
  );
};

// --- 7. Isometric 3D Layers ---
const IsometricLayers = () => {
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center cursor-pointer overflow-hidden perspective-1000">
      <div className="relative w-32 h-32 [transform-style:preserve-3d] [transform:rotateX(60deg)_rotateZ(-45deg)] transition-transform duration-500 group-hover:[transform:rotateX(60deg)_rotateZ(-45deg)_translateZ(20px)]">
        <div className="absolute inset-0 bg-cyan-900/40 border border-cyan-500/30 rounded-2xl transition-transform duration-500 group-hover:[transform:translateZ(-40px)] shadow-2xl" />
        <div className="absolute inset-0 bg-cyan-800/60 border border-cyan-400/50 rounded-2xl transition-transform duration-500 group-hover:[transform:translateZ(0px)] backdrop-blur-sm" />
        <div className="absolute inset-0 bg-cyan-500/80 border border-cyan-300 rounded-2xl transition-transform duration-500 group-hover:[transform:translateZ(40px)] flex items-center justify-center shadow-[0_20px_50px_rgba(6,182,214,0.5)]">
          <Cuboid className="text-white w-10 h-10 [transform:rotateX(-60deg)_rotateZ(45deg)]" />
        </div>
      </div>
    </div>
  );
};

// --- 8. Deep Parallax Card ---
const ParallaxDepthCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5);
    y.set(e.clientY / rect.height - 0.5);
  };

  return (
    <motion.div
      onPointerMove={handleMouseMove}
      onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-64 w-full rounded-3xl bg-gradient-to-br from-indigo-900 to-neutral-900 border border-indigo-500/30 p-6 shadow-2xl flex items-center justify-center cursor-crosshair"
    >
      <motion.div style={{ transform: "translateZ(20px)" }} className="absolute inset-4 rounded-2xl border border-white/10 bg-white/5" />
      <motion.div style={{ transform: "translateZ(60px)" }} className="absolute text-center pointer-events-none">
        <h3 className="text-4xl font-black text-white/20 uppercase tracking-widest">DEPTH</h3>
      </motion.div>
      <motion.div style={{ transform: "translateZ(100px)" }} className="relative z-10 w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center shadow-[0_20px_40px_rgba(99,102,241,0.6)]">
        <Eye className="text-white w-8 h-8" />
      </motion.div>
    </motion.div>
  );
};

// --- 9. 3D Spinning Cube ---
const SpinningCube = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="relative w-20 h-20 [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 bg-pink-500/40 border-2 border-pink-500 [transform:translateZ(40px)] flex items-center justify-center backdrop-blur-sm"><Box className="text-white w-6 h-6"/></div>
        <div className="absolute inset-0 bg-purple-500/40 border-2 border-purple-500 [transform:rotateY(180deg)_translateZ(40px)] backdrop-blur-sm" />
        <div className="absolute inset-0 bg-cyan-500/40 border-2 border-cyan-500 [transform:rotateY(90deg)_translateZ(40px)] backdrop-blur-sm" />
        <div className="absolute inset-0 bg-emerald-500/40 border-2 border-emerald-500 [transform:rotateY(-90deg)_translateZ(40px)] backdrop-blur-sm" />
        <div className="absolute inset-0 bg-amber-500/40 border-2 border-amber-500 [transform:rotateX(90deg)_translateZ(40px)] backdrop-blur-sm" />
        <div className="absolute inset-0 bg-red-500/40 border-2 border-red-500 [transform:rotateX(-90deg)_translateZ(40px)] backdrop-blur-sm" />
      </motion.div>
    </div>
  );
};

// --- 10. 3D Book Fold ---
const FoldCard = () => {
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
      <div className="relative w-32 h-40 flex justify-end [transform-style:preserve-3d] group-hover:[transform:translateX(16px)] transition-transform duration-500">
        <div className="absolute inset-0 bg-rose-900 rounded-xl border border-rose-700 flex items-center justify-center shadow-2xl">
          <Sparkles className="text-rose-300 w-8 h-8" />
        </div>
        <div className="absolute inset-0 bg-rose-500 rounded-xl border border-rose-400 origin-left transition-transform duration-700 group-hover:[transform:rotateY(-140deg)] flex items-center justify-center shadow-xl z-10 [backface-visibility:hidden]">
          <span className="text-white font-bold tracking-widest">BOOK</span>
        </div>
        <div className="absolute inset-0 bg-rose-600 rounded-xl border border-rose-500 origin-left transition-transform duration-700 [transform:rotateY(180deg)] group-hover:[transform:rotateY(40deg)] flex items-center justify-center z-0 [backface-visibility:hidden]">
        </div>
      </div>
    </div>
  );
};

// --- 11. 3D Floating Gallery ---
const FloatingGallery = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <div 
      onPointerMove={handleMouseMove}
      onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }}
      className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-crosshair" 
      style={{ perspective: '800px' }}
    >
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <div style={{ transform: "translateZ(-60px)" }} className="absolute w-16 h-16 bg-pink-500/20 rounded-xl border border-pink-500/50 -ml-20 -mt-16 blur-[2px]" />
        <div style={{ transform: "translateZ(0px)" }} className="absolute w-24 h-32 bg-purple-500/40 rounded-xl border border-purple-500/50 flex items-center justify-center backdrop-blur-md shadow-xl">
          <Layers className="text-white w-8 h-8" />
        </div>
        <div style={{ transform: "translateZ(80px)" }} className="absolute w-20 h-20 bg-cyan-500/60 rounded-xl border border-cyan-400 shadow-2xl ml-20 mt-16 flex items-center justify-center backdrop-blur-sm">
          <Box className="text-white w-8 h-8" />
        </div>
      </motion.div>
    </div>
  );
};

// --- 12. 3D Extruded Text ---
const ExtrudedText = () => {
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer">
      <div className="text-5xl font-black text-white transition-all duration-500 group-hover:-translate-y-3 group-hover:-translate-x-3 group-hover:text-pink-100"
           style={{
             textShadow: `
               1px 1px 0 #ec4899,
               2px 2px 0 #ec4899,
               3px 3px 0 #ec4899,
               4px 4px 0 #ec4899,
               5px 5px 0 #ec4899,
               6px 6px 0 #ec4899,
               7px 7px 0 #be185d,
               8px 8px 20px rgba(236,72,153,0.6)
             `
           }}>
        3D TEXT
      </div>
    </div>
  );
};

// --- 13. 3D Carousel ---
const Carousel3D = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden" style={{ perspective: '800px' }}>
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="relative w-16 h-24 [transform-style:preserve-3d]"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div 
            key={i} 
            className="absolute inset-0 bg-indigo-500/40 border border-indigo-400 rounded-xl flex items-center justify-center backdrop-blur-sm" 
            style={{ transform: `rotateY(${i * 72}deg) translateZ(80px)` }}
          >
            <Disc className="text-white w-6 h-6" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 14. Gooey Liquid Effect ---
const GooeyEffect = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
      <div className="w-full h-full flex items-center justify-center" style={{ filter: 'url(#goo)' }}>
        <motion.div 
          animate={{ x: [-40, 40, -40] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
          className="absolute w-20 h-20 bg-fuchsia-500 rounded-full flex items-center justify-center"
        >
          <Droplet className="text-white w-8 h-8" />
        </motion.div>
        <motion.div 
          animate={{ x: [40, -40, 40] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
          className="absolute w-20 h-20 bg-fuchsia-500 rounded-full" 
        />
      </div>
      <svg className="absolute hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

// --- 15. Cyberpunk Glitch ---
const GlitchCard = () => {
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer">
      <div className="relative text-4xl font-black text-white uppercase tracking-widest flex items-center gap-3">
        <Cpu className="w-10 h-10 group-hover:animate-pulse" />
        <div className="relative">
          <span className="absolute inset-0 text-red-500 translate-x-[3px] opacity-0 group-hover:opacity-100 transition-opacity mix-blend-screen animate-[bounce_0.1s_infinite]">CYBER</span>
          <span className="absolute inset-0 text-cyan-500 -translate-x-[3px] opacity-0 group-hover:opacity-100 transition-opacity mix-blend-screen animate-[pulse_0.15s_infinite]">CYBER</span>
          <span className="relative z-10">CYBER</span>
        </div>
      </div>
    </div>
  );
};

// --- 16. Dark Neumorphism ---
const NeumorphismCard = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-[#171717] border border-neutral-800/50 flex items-center justify-center overflow-hidden">
      <div className="w-28 h-28 rounded-full bg-[#171717] flex items-center justify-center transition-all duration-300 hover:shadow-[inset_6px_6px_12px_#0a0a0a,inset_-6px_-6px_12px_#242424] shadow-[6px_6px_12px_#0a0a0a,-6px_-6px_12px_#242424] cursor-pointer text-neutral-500 hover:text-emerald-400">
        <Activity className="w-10 h-10 transition-colors duration-300" />
      </div>
    </div>
  );
};

// --- 17. Aurora Background (NEW) ---
const AuroraCard = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
          backgroundSize: "400% 400%",
        }}
      />
      <div className="relative z-10 bg-neutral-950/50 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
        <span className="text-white font-bold tracking-widest">AURORA</span>
      </div>
    </div>
  );
};

// --- 18. Infinite Marquee (NEW) ---
const InfiniteMarquee = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-neutral-900 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-neutral-900 to-transparent z-10" />
      
      <motion.div
        animate={{ x: [0, -1036] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-8 items-center"
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="text-4xl font-black text-neutral-700 uppercase outline-text">
            SCROLLING
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 19. Morphing Blob (NEW) ---
const MorphingBlob = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
      <motion.div
        animate={{
          borderRadius: [
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "30% 70% 70% 30% / 30% 30% 70% 70%",
            "60% 40% 30% 70% / 60% 30% 70% 40%"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="w-32 h-32 bg-gradient-to-tr from-violet-500 to-fuchsia-500 shadow-[0_0_40px_rgba(139,92,246,0.5)] flex items-center justify-center"
      >
        <Waves className="text-white w-8 h-8" />
      </motion.div>
    </div>
  );
};

// --- 20. Synthwave Grid (NEW) ---
const SynthwaveGrid = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-950 border border-neutral-800 flex items-center justify-center overflow-hidden" style={{ perspective: '500px' }}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pink-500/20 z-10" />
      <motion.div
        animate={{ backgroundPosition: ["0px 0px", "0px 40px"] }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="absolute w-[200%] h-[200%] -left-[50%] -top-[50%] opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ec4899 1px, transparent 1px),
            linear-gradient(to bottom, #ec4899 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'rotateX(60deg) translateZ(-50px)',
        }}
      />
      <div className="relative z-20 text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
        RETRO
      </div>
    </div>
  );
};

// --- 21. Shimmer Skeleton (NEW) ---
const ShimmerSkeleton = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col justify-center p-8 gap-4 overflow-hidden">
      <div className="w-16 h-16 rounded-full bg-neutral-800 relative overflow-hidden">
        <motion.div animate={{ x: ["-100%", "200%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full" />
      </div>
      <div className="w-3/4 h-4 rounded-full bg-neutral-800 relative overflow-hidden">
        <motion.div animate={{ x: ["-100%", "200%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.2 }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full" />
      </div>
      <div className="w-1/2 h-4 rounded-full bg-neutral-800 relative overflow-hidden">
        <motion.div animate={{ x: ["-100%", "200%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.4 }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full" />
      </div>
    </div>
  );
};

// --- 22. Typewriter Effect (NEW) ---
const TypewriterEffect = () => {
  const text = "Hello, World!";
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden font-mono text-2xl text-emerald-400">
      <div className="flex items-center">
        <span>{"> "}</span>
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1, delay: index * 0.1, repeat: Infinity, repeatDelay: 3 }}
          >
            {char}
          </motion.span>
        ))}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
          className="w-3 h-6 bg-emerald-400 ml-1 inline-block"
        />
      </div>
    </div>
  );
};

// --- 23. Neon Pulse Button (NEW) ---
const NeonPulseButton = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(59, 130, 246, 0.7)",
            "0 0 0 20px rgba(59, 130, 246, 0)",
          ]
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full border border-blue-400"
      >
        PULSE
      </motion.button>
    </div>
  );
};

// --- 24. Stacked Cards (NEW) ---
const StackedCards = () => {
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer">
      <div className="relative w-32 h-40">
        <motion.div className="absolute inset-0 bg-neutral-800 border border-neutral-700 rounded-xl transition-transform duration-300 group-hover:-translate-y-4 group-hover:rotate-[-5deg]" />
        <motion.div className="absolute inset-0 bg-neutral-700 border border-neutral-600 rounded-xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-[5deg]" />
        <motion.div className="absolute inset-0 bg-white text-black font-bold rounded-xl flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:translate-y-2">
          TOP
        </motion.div>
      </div>
    </div>
  );
};

// --- 25. Text Reveal Stagger (NEW) ---
const TextRevealStagger = () => {
  const words = ["Reveal", "Hidden", "Text"];
  return (
    <div className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center overflow-hidden cursor-pointer">
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden h-12">
          <motion.div
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            className="text-4xl font-black text-white uppercase"
          >
            {word}
          </motion.div>
        </div>
      ))}
    </div>
  );
};

// --- 26. Ripple Click (NEW) ---
const RippleClick = () => {
  const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([]);

  const handleClick = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipples([...ripples, { x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() }]);
  };

  return (
    <div onClick={handleClick} className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-pointer">
      <span className="text-neutral-500 pointer-events-none">Click Anywhere</span>
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationComplete={() => setRipples(r => r.filter(i => i.id !== ripple.id))}
            className="absolute w-20 h-20 bg-white/30 rounded-full pointer-events-none"
            style={{ left: ripple.x - 40, top: ripple.y - 40 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- 27. Bento Grid Mini (NEW) ---
const BentoGridMini = () => {
  return (
    <div className="relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 p-4 flex flex-col gap-2 overflow-hidden">
      <div className="flex gap-2 h-1/2">
        <motion.div whileHover={{ scale: 0.95 }} className="w-2/3 bg-orange-500/20 border border-orange-500/30 rounded-2xl flex items-center justify-center cursor-pointer"><Layout className="text-orange-400" /></motion.div>
        <motion.div whileHover={{ scale: 0.95 }} className="w-1/3 bg-blue-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center cursor-pointer"><AlignLeft className="text-blue-400" /></motion.div>
      </div>
      <div className="flex gap-2 h-1/2">
        <motion.div whileHover={{ scale: 0.95 }} className="w-1/3 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center cursor-pointer"><Type className="text-emerald-400" /></motion.div>
        <motion.div whileHover={{ scale: 0.95 }} className="w-2/3 bg-purple-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center cursor-pointer"><ImageIcon className="text-purple-400" /></motion.div>
      </div>
    </div>
  );
};

// --- 28. Hover Image Reveal (NEW) ---
const HoverImageReveal = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div 
      onPointerMove={handleMouseMove}
      className="group relative h-64 w-full rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden cursor-none"
    >
      <span className="text-neutral-500 font-medium">Hover to Reveal</span>
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute top-0 left-0 w-32 h-32 -ml-16 -mt-16 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden rounded-2xl shadow-2xl border border-white/20"
      >
        <img src="https://picsum.photos/seed/abstract/200/200" alt="Reveal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </motion.div>
    </div>
  );
};

// --- 29. Swipeable Tinder Cards ---
const SwipeCards = () => {
  const [cards, setCards] = useState([3, 2, 1]);
  return (
    <div className="relative h-64 w-full flex items-center justify-center overflow-hidden bg-neutral-900 rounded-3xl border border-neutral-800">
      <AnimatePresence>
        {cards.map((card, index) => {
          const isFront = index === cards.length - 1;
          return (
            <motion.div
              key={card}
              drag={isFront ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (Math.abs(info.offset.x) > 100) {
                  setCards(cards.filter(c => c !== card));
                }
              }}
              initial={{ scale: 0.8, y: 20, opacity: 0 }}
              animate={{ scale: 1 - (cards.length - 1 - index) * 0.05, y: (cards.length - 1 - index) * -10, opacity: 1 }}
              exit={{ x: 200, opacity: 0, transition: { duration: 0.2 } }}
              className="absolute w-40 h-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl flex items-center justify-center text-4xl font-bold text-white cursor-grab active:cursor-grabbing"
            >
              {card}
            </motion.div>
          );
        })}
      </AnimatePresence>
      {cards.length === 0 && (
        <button onClick={() => setCards([3, 2, 1])} className="text-neutral-400 flex items-center gap-2 hover:text-white transition-colors">
          <RefreshCcw className="w-4 h-4"/> Reset
        </button>
      )}
    </div>
  );
};

// --- 30. Expandable FAB ---
const ExpandableFAB = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <div className="relative">
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.button initial={{ opacity: 0, y: 0 }} animate={{ opacity: 1, y: -60 }} exit={{ opacity: 0, y: 0 }} className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-cyan-400 shadow-lg border border-neutral-700 hover:bg-neutral-700 transition-colors"><ImageIcon className="w-4 h-4"/></motion.button>
              <motion.button initial={{ opacity: 0, x: 0, y: 0 }} animate={{ opacity: 1, x: -50, y: -40 }} exit={{ opacity: 0, x: 0, y: 0 }} className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-pink-400 shadow-lg border border-neutral-700 hover:bg-neutral-700 transition-colors"><Type className="w-4 h-4"/></motion.button>
              <motion.button initial={{ opacity: 0, x: 0, y: 0 }} animate={{ opacity: 1, x: 50, y: -40 }} exit={{ opacity: 0, x: 0, y: 0 }} className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-amber-400 shadow-lg border border-neutral-700 hover:bg-neutral-700 transition-colors"><Layers className="w-4 h-4"/></motion.button>
            </>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="relative z-10 w-14 h-14 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-purple-500/30 active:scale-95 transition-transform"
        >
          <div className="w-4 h-0.5 bg-white absolute" />
          <div className="w-0.5 h-4 bg-white absolute" />
        </motion.button>
      </div>
    </div>
  );
};

// --- 31. Hold to Confirm ---
const HoldToConfirm = () => {
  const [isComplete, setIsComplete] = useState(false);
  const progress = useMotionValue(0);
  const width = useTransform(progress, [0, 100], ["0%", "100%"]);
  
  const handlePointerDown = () => {
    if(isComplete) return;
    animate(progress, 100, { duration: 1.5 });
  };
  
  const handlePointerUp = () => {
    if(progress.get() < 100) {
      animate(progress, 0, { duration: 0.3 });
    }
  };

  useEffect(() => {
    return progress.on("change", (v) => {
      if (v >= 100) setIsComplete(true);
    });
  }, [progress]);

  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <motion.button
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden w-48 h-14 rounded-2xl bg-neutral-800 border border-neutral-700 flex items-center justify-center select-none touch-none"
      >
        <motion.div style={{ width }} className="absolute left-0 top-0 bottom-0 bg-emerald-500/20" />
        <span className="relative z-10 font-medium text-neutral-200 flex items-center gap-2">
          {isComplete ? <><Check className="w-4 h-4 text-emerald-400"/> Confirmed</> : "Hold to Confirm"}
        </span>
      </motion.button>
      {isComplete && (
        <button onClick={() => { setIsComplete(false); progress.set(0); }} className="absolute bottom-4 text-xs text-neutral-500 hover:text-neutral-300">Reset</button>
      )}
    </div>
  );
};

// --- 32. Animated Tab Bar ---
const AnimatedTabBar = () => {
  const [active, setActive] = useState(0);
  const tabs = [
    { icon: <Layout className="w-5 h-5" />, label: "Home" },
    { icon: <Activity className="w-5 h-5" />, label: "Activity" },
    { icon: <Box className="w-5 h-5" />, label: "Saved" },
  ];
  return (
    <div className="relative h-64 w-full flex items-end justify-center bg-neutral-900 rounded-3xl border border-neutral-800 p-6 pb-8">
      <div className="flex items-center gap-2 bg-neutral-950 p-2 rounded-2xl border border-neutral-800 shadow-xl">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative px-4 py-3 rounded-xl flex items-center gap-2 transition-colors ${active === i ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
          >
            {active === i && (
              <motion.div layoutId="tab-bubble" className="absolute inset-0 bg-white/10 rounded-xl" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
            )}
            <span className="relative z-10">{tab.icon}</span>
            {active === i && <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} className="relative z-10 text-sm font-medium overflow-hidden whitespace-nowrap">{tab.label}</motion.span>}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- 33. Pull to Refresh ---
const PullToRefresh = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 50], [0, 1]);
  const rotate = useTransform(y, [0, 50], [0, 180]);

  const handleDragEnd = () => {
    if (y.get() > 50) {
      setIsRefreshing(true);
      setTimeout(() => setIsRefreshing(false), 2000);
    }
  };

  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
        <motion.div style={{ opacity, rotate }} className="text-neutral-400">
          <RefreshCcw className={`w-6 h-6 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
        </motion.div>
      </div>
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.4}
        onDragEnd={handleDragEnd}
        style={{ y }}
        className="w-full h-full bg-neutral-800 rounded-3xl border border-neutral-700 flex items-center justify-center cursor-grab active:cursor-grabbing flex-col gap-4 shadow-xl z-10"
      >
        <div className="w-12 h-1.5 bg-neutral-600 rounded-full" />
        <p className="text-neutral-400 font-medium">Pull me down</p>
      </motion.div>
    </div>
  );
};

// --- 34. Dynamic Island ---
const DynamicIsland = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-start justify-center bg-neutral-900 rounded-3xl border border-neutral-800 pt-8">
      <motion.div
        layout
        onClick={() => setExpanded(!expanded)}
        className="bg-black rounded-[32px] cursor-pointer overflow-hidden flex items-center shadow-2xl border border-neutral-800"
        animate={{
          width: expanded ? 280 : 120,
          height: expanded ? 80 : 36,
          borderRadius: expanded ? 24 : 32
        }}
        transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {!expanded ? (
            <motion.div key="collapsed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-between w-full px-3">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex gap-1">
                <div className="w-1 h-3 bg-white rounded-full animate-pulse" />
                <div className="w-1 h-2 bg-white rounded-full animate-pulse delay-75" />
                <div className="w-1 h-4 bg-white rounded-full animate-pulse delay-150" />
              </div>
            </motion.div>
          ) : (
            <motion.div key="expanded" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-between w-full px-5 h-full">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
                  <Type className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-neutral-400">Now Playing</span>
                  <span className="text-sm font-medium text-white">Mobile UI</span>
                </div>
              </div>
              <Activity className="w-5 h-5 text-green-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

// --- 35. Swipe to Delete ---
const SwipeToDelete = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden">
      <div className="relative w-72 h-20 bg-red-500 rounded-2xl flex items-center justify-end px-6 overflow-hidden shadow-inner">
        <Trash2 className="w-6 h-6 text-white" />
        <motion.div
          drag="x"
          dragConstraints={{ left: -80, right: 0 }}
          dragElastic={0.2}
          className="absolute inset-0 bg-neutral-800 flex items-center px-4 rounded-2xl border border-neutral-700 cursor-grab active:cursor-grabbing shadow-lg"
        >
          <div className="w-12 h-12 bg-neutral-700 rounded-full mr-4" />
          <div className="flex-1">
            <div className="h-3 w-24 bg-neutral-600 rounded-full mb-2" />
            <div className="h-2 w-16 bg-neutral-700 rounded-full" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// --- 36. Bottom Sheet ---
const BottomSheet = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden">
      <button onClick={() => setIsOpen(true)} className="px-6 py-3 bg-[#171717] text-neutral-300 font-medium rounded-xl shadow-[4px_4px_10px_#0a0a0a,-4px_-4px_10px_#242424] hover:shadow-[inset_4px_4px_10px_#0a0a0a,inset_-4px_-4px_10px_#242424] transition-all duration-300">
        Open Sheet
      </button>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/60 z-10 backdrop-blur-sm" />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              drag="y" dragConstraints={{ top: 0 }} dragElastic={0.2} onDragEnd={(e, info) => { if (info.offset.y > 50) setIsOpen(false); }}
              className="absolute bottom-0 left-0 right-0 h-48 bg-neutral-800 rounded-t-3xl z-20 flex flex-col items-center pt-3 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="w-12 h-1.5 bg-neutral-600 rounded-full mb-6 cursor-grab" />
              <p className="text-neutral-300 font-medium">Drag down to close</p>
              <div className="w-full px-6 mt-6 flex flex-col gap-3">
                <div className="h-10 w-full bg-neutral-700 rounded-xl" />
                <div className="h-10 w-full bg-neutral-700 rounded-xl" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 37. Story Ring ---
const StoryRing = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <div className="relative w-28 h-28 rounded-full p-1 bg-[conic-gradient(from_0deg,#f9ce34,#ee2a7b,#6228d7,#f9ce34)] animate-[spin_4s_linear_infinite]">
        <div className="w-full h-full bg-neutral-900 rounded-full p-1 animate-[spin_4s_linear_infinite_reverse]">
          <img src="https://picsum.photos/seed/avatar/100/100" alt="Avatar" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
    </div>
  );
};

// --- 38. Micro-interaction Like ---
const LikeButton = () => {
  const [liked, setLiked] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <motion.button
        onClick={() => setLiked(!liked)}
        whileTap={{ scale: 0.8 }}
        className="relative flex items-center justify-center w-20 h-20 rounded-full bg-neutral-800 shadow-xl border border-neutral-700"
      >
        <AnimatePresence>
          {liked && (
            <motion.div initial={{ scale: 0, opacity: 1 }} animate={{ scale: 2.5, opacity: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="absolute inset-0 bg-pink-500 rounded-full pointer-events-none" />
          )}
        </AnimatePresence>
        <Heart className={`w-10 h-10 transition-colors duration-300 relative z-10 ${liked ? 'text-pink-500 fill-pink-500' : 'text-neutral-500 fill-transparent'}`} />
      </motion.button>
    </div>
  );
};

// --- 39. Squishy Volume Slider ---
const SquishySlider = () => {
  const x = useMotionValue(0);
  const width = useTransform(x, [0, 160], ["10%", "100%"]);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <div className="flex items-center gap-4">
        <Volume2 className="w-5 h-5 text-neutral-500" />
        <div className="w-48 h-8 bg-neutral-800 rounded-full relative overflow-hidden shadow-inner">
          <motion.div style={{ width }} className="absolute left-0 top-0 bottom-0 bg-cyan-400" />
          <motion.div drag="x" dragConstraints={{ left: 0, right: 160 }} dragElastic={0.4} style={{ x }} className="absolute top-0 bottom-0 w-8 bg-white rounded-full shadow-md cursor-grab active:cursor-grabbing" />
        </div>
      </div>
    </div>
  );
};

// --- 40. Jiggle Icons (iOS Style) ---
const JiggleIcons = () => {
  const [jiggling, setJiggling] = useState(false);
  const icons = [1, 2, 3, 4];
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" onClick={() => setJiggling(false)}>
      <div className="grid grid-cols-2 gap-6">
        {icons.map(i => (
          <motion.div
            key={i}
            onPanStart={() => setJiggling(true)}
            animate={jiggling ? { rotate: [-2, 2, -2] } : { rotate: 0 }}
            transition={jiggling ? { repeat: Infinity, duration: 0.25, delay: i * 0.05 } : {}}
            className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg cursor-pointer flex items-center justify-center"
          >
            <Box className="w-6 h-6 text-white/50" />
            <AnimatePresence>
              {jiggling && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -top-2 -left-2 w-6 h-6 bg-neutral-300 rounded-full border-2 border-neutral-900 flex items-center justify-center text-black cursor-pointer hover:bg-white">
                  <Minus className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      {!jiggling && <p className="absolute bottom-4 text-xs text-neutral-500">Drag an icon to jiggle</p>}
    </div>
  );
};

// --- 41. Holographic Card ---
const HolographicCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width * 100);
    y.set((e.clientY - rect.top) / rect.height * 100);
  };
  const background = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.8) 0%, transparent 50%), linear-gradient(135deg, #ff00ff 0%, #00ffff 50%, #ffff00 100%)`;
  
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div
        onPointerMove={handleMouseMove}
        whileHover={{ rotateX: 10, rotateY: -10 }}
        className="relative w-48 h-64 rounded-2xl overflow-hidden shadow-2xl cursor-pointer border border-white/20"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div className="absolute inset-0 opacity-50 mix-blend-color-dodge" style={{ background }} />
        <div className="absolute inset-0 bg-neutral-900/80 backdrop-blur-sm flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-white/50" />
        </div>
      </motion.div>
    </div>
  );
};

// --- 42. 3D Push Button ---
const PushButton3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800">
      <motion.button
        whileTap={{ y: 8, transition: { duration: 0.1 } }}
        className="relative px-8 py-4 bg-blue-500 rounded-2xl text-white font-bold text-xl shadow-[0_8px_0_#1e3a8a,0_15px_20px_rgba(0,0,0,0.4)] active:shadow-[0_0px_0_#1e3a8a,0_5px_10px_rgba(0,0,0,0.4)] transition-shadow duration-100"
      >
        Press Me
      </motion.button>
    </div>
  );
};

// --- 43. 3D Layered Image ---
const LayeredImage3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div
        whileHover="hover"
        className="relative w-40 h-40 cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div variants={{ hover: { translateZ: 40, x: -10, y: -10 } }} className="absolute inset-0 bg-red-500/50 rounded-2xl mix-blend-screen" />
        <motion.div variants={{ hover: { translateZ: 20, x: 10, y: 10 } }} className="absolute inset-0 bg-blue-500/50 rounded-2xl mix-blend-screen" />
        <motion.div variants={{ hover: { translateZ: 60 } }} className="absolute inset-0 bg-neutral-800 rounded-2xl border border-neutral-700 flex items-center justify-center shadow-xl">
          <ImageIcon className="w-12 h-12 text-neutral-400" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 44. 3D Flip Menu ---
const FlipMenu3D = () => {
  const items = ["Home", "About", "Contact"];
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="flex flex-col gap-4">
        {items.map((item, i) => (
          <motion.div
            key={i}
            whileHover="hover"
            className="relative w-48 h-12 cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div variants={{ hover: { rotateX: 90 } }} transition={{ duration: 0.3 }} className="absolute inset-0 bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-700 origin-bottom">
              <span className="text-neutral-300 font-medium">{item}</span>
            </motion.div>
            <motion.div variants={{ hover: { rotateX: 0 } }} initial={{ rotateX: -90 }} transition={{ duration: 0.3 }} className="absolute inset-0 bg-cyan-500 rounded-xl flex items-center justify-center origin-top">
              <span className="text-neutral-900 font-bold">{item}</span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- 45. 3D Compass ---
const Compass3D = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <div onPointerMove={handleMouseMove} onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }} className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative w-32 h-32 rounded-full border-4 border-neutral-700 flex items-center justify-center shadow-2xl">
        <div className="absolute top-2 text-xs font-bold text-red-500">N</div>
        <div className="absolute bottom-2 text-xs font-bold text-neutral-500">S</div>
        <div className="absolute right-2 text-xs font-bold text-neutral-500">E</div>
        <div className="absolute left-2 text-xs font-bold text-neutral-500">W</div>
        <motion.div style={{ translateZ: 20 }} className="w-1 h-20 bg-gradient-to-b from-red-500 to-white rounded-full shadow-lg" />
      </motion.div>
    </div>
  );
};

// --- 46. 3D Cube Gallery ---
const CubeGallery3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="relative w-32 h-32"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-red-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateY(0deg) translateZ(64px)" }}>Front</div>
        <div className="absolute inset-0 bg-blue-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateY(180deg) translateZ(64px)" }}>Back</div>
        <div className="absolute inset-0 bg-green-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateY(-90deg) translateZ(64px)" }}>Left</div>
        <div className="absolute inset-0 bg-yellow-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateY(90deg) translateZ(64px)" }}>Right</div>
        <div className="absolute inset-0 bg-purple-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateX(90deg) translateZ(64px)" }}>Top</div>
        <div className="absolute inset-0 bg-pink-500/80 border border-white/20 flex items-center justify-center text-white font-bold" style={{ transform: "rotateX(-90deg) translateZ(64px)" }}>Bottom</div>
      </motion.div>
    </div>
  );
};

// --- 47. 3D Paper Fold ---
const PaperFold3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="relative w-48 h-48 cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-neutral-200 rounded-t-xl flex items-center justify-center text-neutral-800 font-bold origin-bottom shadow-md z-10">
          Hover Me
        </div>
        <motion.div variants={{ hover: { rotateX: -160 } }} transition={{ duration: 0.6 }} className="absolute top-0 left-0 right-0 h-1/2 bg-neutral-100 rounded-t-xl flex items-center justify-center text-neutral-800 font-bold origin-bottom shadow-xl z-20" style={{ backfaceVisibility: "hidden" }}>
          Hover Me
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-neutral-300 rounded-b-xl flex items-center justify-center text-neutral-600 font-medium shadow-md">
          Hidden Content
        </div>
      </motion.div>
    </div>
  );
};

// --- 48. 3D Text Pop ---
const TextPop3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div
        whileHover={{ rotateX: 20, rotateY: -20 }}
        className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 cursor-pointer"
        style={{ 
          transformStyle: "preserve-3d",
          textShadow: "0px 0px 0px #0ea5e9, 0px 0px 0px #0ea5e9"
        }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.span
          whileHover={{ translateZ: 50 }}
          style={{ display: "inline-block", textShadow: "1px 1px 0 #0284c7, 2px 2px 0 #0284c7, 3px 3px 0 #0284c7, 4px 4px 0 #0284c7, 5px 5px 0 #0284c7, 10px 10px 20px rgba(0,0,0,0.5)" }}
        >
          POP!
        </motion.span>
      </motion.div>
    </div>
  );
};

// --- 49. 3D Floating Steps ---
const FloatingSteps3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="flex flex-col gap-2" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg) rotateZ(-45deg)" }}>
        {[1, 2, 3].map((step) => (
          <motion.div
            key={step}
            variants={{ hover: { translateZ: step * 20 } }}
            className="w-24 h-24 bg-indigo-500/80 border border-indigo-400 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.5)] flex items-center justify-center text-white font-bold text-2xl"
          >
            {step}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 50. 3D Cylinder Menu ---
const CylinderMenu3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div
        animate={{ rotateX: [0, -360] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="relative w-48 h-12"
        style={{ transformStyle: "preserve-3d" }}
      >
        {["Home", "Profile", "Settings", "Messages", "Search", "Logout"].map((item, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 font-medium rounded-lg"
            style={{ transform: `rotateX(${i * 60}deg) translateZ(60px)` }}
          >
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 51. 3D Coin Flip ---
const CoinFlip3D = () => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div
        onClick={() => setFlipped(!flipped)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="relative w-32 h-32 cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 bg-yellow-500 rounded-full border-4 border-yellow-600 flex items-center justify-center shadow-xl" style={{ backfaceVisibility: "hidden" }}>
          <span className="text-4xl font-bold text-yellow-800">$</span>
        </div>
        <div className="absolute inset-0 bg-neutral-300 rounded-full border-4 border-neutral-400 flex items-center justify-center shadow-xl" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <span className="text-4xl font-bold text-neutral-600">¢</span>
        </div>
      </motion.div>
    </div>
  );
};

// --- 52. 3D Exploding Box ---
const ExplodingBox3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="relative w-24 h-24" style={{ transformStyle: "preserve-3d", transform: "rotateX(-20deg) rotateY(30deg)" }}>
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-red-500/80 border border-white/20" style={{ transform: "rotateY(0deg) translateZ(48px)" }} />
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-blue-500/80 border border-white/20" style={{ transform: "rotateY(180deg) translateZ(48px)" }} />
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-green-500/80 border border-white/20" style={{ transform: "rotateY(-90deg) translateZ(48px)" }} />
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-yellow-500/80 border border-white/20" style={{ transform: "rotateY(90deg) translateZ(48px)" }} />
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-purple-500/80 border border-white/20" style={{ transform: "rotateX(90deg) translateZ(48px)" }} />
        <motion.div variants={{ hover: { translateZ: 100, opacity: 0 } }} className="absolute inset-0 bg-pink-500/80 border border-white/20" style={{ transform: "rotateX(-90deg) translateZ(48px)" }} />
        <div className="absolute inset-0 flex items-center justify-center"><Box className="w-8 h-8 text-white" /></div>
      </motion.div>
    </div>
  );
};

// --- 53. 3D Book Cover ---
const BookCover3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="relative w-32 h-48" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-20deg)" }}>
        {/* Back cover */}
        <div className="absolute inset-0 bg-indigo-900 rounded-r-xl shadow-2xl" style={{ transform: "translateZ(-10px)" }} />
        {/* Pages */}
        <div className="absolute inset-y-1 left-1 right-2 bg-white rounded-r-lg" style={{ transform: "translateZ(-5px)" }} />
        {/* Front cover */}
        <motion.div variants={{ hover: { rotateY: -140 } }} transition={{ duration: 0.6 }} className="absolute inset-0 bg-indigo-600 rounded-r-xl origin-left border-l-4 border-indigo-800 shadow-xl flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          <span className="text-white font-bold" style={{ transform: "translateZ(1px)" }}>Hover</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 54. 3D Floating Orbs ---
const FloatingOrbs3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "800px" }}>
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          animate={{ y: [-20, 20, -20], z: [0, 100, 0], rotateX: [0, 360] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          className="absolute w-16 h-16 rounded-full"
          style={{ 
            background: `radial-gradient(circle at 30% 30%, ${i===1?'#60a5fa':i===2?'#f472b6':'#34d399'}, #000)`,
            boxShadow: "0 20px 20px rgba(0,0,0,0.5)",
            left: `${20 + i * 20}%`
          }}
        />
      ))}
    </div>
  );
};

// --- 55. 3D Perspective Grid ---
const PerspectiveGrid3D = () => {
  const x = useMotionValue(0);
  const rotateZ = useTransform(x, [-100, 100], [-15, 15]);
  return (
    <div onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left - r.width/2); }} onPointerLeave={() => x.set(0)} onPointerUp={() => x.set(0)} className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "600px" }}>
      <motion.div style={{ rotateX: 60, rotateZ }} className="absolute w-[200%] h-[200%] bg-[linear-gradient(to_right,#4f46e5_1px,transparent_1px),linear-gradient(to_bottom,#4f46e5_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
      <div className="absolute bottom-10 text-white font-bold text-xl drop-shadow-[0_0_10px_rgba(79,70,229,0.8)]">Move Mouse</div>
    </div>
  );
};

// --- 56. 3D Portal ---
const Portal3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateZ: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="relative w-48 h-48 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} className="absolute rounded-full border-2 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.5)]" style={{ width: `${100 - i * 15}%`, height: `${100 - i * 15}%`, transform: `translateZ(${-i * 40}px)` }} />
        ))}
      </motion.div>
    </div>
  );
};

// --- 57. 3D Staircase ---
const Staircase3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="flex" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg) rotateZ(-45deg)" }}>
        {[0, 1, 2, 3].map(i => (
          <motion.div key={i} variants={{ hover: { translateZ: i * 20 } }} className="w-12 h-12 bg-emerald-500 border border-emerald-400 shadow-[-5px_5px_0_rgba(4,120,87,1)]" style={{ transform: `translateY(${i * -12}px)` }} />
        ))}
      </motion.div>
    </div>
  );
};

// --- 58. 3D Ribbon ---
const Ribbon3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div className="flex" style={{ transformStyle: "preserve-3d" }}>
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ rotateX: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
            className="w-4 h-32 bg-gradient-to-b from-pink-500 to-purple-600 border-y border-white/20"
            style={{ transformOrigin: "center" }}
          />
        ))}
      </motion.div>
    </div>
  );
};

// --- 59. 3D Floating Keyboard ---
const FloatingKeyboard3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div className="grid grid-cols-3 gap-2 p-4 bg-neutral-800 rounded-xl shadow-2xl" style={{ transformStyle: "preserve-3d", transform: "rotateX(45deg) rotateZ(-20deg)" }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
          <motion.div key={i} whileHover={{ translateZ: -5 }} className="w-10 h-10 bg-neutral-700 rounded border-b-4 border-neutral-900 flex items-center justify-center text-white font-bold cursor-pointer shadow-md">
            {i}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 60. 3D Pendulum ---
const Pendulum3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="absolute top-0 w-full h-4 bg-neutral-800 border-b border-neutral-700" />
      <motion.div
        animate={{ rotateZ: [-30, 30] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="absolute top-4 origin-top flex flex-col items-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="w-1 h-32 bg-neutral-500" />
        <motion.div animate={{ rotateY: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="w-16 h-16 rounded-full bg-[radial-gradient(circle_at_30%_30%,#facc15,#ca8a04)] shadow-[0_10px_20px_rgba(0,0,0,0.5)]" />
      </motion.div>
    </div>
  );
};

// --- 61. 3D Carousel ---
const CylinderCarousel3D = () => {
  const [rotation, setRotation] = useState(0);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateY: rotation }} transition={{ type: "spring", stiffness: 100, damping: 20 }} className="relative w-32 h-40" style={{ transformStyle: "preserve-3d" }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl border border-white/20 shadow-xl" style={{ transform: `rotateY(${i * 60}deg) translateZ(120px)` }}>{i+1}</div>
        ))}
      </motion.div>
      <div className="absolute bottom-4 flex gap-4">
        <button onClick={() => setRotation(r => r + 60)} className="px-4 py-2 bg-neutral-800 rounded-full text-white hover:bg-neutral-700 transition-colors">&lt;</button>
        <button onClick={() => setRotation(r => r - 60)} className="px-4 py-2 bg-neutral-800 rounded-full text-white hover:bg-neutral-700 transition-colors">&gt;</button>
      </div>
    </div>
  );
};

// --- 62. 3D Floating Particles ---
const Particles3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "800px" }}>
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ z: [0, 800], opacity: [0, 1, 0] }}
          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2, ease: "linear" }}
          className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
        />
      ))}
    </div>
  );
};

// --- 63. 3D Fold-out Menu ---
const FoldOutMenu3D = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="flex flex-col w-48" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-20deg)" }}>
        <div onClick={() => setOpen(!open)} className="w-full h-12 bg-indigo-600 rounded-t-xl flex items-center justify-center text-white font-bold cursor-pointer relative z-30 shadow-lg">Menu</div>
        <motion.div animate={{ rotateX: open ? 0 : -90, opacity: open ? 1 : 0 }} transition={{ duration: 0.4 }} className="w-full h-12 bg-indigo-500 flex items-center justify-center text-white font-medium origin-top relative z-20 shadow-md">Option 1</motion.div>
        <motion.div animate={{ rotateX: open ? 0 : -90, opacity: open ? 1 : 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="w-full h-12 bg-indigo-400 rounded-b-xl flex items-center justify-center text-white font-medium origin-top relative z-10 shadow-sm">Option 2</motion.div>
      </div>
    </div>
  );
};

// --- 64. 3D Dice Roll ---
const DiceRoll3D = () => {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const roll = () => {
    setRot({ x: rot.x + 720 + Math.floor(Math.random() * 4) * 90, y: rot.y + 720 + Math.floor(Math.random() * 4) * 90 });
  };
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div onClick={roll} animate={{ rotateX: rot.x, rotateY: rot.y }} transition={{ duration: 1.5, type: "spring", bounce: 0.4 }} className="relative w-24 h-24 cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "translateZ(48px)" }}>1</div>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "rotateY(180deg) translateZ(48px)" }}>6</div>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "rotateY(-90deg) translateZ(48px)" }}>3</div>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "rotateY(90deg) translateZ(48px)" }}>4</div>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "rotateX(90deg) translateZ(48px)" }}>5</div>
        <div className="absolute inset-0 bg-white border-2 border-neutral-200 rounded-xl flex items-center justify-center text-black font-black text-4xl" style={{ transform: "rotateX(-90deg) translateZ(48px)" }}>2</div>
      </motion.div>
    </div>
  );
};

// --- 65. 3D Card Stack ---
const CardStack3D = () => {
  const [cards, setCards] = useState([1, 2, 3, 4]);
  const popCard = () => {
    if (cards.length > 0) setCards(cards.slice(0, -1));
    else setCards([1, 2, 3, 4]);
  };
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div onClick={popCard} className="relative w-40 h-56 cursor-pointer" style={{ transformStyle: "preserve-3d", transform: "rotateX(45deg) rotateZ(-15deg)" }}>
        <AnimatePresence>
          {cards.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, translateZ: i * 15 + 50 }}
              animate={{ opacity: 1, translateZ: i * 15 }}
              exit={{ opacity: 0, translateZ: i * 15 + 100, x: 100, rotateZ: 45 }}
              className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-xl border border-white/30 shadow-[-5px_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center text-white font-bold text-2xl"
            >
              {c}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- 66. 3D Tunnel ---
const Tunnel3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "500px" }}>
      <motion.div animate={{ translateZ: [0, 200] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} className="absolute w-64 h-64 border-4 border-fuchsia-500/50 shadow-[inset_0_0_20px_rgba(217,70,239,0.5)]" style={{ transform: `translateZ(${-i * 200}px)` }} />
        ))}
      </motion.div>
    </div>
  );
};

// --- 67. 3D Ripple Grid ---
const RippleGrid3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "800px" }}>
      <div className="grid grid-cols-5 gap-2" style={{ transformStyle: "preserve-3d", transform: "rotateX(45deg)" }}>
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            whileHover={{ translateZ: 30, scale: 1.2, backgroundColor: "#38bdf8" }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className="w-8 h-8 bg-neutral-700 rounded-md shadow-md cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
};

// --- 68. 3D Floating Avatar ---
const FloatingAvatar3D = () => {
  return (
    <div className="relative h-64 w-full flex flex-col items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div
        animate={{ y: [-10, 10, -10], rotateY: [0, 360] }}
        transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" }, rotateY: { duration: 8, repeat: Infinity, ease: "linear" } }}
        className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-[0_0_30px_rgba(255,255,255,0.3)] z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        <img src="https://picsum.photos/seed/avatar2/100/100" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 0.6, 1], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 h-4 bg-black rounded-[50%] mt-8 blur-sm"
      />
    </div>
  );
};

// --- 69. 3D Magnifying Lens ---
const MagnifyingLens3D = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - 40);
    y.set(e.clientY - rect.top - 40);
  };
  return (
    <div onPointerMove={handleMouseMove} onPointerLeave={() => { x.set(100); y.set(100); }} onPointerUp={() => { x.set(100); y.set(100); }} className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden text-xs text-neutral-500 p-8 text-justify cursor-none">
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
      <motion.div style={{ x, y }} className="absolute top-0 left-0 w-20 h-20 rounded-full border-2 border-white/50 backdrop-blur-md bg-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden pointer-events-none z-10">
        <motion.div style={{ x: useTransform(x, v => -v), y: useTransform(y, v => -v) }} className="absolute top-0 left-0 w-[400px] h-[256px] p-8 text-justify text-white font-bold text-sm scale-150 origin-top-left">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 70. 3D Neon Sign ---
const NeonSign3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover={{ rotateX: 15, rotateY: -15 }} className="relative px-8 py-4 border-4 border-pink-500 rounded-xl shadow-[0_0_20px_#ec4899,inset_0_0_20px_#ec4899] cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
        <motion.span animate={{ opacity: [1, 0.5, 1, 1, 0.1, 1] }} transition={{ duration: 2, repeat: Infinity, times: [0, 0.1, 0.2, 0.8, 0.9, 1] }} className="text-4xl font-black text-transparent bg-clip-text bg-pink-500 drop-shadow-[0_0_10px_#ec4899]" style={{ transform: "translateZ(20px)" }}>
          NEON
        </motion.span>
      </motion.div>
    </div>
  );
};

// --- 71. 3D Floating Action Button ---
const FloatingActionBtn3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover={{ translateZ: 20, scale: 1.1 }} whileTap={{ translateZ: -10, scale: 0.9 }} className="relative w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(59,130,246,0.5)] cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
        <Sparkles className="w-8 h-8 text-white" />
      </motion.div>
    </div>
  );
};

// --- 72. 3D Flip Clock ---
const FlipClock3D = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="flex gap-4 text-white font-mono text-6xl font-black">
        <div className="relative bg-neutral-800 p-4 rounded-xl shadow-xl border border-neutral-700">{time.getHours().toString().padStart(2, '0')}</div>
        <div className="relative bg-neutral-800 p-4 rounded-xl shadow-xl border border-neutral-700">{time.getMinutes().toString().padStart(2, '0')}</div>
        <div className="relative bg-neutral-800 p-4 rounded-xl shadow-xl border border-neutral-700">{time.getSeconds().toString().padStart(2, '0')}</div>
      </div>
    </div>
  );
};

// --- 73. 3D Rotating Globe ---
const RotatingGlobe3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateY: 360, rotateX: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="relative w-40 h-40 rounded-full border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.3)]" style={{ transformStyle: "preserve-3d" }}>
        {[...Array(6)].map((_, i) => (
          <div key={`y-${i}`} className="absolute inset-0 rounded-full border border-cyan-500/30" style={{ transform: `rotateY(${i * 30}deg)` }} />
        ))}
        {[...Array(6)].map((_, i) => (
          <div key={`x-${i}`} className="absolute inset-0 rounded-full border border-cyan-500/30" style={{ transform: `rotateX(${i * 30}deg)` }} />
        ))}
      </motion.div>
    </div>
  );
};

// --- 74. 3D Floating Chat Bubbles ---
const FloatingChatBubbles3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 150, opacity: 0, scale: 0.5 }}
          animate={{ y: -150, opacity: [0, 1, 0], scale: 1 }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 0.8, ease: "linear" }}
          className="absolute bg-emerald-500 text-white px-4 py-2 rounded-2xl rounded-br-none shadow-lg"
          style={{ left: `${20 + Math.random() * 60}%`, transform: `translateZ(${Math.random() * 100}px)` }}
        >
          Hello!
        </motion.div>
      ))}
    </div>
  );
};

// --- 75. 3D Interactive Graph ---
const InteractiveGraph3D = () => {
  return (
    <div className="relative h-64 w-full flex items-end justify-center gap-4 pb-8 bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      {[40, 80, 60, 100, 50].map((h, i) => (
        <motion.div
          key={i}
          whileHover={{ translateZ: 30, backgroundColor: "#a855f7" }}
          className="w-12 bg-purple-600 rounded-t-md shadow-lg cursor-pointer"
          style={{ height: `${h}%`, transformStyle: "preserve-3d" }}
        />
      ))}
    </div>
  );
};

// --- 76. 3D Parallax Image ---
const ParallaxImage3D = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <div onPointerMove={handleMouseMove} onPointerLeave={() => { x.set(0); y.set(0); }} onPointerUp={() => { x.set(0); y.set(0); }} className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative w-48 h-48 rounded-xl overflow-hidden shadow-2xl">
        <img src="https://picsum.photos/seed/parallax/300/300" alt="Parallax" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <motion.div style={{ translateZ: 30 }} className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl drop-shadow-lg">
          Parallax
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 77. 3D Expanding Grid ---
const ExpandingGrid3D = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div onClick={() => setExpanded(!expanded)} className="grid grid-cols-3 gap-2 cursor-pointer" style={{ transformStyle: "preserve-3d", transform: "rotateX(45deg) rotateZ(-15deg)" }}>
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ translateZ: expanded ? (i % 2 === 0 ? 40 : 20) : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-12 h-12 bg-rose-500 rounded-md shadow-md"
          />
        ))}
      </motion.div>
    </div>
  );
};

// --- 78. 3D Floating Notification ---
const FloatingNotification3D = () => {
  return (
    <div className="relative h-64 w-full flex items-start justify-center pt-8 bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div
        initial={{ y: -100, rotateX: -90 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, repeat: Infinity, repeatDelay: 3 }}
        className="bg-neutral-800 border border-neutral-700 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 origin-top"
      >
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        New Message Received
      </motion.div>
    </div>
  );
};

// --- 79. 3D Rotating Logo ---
const RotatingLogo3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateY: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="relative w-24 h-24 bg-gradient-to-br from-orange-400 to-red-600 rounded-2xl flex items-center justify-center shadow-xl" style={{ transformStyle: "preserve-3d" }}>
        <Zap className="w-12 h-12 text-white" style={{ transform: "translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

// --- 80. 3D Interactive Map Pin ---
const InteractiveMapPin3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="relative flex flex-col items-center" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}>
        <motion.div
          animate={{ y: [-10, 0, -10] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-12 h-12 bg-red-500 rounded-full rounded-br-none rotate-45 flex items-center justify-center shadow-lg"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="w-4 h-4 bg-white rounded-full -rotate-45" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 0.8, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-8 h-2 bg-black rounded-[50%] mt-2 blur-[2px]"
        />
      </div>
    </div>
  );
};

// --- 81. 3D Floating Battery ---
const FloatingBattery3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="relative flex items-center" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-30deg)" }}>
        <div className="w-24 h-12 border-4 border-white rounded-xl p-1 relative shadow-[0_0_20px_rgba(255,255,255,0.2)]" style={{ transformStyle: "preserve-3d" }}>
          <motion.div animate={{ width: ["0%", "100%", "0%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="h-full bg-green-500 rounded-sm shadow-[0_0_15px_#22c55e]" />
        </div>
        <div className="w-2 h-6 bg-white rounded-r-md" style={{ transform: "translateZ(10px)" }} />
      </motion.div>
    </div>
  );
};

// --- 82. 3D Rotating Rings ---
const RotatingRings3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="relative w-32 h-32" style={{ transformStyle: "preserve-3d" }}>
        <motion.div animate={{ rotateX: 360, rotateY: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-4 border-blue-500 rounded-full shadow-[0_0_15px_#3b82f6]" />
        <motion.div animate={{ rotateX: -360, rotateZ: 360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-4 border-purple-500 rounded-full shadow-[0_0_15px_#a855f7]" />
        <motion.div animate={{ rotateY: -360, rotateZ: -360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} className="absolute inset-4 border-4 border-pink-500 rounded-full shadow-[0_0_15px_#ec4899]" />
      </div>
    </div>
  );
};

// --- 83. 3D Floating Book ---
const FloatingBook3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover={{ rotateY: 180, scale: 1.2 }} transition={{ duration: 0.8 }} className="relative w-24 h-32 cursor-pointer" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-20deg)" }}>
        <div className="absolute inset-0 bg-indigo-600 rounded-r-xl border-l-4 border-indigo-800 shadow-2xl flex items-center justify-center text-white font-bold" style={{ transform: "translateZ(10px)" }}>Front</div>
        <div className="absolute inset-y-1 left-1 right-2 bg-white rounded-r-lg" style={{ transform: "translateZ(5px)" }} />
        <div className="absolute inset-0 bg-indigo-900 rounded-r-xl flex items-center justify-center text-white font-bold" style={{ transform: "rotateY(180deg) translateZ(10px)" }}>Back</div>
      </motion.div>
    </div>
  );
};

// --- 84. 3D Isometric Room ---
const IsometricRoom3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover={{ rotateZ: 45 }} transition={{ duration: 1 }} className="relative w-32 h-32" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg) rotateZ(45deg)" }}>
        <div className="absolute inset-0 bg-neutral-700 border border-neutral-600 shadow-2xl" /> {/* Floor */}
        <div className="absolute top-0 left-0 w-full h-16 bg-neutral-600 origin-top border border-neutral-500" style={{ transform: "rotateX(-90deg)" }} /> {/* Wall 1 */}
        <div className="absolute top-0 left-0 w-16 h-full bg-neutral-500 origin-left border border-neutral-400" style={{ transform: "rotateY(90deg)" }} /> {/* Wall 2 */}
        <motion.div animate={{ z: [0, 20, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-4 right-4 w-8 h-8 bg-emerald-500 shadow-lg" style={{ transform: "translateZ(16px)" }} /> {/* Object */}
      </motion.div>
    </div>
  );
};

// --- 85. 3D Floating Diamond ---
const FloatingDiamond3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateY: 360, y: [-10, 10, -10] }} transition={{ rotateY: { duration: 4, repeat: Infinity, ease: "linear" }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }} className="relative w-16 h-16" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 border-4 border-cyan-400 rotate-45 shadow-[0_0_20px_#22d3ee]" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute inset-0 border-4 border-cyan-600 rotate-45 shadow-[0_0_20px_#0891b2]" style={{ transform: "translateZ(-20px)" }} />
        <div className="absolute inset-0 border-4 border-cyan-500 rotate-45" style={{ transform: "rotateX(90deg) translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

// --- 86. 3D Image Cube ---
const ImageCube3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateX: 360, rotateY: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="relative w-24 h-24" style={{ transformStyle: "preserve-3d" }}>
        {[
          { rX: 0, rY: 0, tZ: 48 }, { rX: 0, rY: 180, tZ: 48 },
          { rX: 0, rY: -90, tZ: 48 }, { rX: 0, rY: 90, tZ: 48 },
          { rX: 90, rY: 0, tZ: 48 }, { rX: -90, rY: 0, tZ: 48 }
        ].map((t, i) => (
          <div key={i} className="absolute inset-0 border border-white/20 overflow-hidden" style={{ transform: `rotateX(${t.rX}deg) rotateY(${t.rY}deg) translateZ(${t.tZ}px)` }}>
            <img src={`https://picsum.photos/seed/cube${i}/100/100`} alt="Cube face" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// --- 87. 3D Floating Target ---
const FloatingTarget3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover={{ rotateY: 20, rotateX: 20 }} className="relative w-32 h-32 rounded-full border-8 border-red-500 bg-white flex items-center justify-center shadow-2xl cursor-pointer" style={{ transformStyle: "preserve-3d" }}>
        <div className="w-16 h-16 rounded-full border-8 border-red-500 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-red-500" />
        </div>
        <motion.div initial={{ z: 200, opacity: 0 }} animate={{ z: 20, opacity: 1 }} transition={{ type: "spring", stiffness: 100, delay: 0.5 }} className="absolute w-2 h-16 bg-neutral-800 origin-bottom" style={{ transform: "rotateX(45deg) translateZ(20px)" }}>
          <div className="absolute -top-2 -left-1 w-4 h-4 bg-red-500 rotate-45" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 88. 3D Interactive Folder ---
const InteractiveFolder3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="relative w-32 h-24 cursor-pointer" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-20deg)" }}>
        <div className="absolute inset-0 bg-yellow-600 rounded-lg shadow-xl" style={{ transform: "translateZ(-10px)" }} />
        <div className="absolute bottom-2 left-2 right-2 top-4 bg-white rounded shadow-sm" style={{ transform: "translateZ(-5px)" }} />
        <motion.div variants={{ hover: { rotateX: -40 } }} className="absolute inset-0 bg-yellow-500 rounded-lg origin-bottom shadow-lg flex items-center justify-center" style={{ transform: "translateZ(0px)" }}>
          <span className="text-yellow-800 font-bold text-sm">Hover Me</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 89. 3D Floating Heart ---
const FloatingHeart3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ scale: [1, 1.2, 1], y: [-10, 10, -10] }} transition={{ scale: { duration: 0.8, repeat: Infinity }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }} className="relative text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]" style={{ transformStyle: "preserve-3d" }}>
        <Heart className="w-24 h-24 fill-current" style={{ transform: "translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

// --- 90. 3D Rotating Hourglass ---
const RotatingHourglass3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateZ: 180 }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }} className="relative w-16 h-32 flex flex-col items-center justify-between" style={{ transformStyle: "preserve-3d" }}>
        <div className="w-full h-2 bg-amber-700 rounded-full shadow-md" />
        <div className="w-12 h-12 border-4 border-white/30 rounded-full flex items-end justify-center overflow-hidden">
          <motion.div animate={{ height: ["100%", "0%"] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "linear" }} className="w-full bg-amber-400" />
        </div>
        <div className="w-2 h-4 bg-white/30" />
        <div className="w-12 h-12 border-4 border-white/30 rounded-full flex items-start justify-center overflow-hidden">
          <motion.div animate={{ height: ["0%", "100%"] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: "linear" }} className="w-full bg-amber-400" />
        </div>
        <div className="w-full h-2 bg-amber-700 rounded-full shadow-md" />
      </motion.div>
    </div>
  );
};

// --- 91. 3D Floating Island ---
const FloatingIsland3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ y: [-10, 10, -10], rotateY: [0, 360] }} transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, rotateY: { duration: 15, repeat: Infinity, ease: "linear" } }} className="relative w-32 h-32" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}>
        <div className="absolute inset-0 bg-emerald-600 rounded-full shadow-[0_20px_0_#064e3b]" style={{ transform: "translateZ(0px)" }} />
        <div className="absolute inset-4 bg-emerald-500 rounded-full" style={{ transform: "translateZ(5px)" }} />
        <div className="absolute top-8 left-8 w-8 h-16 bg-green-700 rounded-sm origin-bottom" style={{ transform: "rotateX(-90deg) translateZ(5px)" }} />
        <div className="absolute top-4 left-4 w-16 h-16 bg-green-500 rounded-full" style={{ transform: "translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

// --- 92. 3D Expanding Rings ---
const ExpandingRings3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "1000px" }}>
      <motion.div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg)" }}>
        {[0, 1, 2, 3, 4].map(i => (
          <motion.div
            key={i}
            animate={{ scale: [1, 3], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4, ease: "linear" }}
            className="absolute w-16 h-16 border-4 border-cyan-500 rounded-full shadow-[0_0_15px_#06b6d4]"
          />
        ))}
      </motion.div>
    </div>
  );
};

// --- 93. 3D Floating Crystals ---
const FloatingCrystals3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [-15, 15, -15], rotateY: [0, 360], rotateX: [0, 360] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "linear" }}
          className="absolute w-12 h-16"
          style={{ transformStyle: "preserve-3d", left: `${30 + i * 20}%` }}
        >
          <div className="absolute inset-0 bg-fuchsia-500/50 backdrop-blur-sm border border-fuchsia-300" style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", transform: "translateZ(10px)" }} />
          <div className="absolute inset-0 bg-fuchsia-600/50 backdrop-blur-sm border border-fuchsia-300" style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", transform: "rotateY(90deg) translateZ(10px)" }} />
        </motion.div>
      ))}
    </div>
  );
};

// --- 94. 3D Interactive Slider ---
const InteractiveSlider3D = () => {
  const x = useMotionValue(0);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div className="relative w-48 h-4 bg-neutral-700 rounded-full shadow-inner" style={{ transformStyle: "preserve-3d", transform: "rotateX(45deg)" }}>
        <motion.div drag="x" dragConstraints={{ left: 0, right: 176 }} style={{ x }} className="absolute -top-4 left-0 w-8 h-12 bg-blue-500 rounded-md cursor-grab active:cursor-grabbing shadow-[0_10px_20px_rgba(59,130,246,0.5)]" />
      </div>
    </div>
  );
};

// --- 95. 3D Floating Text Blocks ---
const FloatingTextBlocks3D = () => {
  return (
    <div className="relative h-64 w-full flex flex-col items-center justify-center gap-4 bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      {["DESIGN", "BUILD", "SHIP"].map((text, i) => (
        <motion.div
          key={i}
          whileHover={{ translateZ: 30, rotateX: 10 }}
          className="px-6 py-2 bg-neutral-800 border border-neutral-700 text-white font-black text-2xl rounded-xl shadow-xl cursor-pointer"
          style={{ transformStyle: "preserve-3d" }}
        >
          {text}
        </motion.div>
      ))}
    </div>
  );
};

// --- 96. 3D Rotating Pyramid ---
const RotatingPyramid3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div animate={{ rotateY: 360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="relative w-32 h-32" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 bg-yellow-500/80 border border-yellow-300" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", transform: "rotateY(0deg) translateZ(16px) rotateX(30deg)" }} />
        <div className="absolute inset-0 bg-yellow-600/80 border border-yellow-300" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", transform: "rotateY(90deg) translateZ(16px) rotateX(30deg)" }} />
        <div className="absolute inset-0 bg-yellow-700/80 border border-yellow-300" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", transform: "rotateY(180deg) translateZ(16px) rotateX(30deg)" }} />
        <div className="absolute inset-0 bg-yellow-400/80 border border-yellow-300" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)", transform: "rotateY(-90deg) translateZ(16px) rotateX(30deg)" }} />
        <div className="absolute bottom-0 w-full h-full bg-yellow-800" style={{ transform: "rotateX(90deg) translateZ(-16px)" }} />
      </motion.div>
    </div>
  );
};

// --- 97. 3D Floating Checkbox ---
const FloatingCheckbox3D = () => {
  const [checked, setChecked] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div onClick={() => setChecked(!checked)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="relative w-16 h-16 bg-neutral-800 border-4 border-neutral-600 rounded-xl flex items-center justify-center cursor-pointer shadow-xl" style={{ transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(-20deg)" }}>
        <motion.div animate={{ translateZ: checked ? 20 : 0, opacity: checked ? 1 : 0 }} className="absolute text-green-500 drop-shadow-[0_0_10px_#22c55e]">
          <Check className="w-12 h-12" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 98. 3D Interactive Switch ---
const InteractiveSwitch3D = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <div onClick={() => setIsOn(!isOn)} className="relative w-32 h-16 bg-neutral-800 rounded-full shadow-inner cursor-pointer p-2" style={{ transformStyle: "preserve-3d", transform: "rotateX(30deg)" }}>
        <motion.div animate={{ x: isOn ? 64 : 0, backgroundColor: isOn ? "#22c55e" : "#ef4444" }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="w-12 h-12 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.5)]" style={{ transform: "translateZ(10px)" }} />
      </div>
    </div>
  );
};

// --- 99. 3D Floating Tooltip ---
const FloatingTooltip3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800" style={{ perspective: "1000px" }}>
      <motion.div whileHover="hover" className="relative" style={{ transformStyle: "preserve-3d" }}>
        <div className="px-6 py-3 bg-neutral-800 text-white rounded-xl shadow-lg cursor-help">Hover Me</div>
        <motion.div variants={{ hover: { opacity: 1, y: -20, translateZ: 30 } }} initial={{ opacity: 0, y: 0, translateZ: 0 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg shadow-[0_10px_20px_rgba(37,99,235,0.5)] whitespace-nowrap pointer-events-none">
          3D Tooltip Content!
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-blue-600" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- 100. 3D Infinite Tunnel ---
const InfiniteTunnel3D = () => {
  return (
    <div className="relative h-64 w-full flex items-center justify-center bg-neutral-900 rounded-3xl border border-neutral-800 overflow-hidden" style={{ perspective: "500px" }}>
      <motion.div animate={{ rotateZ: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ translateZ: [0, 500] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
            className="absolute w-64 h-64 border-2 border-cyan-500/50 rounded-full shadow-[inset_0_0_20px_rgba(6,182,212,0.5)]"
          />
        ))}
      </motion.div>
    </div>
  );
};

const effectsData = [
  { id: 'aurora', title: 'Aurora Background', description: 'Animated multi-color linear gradient mesh that shifts continuously.', prompt: 'Create an animated Aurora background using a multi-color linear-gradient mesh that shifts continuously with CSS background-position animations.', component: AuroraCard },
  { id: 'marquee', title: 'Infinite Marquee', description: 'Seamlessly scrolling text using Framer Motion with edge fading.', prompt: 'Build an infinite scrolling marquee using Framer Motion, seamlessly looping text horizontally with edge fading gradients.', component: InfiniteMarquee },
  { id: 'blob', title: 'Morphing Blob', description: 'Continuously animating border-radius values to create an organic liquid shape.', prompt: 'Create a morphing liquid blob by continuously animating the CSS border-radius property with complex percentage values.', component: MorphingBlob },
  { id: 'synthwave', title: 'Synthwave Grid', description: 'A 3D perspective grid that moves infinitely towards the viewer.', prompt: 'Design a retro 3D perspective grid that moves infinitely towards the viewer using CSS transforms and linear-gradient background patterns.', component: SynthwaveGrid },
  { id: 'skeleton', title: 'Shimmer Skeleton', description: 'A loading state with an animated gradient sweeping across the elements.', prompt: 'Implement a loading skeleton state with an animated gradient sweeping across the elements using Framer Motion.', component: ShimmerSkeleton },
  { id: 'typewriter', title: 'Typewriter Effect', description: 'Staggered character reveal with a blinking cursor block.', prompt: 'Create a typewriter effect that reveals text character by character with a blinking cursor using Framer Motion staggered animations.', component: TypewriterEffect },
  { id: 'pulse', title: 'Neon Pulse', description: 'An infinite expanding box-shadow ring that fades out to create a pulse.', prompt: 'Design a neon pulse button that uses an infinite expanding box-shadow ring that fades out to create a pulsating effect.', component: NeonPulseButton },
  { id: 'stacked', title: 'Stacked Cards', description: 'Hover to fan out a stack of absolutely positioned cards.', prompt: 'Build a stack of absolutely positioned cards that fan out and rotate slightly when the user hovers over the container.', component: StackedCards },
  { id: 'reveal', title: 'Text Reveal', description: 'Words slide up from behind an overflow-hidden mask in a staggered sequence.', prompt: 'Implement a text reveal effect where words slide up from behind an overflow-hidden mask in a staggered sequence.', component: TextRevealStagger },
  { id: 'ripple', title: 'Ripple Click', description: 'Spawns an expanding, fading circle exactly where your mouse clicks.', prompt: 'Create a ripple click effect that spawns an expanding, fading circle exactly at the mouse coordinates when clicked.', component: RippleClick },
  { id: 'bento', title: 'Bento Grid Mini', description: 'A miniature bento-box layout with individual hover scale effects.', prompt: 'Design a miniature bento-box layout with individual grid items that scale down slightly on hover.', component: BentoGridMini },
  { id: 'hoverimg', title: 'Hover Image Reveal', description: 'An image that follows your cursor and only appears when hovering the card.', prompt: 'Build a hover image reveal effect where an image follows the cursor and fades in only when hovering over the card.', component: HoverImageReveal },
  { id: 'carousel', title: '3D Carousel', description: 'A continuous rotating ring of cards in 3D space using rotateY and translateZ.', prompt: 'Create a continuous rotating 3D carousel of cards using rotateY and translateZ in CSS 3D space.', component: Carousel3D },
  { id: 'gooey', title: 'Gooey Liquid', description: 'Uses an SVG filter (feColorMatrix) to make two elements merge like liquid drops.', prompt: 'Implement a gooey liquid effect using an SVG filter with feColorMatrix and feGaussianBlur to make two animated elements merge.', component: GooeyEffect },
  { id: 'glitch', title: 'Cyberpunk Glitch', description: 'Hover to trigger an RGB split glitch effect using CSS animations and mix-blend-mode.', prompt: 'Design a cyberpunk glitch effect that triggers an RGB split and rapid CSS keyframe animations with mix-blend-screen on hover.', component: GlitchCard },
  { id: 'neumorphism', title: 'Dark Neumorphism', description: 'Soft UI effect. Hover to invert the box-shadows, making the button press inwards.', prompt: 'Create a dark neumorphism button using precise inner and outer box-shadows that invert on hover to look pressed inwards.', component: NeumorphismCard },
  { id: 'glass', title: 'Glassmorphism', description: 'Properly layered backdrop-blur with animated gradient orbs floating behind it.', prompt: 'Build a glassmorphism card with backdrop-blur and semi-transparent borders, layered over animated gradient orbs.', component: GlassCard },
  { id: 'cube', title: '3D Spinning Cube', description: 'A fully CSS-rendered 3D cube rotating continuously in 3D space.', prompt: 'Create a fully CSS-rendered 3D cube that rotates continuously in 3D space using transform-style: preserve-3d.', component: SpinningCube },
  { id: 'fold', title: '3D Book Fold', description: 'Hover to swing open the front cover like a book using 3D transform origins.', prompt: 'Design a 3D book fold effect where the front cover swings open on hover using transform-origin: left and rotateY.', component: FoldCard },
  { id: 'gallery', title: 'Floating Gallery', description: 'Elements placed at different Z-depths that shift based on your mouse position.', prompt: 'Implement a floating gallery with elements placed at different Z-depths that shift based on mouse position for a deep parallax effect.', component: FloatingGallery },
  { id: 'extruded', title: 'Extruded 3D Text', description: 'Uses layered CSS text-shadows to create a thick, 3D extruded typography effect.', prompt: 'Create thick, extruded 3D typography using layered CSS text-shadows that pop out on hover.', component: ExtrudedText },
  { id: 'tilt', title: '3D Tilt Card', description: 'Tracks mouse position to rotate the card in 3D space using Framer Motion springs.', prompt: 'Build a 3D tilt card that tracks mouse position to rotate in 3D space using Framer Motion springs.', component: TiltCard },
  { id: 'flip', title: '3D Flip Card', description: 'A modern 180-degree 3D flip revealing a hidden backface on hover.', prompt: 'Design a modern 180-degree 3D flip card revealing a hidden backface on hover using backface-visibility: hidden.', component: FlipCard3D },
  { id: 'parallax', title: 'Deep Parallax', description: 'Extreme 3D depth. Inner elements translate on the Z-axis at different rates.', prompt: 'Create a deep parallax card where inner elements translate on the Z-axis at different rates based on mouse movement.', component: ParallaxDepthCard },
  { id: 'isometric', title: 'Isometric Layers', description: 'Transforms flat divs into a stacked, 3D isometric projection on hover.', prompt: 'Transform flat divs into a stacked, 3D isometric projection on hover using rotateX, rotateZ, and translateZ.', component: IsometricLayers },
  { id: 'spotlight', title: 'Spotlight Hover', description: 'A radial gradient dynamically follows your cursor to illuminate the card borders.', prompt: 'Implement a spotlight hover effect where a radial gradient dynamically follows the cursor to illuminate card borders.', component: SpotlightCard },
  { id: 'magnetic', title: 'Magnetic Element', description: 'The center element is pulled towards your cursor using spring physics.', prompt: 'Create a magnetic element that is pulled towards the cursor using Framer Motion spring physics.', component: MagneticCard },
  { id: 'glow', title: 'Glowing Border', description: 'A spinning conic-gradient masked behind a dark background for a neon edge.', prompt: 'Design a glowing border card with a spinning conic-gradient masked behind a dark background for a neon edge.', component: GlowCard },
  { id: 'swipe', title: 'Swipeable Cards', description: 'Mobile-friendly Tinder-style cards that can be dragged left or right to dismiss.', prompt: 'Create a swipeable card stack using Framer Motion where cards can be dragged left or right to dismiss, with rotation based on drag distance.', component: SwipeCards },
  { id: 'fab', title: 'Expandable FAB', description: 'Tap the main button to spring out a radial menu of secondary actions.', prompt: 'Build an expandable Floating Action Button (FAB) that reveals a radial menu of secondary icons when tapped, using Framer Motion springs.', component: ExpandableFAB },
  { id: 'hold', title: 'Hold to Confirm', description: 'Press and hold the button to fill a progress bar and trigger an action.', prompt: 'Design a "Hold to Confirm" button using Framer Motion where pressing and holding fills a background progress bar over 2 seconds to trigger a success state.', component: HoldToConfirm },
  { id: 'tabbar', title: 'Animated Tab Bar', description: 'A mobile-style bottom navigation bar with a sliding active indicator.', prompt: 'Build a mobile bottom navigation tab bar with a sliding active indicator pill using Framer Motion layoutId.', component: AnimatedTabBar },
  { id: 'pull', title: 'Pull to Refresh', description: 'Drag down to reveal a loading spinner, simulating a mobile pull-to-refresh.', prompt: 'Simulate a mobile pull-to-refresh interaction using Framer Motion drag on the Y-axis, revealing a spinning icon when pulled past a threshold.', component: PullToRefresh },
  { id: 'island', title: 'Dynamic Island', description: 'A pill-shaped container that smoothly expands into a larger widget on tap.', prompt: 'Create a Dynamic Island style pill that smoothly expands into a larger widget on tap using Framer Motion layout animations.', component: DynamicIsland },
  { id: 'swipedelete', title: 'Swipe to Delete', description: 'Drag a list item left to reveal a hidden delete action underneath.', prompt: 'Build a mobile swipe-to-delete list item using Framer Motion drag on the X-axis, revealing a red background and trash icon underneath.', component: SwipeToDelete },
  { id: 'bottomsheet', title: 'Bottom Sheet', description: 'A modal that slides up from the bottom of the screen, dismissible by dragging down.', prompt: 'Create a mobile bottom sheet modal that slides up using Framer Motion, and can be dismissed by dragging it downwards.', component: BottomSheet },
  { id: 'storyring', title: 'Story Ring', description: 'An animated gradient border that spins around an avatar, like Instagram stories.', prompt: 'Design an animated story ring using a spinning conic-gradient background behind a circular avatar image.', component: StoryRing },
  { id: 'likebtn', title: 'Micro-interaction Like', description: 'A heart button that scales and triggers a burst effect when tapped.', prompt: 'Implement a like button micro-interaction where tapping the heart scales it and triggers a fading, expanding background circle burst.', component: LikeButton },
  { id: 'squishyslider', title: 'Squishy Slider', description: 'A horizontal slider that allows elastic dragging past its constraints.', prompt: 'Build a squishy volume slider using Framer Motion drag with high dragElastic, allowing the thumb to stretch past the container bounds.', component: SquishySlider },
  { id: 'jiggle', title: 'Jiggle Icons', description: 'Long-press or drag to trigger an iOS-style jiggle mode with remove badges.', prompt: 'Create an iOS-style jiggle mode where icons rotate slightly back and forth when dragged, revealing a minus badge to remove them.', component: JiggleIcons },
  { id: 'holographic', title: 'Holographic Card', description: 'A 3D card with a shimmering holographic foil effect that tracks the mouse.', prompt: 'Create a 3D holographic card using Framer Motion that tracks mouse position to move a radial gradient and color dodge blend mode.', component: HolographicCard },
  { id: 'pushbtn3d', title: '3D Push Button', description: 'A chunky 3D button that physically presses down into the page when clicked.', prompt: 'Design a chunky 3D push button using CSS box-shadows that compress on active state to simulate physical depth.', component: PushButton3D },
  { id: 'layeredimg3d', title: '3D Layered Image', description: 'Hover to split an image into floating RGB color channels in 3D space.', prompt: 'Build a 3D layered image effect where hovering splits the container into floating red and blue color channels using mix-blend-screen and translateZ.', component: LayeredImage3D },
  { id: 'flipmenu3d', title: '3D Flip Menu', description: 'Menu items that rotate 90 degrees in 3D space to reveal a different color face.', prompt: 'Create a 3D flip menu where hovering an item rotates it 90 degrees on the X-axis to reveal a secondary face using Framer Motion.', component: FlipMenu3D },
  { id: 'compass3d', title: '3D Compass', description: 'A 3D compass needle that physically points towards your mouse cursor.', prompt: 'Design a 3D compass using Framer Motion where the needle rotates on the X and Y axes to point towards the mouse cursor.', component: Compass3D },
  { id: 'cubegallery3d', title: '3D Cube Gallery', description: 'A continuously rotating 3D cube where each face displays different content.', prompt: 'Build a continuously rotating 3D cube gallery using CSS transform-style: preserve-3d and translateZ for the faces.', component: CubeGallery3D },
  { id: 'paperfold3d', title: '3D Paper Fold', description: 'Hover to fold the top half of the card down like a piece of paper.', prompt: 'Create a 3D paper fold effect where hovering swings the top half of a div downwards using transform-origin: bottom and rotateX.', component: PaperFold3D },
  { id: 'textpop3d', title: '3D Text Pop', description: 'Extruded text that pops further out in 3D space when hovered.', prompt: 'Design 3D extruded text using layered text-shadows that increases its translateZ depth and shadow spread on hover.', component: TextPop3D },
  { id: 'floatingsteps3d', title: '3D Floating Steps', description: 'Isometric steps that float upwards on the Z-axis when hovered.', prompt: 'Build 3D floating steps in an isometric projection that translate upwards on the Z-axis sequentially when the container is hovered.', component: FloatingSteps3D },
  { id: 'cylindermenu3d', title: '3D Cylinder Menu', description: 'A menu wrapped around a continuously rotating 3D cylinder.', prompt: 'Create a 3D cylinder menu by rotating items around the X-axis with translateZ, continuously spinning using Framer Motion.', component: CylinderMenu3D },
  { id: 'coinflip3d', title: '3D Coin Flip', description: 'A coin that flips 180 degrees in 3D space when clicked, revealing a different back face.', prompt: 'Create a 3D coin flip effect using Framer Motion where clicking rotates the element 180 degrees on the Y-axis with backface-visibility hidden.', component: CoinFlip3D },
  { id: 'explodingbox3d', title: '3D Exploding Box', description: 'Hover to make the faces of a 3D cube explode outwards.', prompt: 'Design a 3D exploding box where hovering causes the 6 faces of a CSS cube to translateZ outwards simultaneously.', component: ExplodingBox3D },
  { id: 'bookcover3d', title: '3D Book Cover', description: 'Hover to swing open the front cover of a 3D book.', prompt: 'Build a 3D book cover effect where hovering rotates the front cover on the Y-axis using a left transform-origin.', component: BookCover3D },
  { id: 'floatingorbs3d', title: '3D Floating Orbs', description: 'Spheres with radial gradients that float and bounce in 3D space.', prompt: 'Create 3D floating orbs using radial gradients and box-shadows that animate on the Y and Z axes using Framer Motion.', component: FloatingOrbs3D },
  { id: 'perspectivegrid3d', title: '3D Perspective Grid', description: 'A floor grid that shifts its perspective rotation based on mouse movement.', prompt: 'Implement a 3D perspective floor grid using rotateX and a linear-gradient background that slightly rotates on the Z-axis when the mouse moves.', component: PerspectiveGrid3D },
  { id: 'portal3d', title: '3D Portal', description: 'Nested glowing rings that create a deep 3D tunnel effect.', prompt: 'Design a 3D portal using nested circular divs with increasing translateZ negative values and a continuous rotateZ animation.', component: Portal3D },
  { id: 'staircase3d', title: '3D Staircase', description: 'Isometric blocks that raise up to form a staircase on hover.', prompt: 'Build a 3D staircase using isometric projection where hovering causes the blocks to translateZ sequentially.', component: Staircase3D },
  { id: 'ribbon3d', title: '3D Ribbon', description: 'A twisting 3D ribbon made of multiple staggered rotating segments.', prompt: 'Create a twisting 3D ribbon effect using multiple thin vertical divs with staggered rotateX animations in Framer Motion.', component: Ribbon3D },
  { id: 'keyboard3d', title: '3D Floating Keyboard', description: 'An isometric keyboard where keys physically press down on hover.', prompt: 'Design a 3D floating isometric keyboard where individual keys translateZ downwards on hover to simulate being pressed.', component: FloatingKeyboard3D },
  { id: 'pendulum3d', title: '3D Pendulum', description: 'A swinging pendulum with a rotating 3D spherical weight.', prompt: 'Implement a 3D swinging pendulum using rotateZ for the swing and a continuously rotating radial-gradient sphere for the weight.', component: Pendulum3D },
  { id: 'carousel3d', title: '3D Carousel', description: 'A horizontal rotating cylinder of cards.', prompt: 'Create a 3D carousel using a container with perspective and items rotated on the Y-axis with translateZ to form a cylinder.', component: CylinderCarousel3D },
  { id: 'particles3d', title: '3D Floating Particles', description: 'Particles that move towards the camera in 3D space.', prompt: 'Build a 3D particle system where small divs animate their translateZ property from 0 to a high value, fading in and out.', component: Particles3D },
  { id: 'foldoutmenu3d', title: '3D Fold-out Menu', description: 'An accordion menu that folds out in 3D space.', prompt: 'Design a 3D fold-out menu where child items rotateX from -90 to 0 degrees on click, using transform-origin: top.', component: FoldOutMenu3D },
  { id: 'diceroll3d', title: '3D Dice Roll', description: 'A 3D dice that rolls to a random face when clicked.', prompt: 'Implement a 3D dice using a CSS cube that rotates on the X and Y axes to random 90-degree increments when clicked.', component: DiceRoll3D },
  { id: 'cardstack3d', title: '3D Card Stack', description: 'Cards stacked in isometric 3D space. Click to pop the top card.', prompt: 'Create a 3D card stack using isometric projection where clicking animates the top card flying off and exiting the stack.', component: CardStack3D },
  { id: 'tunnel3d', title: '3D Tunnel', description: 'A square tunnel that you continuously fly through.', prompt: 'Build a 3D tunnel effect using nested squares that continuously animate their translateZ property towards the viewer.', component: Tunnel3D },
  { id: 'ripplegrid3d', title: '3D Ripple Grid', description: 'A grid of dots that pop up in the Z-axis on hover.', prompt: 'Design a 3D ripple grid in isometric view where hovering individual cells translates them upwards on the Z-axis.', component: RippleGrid3D },
  { id: 'floatingavatar3d', title: '3D Floating Avatar', description: 'An avatar that floats, rotates, and casts a dynamic shadow.', prompt: 'Create a 3D floating avatar that bobs up and down, rotates on the Y-axis, and has a separate shadow div that scales inversely.', component: FloatingAvatar3D },
  { id: 'magnifyinglens3d', title: '3D Magnifying Lens', description: 'A glass lens that scales up content underneath it.', prompt: 'Implement a magnifying glass effect using a floating div that tracks the mouse and shows a scaled-up, inversely translated version of the background text.', component: MagnifyingLens3D },
  { id: 'neonsign3d', title: '3D Neon Sign', description: 'A flickering neon sign that tilts in 3D space on hover.', prompt: 'Build a 3D neon sign using text-shadows and box-shadows that flickers opacity and tilts on hover using rotateX and rotateY.', component: NeonSign3D },
  { id: 'fab3d', title: '3D Floating Action Button', description: 'A button that floats and casts a dynamic shadow.', prompt: 'Create a 3D floating action button that translates on the Z-axis and scales on hover and tap.', component: FloatingActionBtn3D },
  { id: 'flipclock3d', title: '3D Flip Clock', description: 'A digital clock where the numbers flip down like a retro clock.', prompt: 'Implement a 3D flip clock using React state to update the time and CSS transforms to style the numbers.', component: FlipClock3D },
  { id: 'globe3d', title: '3D Rotating Globe', description: 'A wireframe globe that rotates continuously.', prompt: 'Design a 3D wireframe globe using nested circular divs rotated on the X and Y axes, continuously spinning with Framer Motion.', component: RotatingGlobe3D },
  { id: 'chatbubbles3d', title: '3D Floating Chat Bubbles', description: 'Chat bubbles that float up in 3D space.', prompt: 'Build 3D floating chat bubbles that animate their Y position and opacity while having random translateZ values.', component: FloatingChatBubbles3D },
  { id: 'graph3d', title: '3D Interactive Graph', description: 'A bar chart where bars extrude in 3D on hover.', prompt: 'Create a 3D interactive bar graph where hovering over individual bars translates them on the Z-axis.', component: InteractiveGraph3D },
  { id: 'parallaximg3d', title: '3D Parallax Image', description: 'An image that shifts in 3D based on mouse movement.', prompt: 'Implement a 3D parallax image effect using Framer Motion useMotionValue and useTransform to map mouse position to rotateX and rotateY.', component: ParallaxImage3D },
  { id: 'expandinggrid3d', title: '3D Expanding Grid', description: 'A grid of squares that expand outward in 3D on click.', prompt: 'Design a 3D expanding grid in isometric view where clicking toggles the translateZ property of the grid items.', component: ExpandingGrid3D },
  { id: 'notification3d', title: '3D Floating Notification', description: 'A notification toast that floats in from the top in 3D.', prompt: 'Build a 3D floating notification that animates its rotateX from -90 to 0 degrees using a top transform-origin.', component: FloatingNotification3D },
  { id: 'logo3d', title: '3D Rotating Logo', description: 'A logo that rotates continuously on the Y-axis.', prompt: 'Create a 3D rotating logo using Framer Motion to continuously animate rotateY by 360 degrees.', component: RotatingLogo3D },
  { id: 'mappin3d', title: '3D Interactive Map Pin', description: 'A map pin that bounces and casts a shadow in 3D.', prompt: 'Implement a 3D interactive map pin in isometric view that bobs up and down while its shadow scales inversely.', component: InteractiveMapPin3D },
  { id: 'battery3d', title: '3D Floating Battery', description: 'A battery that fills up and floats in 3D.', prompt: 'Create a 3D floating battery using nested divs with borders and a continuously animating inner width for the charge level.', component: FloatingBattery3D },
  { id: 'rings3d', title: '3D Rotating Rings', description: 'Concentric rings that rotate on different axes.', prompt: 'Build 3D rotating rings using nested circular divs with borders that animate their rotateX, rotateY, and rotateZ properties independently.', component: RotatingRings3D },
  { id: 'book3d', title: '3D Floating Book', description: 'A book that floats and rotates on hover.', prompt: 'Design a 3D floating book using isometric projection that rotates 180 degrees on the Y-axis when hovered to reveal the back cover.', component: FloatingBook3D },
  { id: 'room3d', title: '3D Isometric Room', description: 'A tiny isometric room with walls and floor.', prompt: 'Implement a 3D isometric room using rotateX and rotateZ to create a floor, and rotateX/rotateY to create standing walls.', component: IsometricRoom3D },
  { id: 'diamond3d', title: '3D Floating Diamond', description: 'A diamond shape built with CSS transforms.', prompt: 'Create a 3D floating diamond by rotating nested square divs by 45 degrees and translating them on the Z-axis.', component: FloatingDiamond3D },
  { id: 'imagecube3d', title: '3D Image Cube', description: 'A rotating cube where each face is an image.', prompt: 'Build a 3D image cube where 6 image elements are translated and rotated to form the faces of a continuously spinning cube.', component: ImageCube3D },
  { id: 'target3d', title: '3D Floating Target', description: 'A target board with an arrow hitting it.', prompt: 'Design a 3D floating target using concentric circles, with an arrow element that animates its translateZ property to hit the center.', component: FloatingTarget3D },
  { id: 'folder3d', title: '3D Interactive Folder', description: 'A folder that opens its flap on hover.', prompt: 'Implement a 3D interactive folder where hovering causes the front flap to rotateX downwards using a bottom transform-origin.', component: InteractiveFolder3D },
  { id: 'heart3d', title: '3D Floating Heart', description: 'A heart that beats and floats in 3D.', prompt: 'Create a 3D floating heart using a Lucide icon that scales up and down for a heartbeat effect while translating on the Y-axis.', component: FloatingHeart3D },
  { id: 'hourglass3d', title: '3D Rotating Hourglass', description: 'An hourglass that flips over continuously.', prompt: 'Build a 3D rotating hourglass that rotates 180 degrees on the Z-axis while the inner sand elements animate their heights.', component: RotatingHourglass3D },
  { id: 'island3d', title: '3D Floating Island', description: 'A miniature floating island with a tree.', prompt: 'Create a 3D floating island using isometric projection, with layered divs for the terrain and a rotating tree element.', component: FloatingIsland3D },
  { id: 'expandingrings3d', title: '3D Expanding Rings', description: 'Concentric rings that expand outward in 3D.', prompt: 'Design 3D expanding rings that scale up and fade out continuously, rotated on the X-axis for perspective.', component: ExpandingRings3D },
  { id: 'crystals3d', title: '3D Floating Crystals', description: 'Translucent crystals that float and rotate.', prompt: 'Build 3D floating crystals using clip-path polygons, backdrop-filter, and continuous rotation on multiple axes.', component: FloatingCrystals3D },
  { id: 'slider3d', title: '3D Interactive Slider', description: 'A slider thumb that extrudes in 3D space.', prompt: 'Implement a 3D interactive slider where the draggable thumb translates on the Z-axis above the track.', component: InteractiveSlider3D },
  { id: 'textblocks3d', title: '3D Floating Text Blocks', description: 'Text blocks that pop out on hover.', prompt: 'Create 3D floating text blocks that translateZ and rotateX slightly when hovered.', component: FloatingTextBlocks3D },
  { id: 'pyramid3d', title: '3D Rotating Pyramid', description: 'A pyramid that rotates continuously.', prompt: 'Design a 3D rotating pyramid using clip-path triangles for the faces, rotated around the Y-axis.', component: RotatingPyramid3D },
  { id: 'checkbox3d', title: '3D Floating Checkbox', description: 'A checkbox where the checkmark floats above.', prompt: 'Build a 3D floating checkbox where clicking animates the checkmark icon translating on the Z-axis.', component: FloatingCheckbox3D },
  { id: 'switch3d', title: '3D Interactive Switch', description: 'A toggle switch with a 3D thumb.', prompt: 'Implement a 3D interactive toggle switch where the thumb translates on the X and Z axes simultaneously.', component: InteractiveSwitch3D },
  { id: 'tooltip3d', title: '3D Floating Tooltip', description: 'A tooltip that pops up and out in 3D.', prompt: 'Create a 3D floating tooltip that animates its Y position and translateZ property on hover.', component: FloatingTooltip3D },
  { id: 'infinitetunnel3d', title: '3D Infinite Tunnel', description: 'A circular tunnel that you continuously fly through.', prompt: 'Design a 3D infinite tunnel using nested circles that continuously animate their translateZ property towards the viewer while rotating.', component: InfiniteTunnel3D },
];

interface ShowcaseItemProps {
  title: string;
  description: string;
  prompt: string;
  component: React.ElementType;
  onViewCode: (title: string, componentName: string) => void;
}

// --- Helper Component for Grid Items ---
const ShowcaseItem: React.FC<ShowcaseItemProps> = ({ component: Component, title, description, prompt, onViewCode }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative h-[500px] w-full" 
      style={{ perspective: "1200px" }}
    >
      <div className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] flex flex-col bg-neutral-900/60 backdrop-blur-xl border border-white/5 rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-colors hover:border-purple-500/30 hover:bg-neutral-900/80">
          <div className="relative rounded-[1.5rem] overflow-hidden border border-white/5 bg-neutral-950">
            <div className="absolute inset-0 pointer-events-none rounded-[1.5rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] z-10" />
            <Component />
          </div>
          <div className="px-4 pt-5 pb-3 flex-grow flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 md:line-clamp-3">{description}</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setIsFlipped(true)}
                className="flex-1 py-3 rounded-xl bg-white/5 text-white text-sm font-semibold tracking-wide hover:bg-white/10 border border-white/5 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                Prompt
              </button>
              <button
                onClick={() => onViewCode(title, Component.name)}
                className="flex-1 py-3 rounded-xl bg-purple-500/10 text-purple-300 text-sm font-semibold tracking-wide hover:bg-purple-500/20 border border-purple-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <Code className="w-4 h-4" /> Code
              </button>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 flex flex-col shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-4 tracking-tight">Prompt for {title}</h3>
          <div className="flex-grow bg-neutral-950/80 rounded-2xl p-5 overflow-y-auto text-sm text-cyan-400 font-mono border border-white/5 relative leading-relaxed shadow-inner">
            {prompt}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setIsFlipped(false)}
              className="flex-1 py-3 rounded-xl bg-white/5 text-white font-medium hover:bg-white/10 transition-all border border-white/5 active:scale-[0.98]"
            >
              Back
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 border border-purple-400/20 active:scale-[0.98]"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

const categoriesInfo = [
  { id: '3D & Depth', title: '3D & Depth', description: 'Immersive perspectives and three-dimensional magic.', icon: Cuboid, color: 'from-blue-400 to-indigo-600' },
  { id: 'Navigation & Cards', title: 'Navigation & Cards', description: 'Interactive cards, menus, and layout structures.', icon: Layout, color: 'from-emerald-400 to-teal-600' },
  { id: 'Buttons & Inputs', title: 'Buttons & Inputs', description: 'Satisfying toggles, buttons, and form controls.', icon: MousePointer2, color: 'from-orange-400 to-red-600' },
  { id: 'Typography & Text', title: 'Typography & Text', description: 'Glitch effects, typewriters, and neon texts.', icon: Type, color: 'from-fuchsia-400 to-pink-600' },
  { id: 'Backgrounds & Effects', title: 'Backgrounds & Effects', description: 'Ambient backgrounds, particles, and shaders.', icon: Sparkles, color: 'from-violet-400 to-fuchsia-600' },
  { id: 'Micro-interactions', title: 'Micro-interactions', description: 'Squishy, bouncing, dynamic tiny details.', icon: Zap, color: 'from-yellow-400 to-orange-600' },
];

// --- Loading Skeleton Component ---
const ShowcaseSkeleton = () => {
  return (
    <div className="h-[500px] w-full bg-neutral-900/60 backdrop-blur-xl border border-white/5 rounded-[2rem] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col animate-pulse">
      <div className="relative rounded-[1.5rem] bg-neutral-800/40 flex-grow mb-5 border border-white/5" />
      <div className="px-4 pb-3 flex flex-col justify-end">
        <div className="h-6 bg-neutral-800/80 rounded w-2/3 mb-3" />
        <div className="h-4 bg-neutral-800/60 rounded w-full mb-2" />
        <div className="h-4 bg-neutral-800/60 rounded w-4/5 mb-6" />
        <div className="flex gap-2">
           <div className="flex-1 h-12 bg-neutral-800/80 rounded-xl" />
           <div className="flex-1 h-12 bg-neutral-800/80 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 2000], ['0%', '30%']);
  const orb1Y = useTransform(scrollY, [0, 2000], ['0%', '60%']);
  const orb2Y = useTransform(scrollY, [0, 2000], ['0%', '-40%']);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCodePanel, setSelectedCodePanel] = useState<{ title: string, code: string } | null>(null);
  const [globalCodeCopied, setGlobalCodeCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedCategory]);

  const getCategory = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('3d') || t.includes('isometric') || t.includes('perspective') || t.includes('parallax')) return '3D & Depth';
    if (t.includes('button') || t.includes('click') || t.includes('switch') || t.includes('fab') || t.includes('slider') || t.includes('checkbox') || t.includes('toggle') || t.includes('dial') || t.includes('volume') || t.includes('like')) return 'Buttons & Inputs';
    if (t.includes('card') || t.includes('bento') || t.includes('menu') || t.includes('tab') || t.includes('sheet') || t.includes('folder') || t.includes('island') || t.includes('gallery') || t.includes('accordion') || t.includes('drawer')) return 'Navigation & Cards';
    if (t.includes('text') || t.includes('typewriter') || t.includes('glitch') || t.includes('neon') || t.includes('marquee') || t.includes('scramble') || t.includes('decode')) return 'Typography & Text';
    if (t.includes('orb') || t.includes('background') || t.includes('aurora') || t.includes('grid') || t.includes('skeleton') || t.includes('particle') || t.includes('ripple') || t.includes('gooey') || t.includes('blob')) return 'Backgrounds & Effects';
    return 'Micro-interactions';
  }

  const filteredEffects = selectedCategory 
    ? effectsData.filter(effect => getCategory(effect.title) === selectedCategory)
    : [];

  const handleViewCode = (title: string, componentName: string) => {
    const searchStr = `const ${componentName} = () => {`;
    const startIdx = appSource.indexOf(searchStr);
    if (startIdx === -1) {
       setSelectedCodePanel({ title, code: "// Code parsing unavailable in this environment." });
       return;
    }
    
    // Attempt to locate the end of the component
    // Assuming each component ends shortly before the next "// ---" comment or "const effectsData ="
    const nextCommentIdx = appSource.indexOf('// ---', startIdx + 10);
    const endFallback = appSource.indexOf(`const effectsData =`, startIdx);
    
    let endIdx = nextCommentIdx;
    if (endIdx === -1 || (endFallback !== -1 && endFallback < endIdx)) {
        endIdx = endFallback;
    }
    const code = appSource.substring(startIdx, endIdx).trim();
    setSelectedCodePanel({ title, code });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-50 font-sans selection:bg-purple-500/30 overflow-x-hidden relative">
      
      {/* Global Animated Background Grid with Parallax */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.15)_0%,transparent_60%)] pointer-events-none" />
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none h-[150vh] -top-[25vh]"
      >
        <motion.div 
          style={{ y: orb1Y }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 right-0 top-[20%] -z-10 m-auto h-[400px] w-[400px] rounded-full bg-purple-500 blur-[120px]"
        />
        <motion.div 
          style={{ y: orb2Y }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute left-[10%] top-[60%] -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500 blur-[120px]"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 min-h-screen flex flex-col">
          <AnimatePresence mode="wait">
            {selectedCodePanel ? (
               <motion.div 
                 key="code-view" 
                 initial={{ opacity: 0, y: 20 }} 
                 animate={{ opacity: 1, y: 0 }} 
                 exit={{ opacity: 0, y: -20 }}
                 className="flex-grow space-y-12"
               >
                 <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-neutral-900/60 backdrop-blur-xl border border-white/5 p-6 sm:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                   <div className="flex items-center gap-6">
                     <motion.button 
                       whileHover={{ x: -4 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setSelectedCodePanel(null); }}
                       className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
                     >
                       <ArrowLeft className="w-6 h-6" />
                     </motion.button>
                     <div>
                       <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{selectedCodePanel.title}</h2>
                       <p className="text-neutral-400 text-sm sm:text-base mt-2 font-medium">Full React Source Code</p>
                     </div>
                   </div>
                   <button
                     onClick={() => { 
                       navigator.clipboard.writeText(selectedCodePanel.code); 
                       setGlobalCodeCopied(true);
                       setTimeout(() => setGlobalCodeCopied(false), 2000);
                     }}
                     className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 border border-purple-400/20 active:scale-[0.98]"
                   >
                     {globalCodeCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                     {globalCodeCopied ? 'Copied!' : 'Copy Code'}
                   </button>
                 </div>

                 <div className="bg-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 sm:p-8 shadow-2xl overflow-x-auto">
                    <pre className="text-sm sm:text-base text-cyan-400 font-mono leading-relaxed inline-block min-w-full">
                       <code>{selectedCodePanel.code}</code>
                    </pre>
                 </div>
               </motion.div>
            ) : !selectedCategory ? (
               <motion.div 
                 key="home" 
                 initial={{ opacity: 0, y: 20 }} 
                 animate={{ opacity: 1, y: 0 }} 
                 exit={{ opacity: 0, y: -20 }}
                 className="flex-grow space-y-24"
               >
                 {/* Hero Section */}
                 <header className="pt-4 lg:pt-10">
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     
                     {/* Texts */}
                     <div className="text-center lg:text-left space-y-8">
                       <motion.div
                         initial={{ opacity: 0, scale: 0.9 }}
                         animate={{ opacity: 1, scale: 1 }}
                         transition={{ duration: 0.5 }}
                         className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-300 backdrop-blur-md shadow-xl"
                       >
                         <Sparkles className="w-4 h-4 text-amber-400" />
                         <span>100 Premium UI Animations</span>
                       </motion.div>
                       
                       <div>
                         <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4">
                           <span className="block text-white mb-2">Modern Web</span>
                           <motion.span
                             animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                             transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                             className="block bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 pb-4"
                           >
                             Interactions
                           </motion.span>
                         </h1>
                         <div className="text-lg text-neutral-400 max-w-xl mx-auto lg:mx-0">
                           I've massively expanded the showcase! Explore 100 unique, high-performance UI effects organized by category. Built with React, Tailwind CSS, and Framer Motion.
                         </div>
                       </div>
                       
                       <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start mt-8">
                         <motion.button 
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           transition={{ delay: 0.1, duration: 0.5, type: "spring" }}
                           onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                           className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-transform flex items-center gap-2"
                         >
                           Get Started <ArrowLeft className="w-5 h-5 -rotate-90" />
                         </motion.button>

                         <motion.div 
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                           className="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 sm:py-3 rounded-[2rem] sm:rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl"
                         >
                           <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-yellow-400 via-fuchsia-500 to-indigo-500 shadow-[0_0_15px_rgba(217,70,239,0.5)]">
                             <div className="bg-neutral-950 rounded-full p-[2px]">
                               <div className="w-14 h-14 rounded-full overflow-hidden">
                                 <img 
                                   src="https://i.postimg.cc/7Z0zNzMD/Untitled-design-20260330-201419-0000.png" 
                                   alt="Med Ben Taher" 
                                   className="w-full h-full object-cover object-top scale-[1.6] origin-top translate-y-1"
                                   referrerPolicy="no-referrer"
                                 />
                               </div>
                             </div>
                           </div>
                           <div className="flex flex-col items-center sm:items-start sm:pr-2">
                             <span className="text-neutral-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-0.5">Made By</span>
                             <span className="text-white font-black text-lg sm:text-xl tracking-wide">Med Ben Taher</span>
                           </div>
                         </motion.div>
                       </div>
                     </div>
                     
                     {/* 3D Graphic */}
                     <div className="relative mx-auto w-full max-w-md lg:max-w-xl hidden md:block" style={{ perspective: "1000px" }}>
                        <motion.div
                            animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, -2, 0, 2, 0], y: [-10, 10, -10] }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-neutral-900"
                        >
                           <img src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&w=1200&q=80" alt="Web Designer 3D Workspace" className="w-full h-[400px] object-cover opacity-80" />
                           <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-transparent to-cyan-500/20 pointer-events-none mix-blend-overlay" />
                        </motion.div>
                        {/* Floating elements to enhance the 3D feel */}
                        <motion.div animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-2xl shadow-2xl opacity-60 backdrop-blur-3xl" style={{ transformStyle: "preserve-3d", transform: "translateZ(50px)" }} />
                        <motion.div animate={{ y: [15, -15, 15], rotate: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 1 }} className="absolute -left-6 bottom-12 w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full shadow-2xl opacity-80 backdrop-blur-3xl" style={{ transformStyle: "preserve-3d", transform: "translateZ(80px)" }} />
                     </div>
                     
                   </div>
                 </header>

                 {/* Categories Section */}
                 <section id="categories" className="space-y-12">
                   <div className="text-center">
                     <h2 className="text-3xl font-bold text-white mb-4">Interaction Categories</h2>
                     <p className="text-neutral-400 max-w-2xl mx-auto">Choose a group below to dive into specialized web animations and micro-interactions.</p>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {categoriesInfo.map((cat) => {
                       const Icon = cat.icon;
                       return (
                         <motion.button
                           key={cat.id}
                           whileHover={{ y: -5, scale: 1.02 }}
                           whileTap={{ scale: 0.98 }}
                           onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setSelectedCategory(cat.id); }}
                           className="relative p-6 sm:p-8 rounded-[2rem] bg-neutral-900/60 backdrop-blur-xl border border-white/5 hover:border-white/15 flex flex-col items-start gap-5 text-left overflow-hidden group shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all"
                         >
                           <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                           <div className="p-4 rounded-2xl bg-neutral-800/50 border border-white/5 group-hover:bg-white/10 transition-colors shadow-inner">
                             <Icon className="w-8 h-8 text-neutral-400 group-hover:text-white transition-colors" />
                           </div>
                           <div className="space-y-2">
                             <h3 className="text-2xl font-bold text-white tracking-tight">{cat.title}</h3>
                             <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{cat.description}</p>
                           </div>
                         </motion.button>
                       )
                     })}
                   </div>
                 </section>
               </motion.div>
            ) : (
               <motion.div 
                 key="category-view" 
                 initial={{ opacity: 0, y: 20 }} 
                 animate={{ opacity: 1, y: 0 }} 
                 exit={{ opacity: 0, y: -20 }}
                 className="flex-grow space-y-12"
               >
                 <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-neutral-900/60 backdrop-blur-xl border border-white/5 p-6 sm:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
                   <div className="flex items-center gap-6">
                     <motion.button 
                       whileHover={{ x: -4 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setSelectedCategory(null); }}
                       className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
                     >
                       <ArrowLeft className="w-6 h-6" />
                     </motion.button>
                     <div>
                       <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{selectedCategory}</h2>
                       <p className="text-neutral-400 text-sm sm:text-base mt-2 font-medium">{filteredEffects.length} interactions available</p>
                     </div>
                   </div>
                   <div className="hidden sm:block p-4 rounded-2xl bg-white/5 border border-white/5 text-neutral-300">
                     {React.createElement(categoriesInfo.find(c => c.id === selectedCategory)?.icon || Cuboid, { className: 'w-8 h-8' })}
                   </div>
                 </div>

                 {/* Grid Showcase for Category */}
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 pt-8">
                   {isLoading ? (
                     Array.from({ length: 8 }).map((_, i) => (
                       <ShowcaseSkeleton key={i} />
                     ))
                   ) : (
                     filteredEffects.map((effect) => (
                       <ShowcaseItem
                         key={effect.id}
                         title={effect.title}
                         description={effect.description}
                         prompt={effect.prompt}
                         component={effect.component}
                         onViewCode={handleViewCode}
                       />
                     ))
                   )}
                   
                   {!isLoading && filteredEffects.length === 0 && (
                     <div className="col-span-full py-20 text-center text-neutral-500">
                       <p className="text-lg">No effects found in this category yet.</p>
                     </div>
                   )}
                 </div>
               </motion.div>
            )}
          </AnimatePresence>
      </div>
    </div>
  );
}
