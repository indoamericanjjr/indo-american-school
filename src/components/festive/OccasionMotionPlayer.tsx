import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCcw } from "lucide-react";

interface OccasionMotionPlayerProps {
  isOpen: boolean;
  onClose: () => void;
}

// Particle interface for 60 FPS Canvas Pyrotechnics & Golden Fireworks
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
  gravity: number;
  flicker?: boolean;
}

export const OccasionMotionPlayer: React.FC<OccasionMotionPlayerProps> = ({
  isOpen,
  onClose,
}) => {
  // Current active scene: 'battle' (Ram shooting Ravan) -> 'greeting' (Full-player festive greeting)
  const [scene, setScene] = useState<"battle" | "greeting">("battle");

  // Battle sub-phases:
  // 0: Ram draws bow (0s - 1.5s)
  // 1: Arrow flying (1.5s - 2.2s)
  // 2: Arrow hits Ravan -> Conflagration & Firecrackers burst (2.2s - 3.4s)
  const [battlePhase, setBattlePhase] = useState<0 | 1 | 2>(0);
  const [impactFlash, setImpactFlash] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const timer1Ref = useRef<NodeJS.Timeout | null>(null);
  const timer2Ref = useRef<NodeJS.Timeout | null>(null);
  const timer3Ref = useRef<NodeJS.Timeout | null>(null);
  const autoCloseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Spawn celebratory fireworks on canvas
  const createFireworkBurst = (
    originX: number,
    originY: number,
    count = 55,
    colors = ["#FFD700", "#FF4500", "#00F5FF", "#39FF14", "#FF1493", "#FFFFFF", "#FBBF24"]
  ) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 2.5 + Math.random() * 7.5;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2.5 + Math.random() * 3.5,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.016,
        gravity: 0.07,
        flicker: Math.random() > 0.4,
      });
    }
  };

  // Spawn flames from Ravana's effigy
  const createFlames = (originX: number, originY: number, count = 20) => {
    const flamePalette = ["#FF4500", "#FF8C00", "#FFD700", "#FFA500", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 110,
        y: originY + (Math.random() - 0.5) * 90,
        vx: (Math.random() - 0.5) * 2.8,
        vy: -3 - Math.random() * 5.5,
        color: flamePalette[Math.floor(Math.random() * flamePalette.length)],
        size: 3 + Math.random() * 4.5,
        alpha: 1,
        decay: 0.02 + Math.random() * 0.018,
        gravity: -0.06,
      });
    }
  };

  const clearAllTimers = () => {
    if (timer1Ref.current) clearTimeout(timer1Ref.current);
    if (timer2Ref.current) clearTimeout(timer2Ref.current);
    if (timer3Ref.current) clearTimeout(timer3Ref.current);
    if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current);
  };

  const handleClose = useCallback(() => {
    clearAllTimers();
    if (dontShowAgain) {
      const todayStr = new Date().toISOString().split("T")[0];
      try {
        localStorage.setItem("ias_dussehra_dismissed_date", todayStr);
      } catch {
        // Safe ignore
      }
    }
    onClose();
  }, [dontShowAgain, onClose]);

  // Automated Timeline Sequence
  const runSequence = useCallback(() => {
    clearAllTimers();
    setScene("battle");
    setBattlePhase(0);
    setImpactFlash(false);
    setScreenShake(false);
    particlesRef.current = [];

    // Step 1: Ram releases arrow (1.5s)
    timer1Ref.current = setTimeout(() => {
      setBattlePhase(1);
    }, 1500);

    // Step 2: Arrow hits Ravana -> Explosion, Flames & Fireworks (2.2s)
    timer2Ref.current = setTimeout(() => {
      setBattlePhase(2);
      setImpactFlash(true);
      setScreenShake(true);

      setTimeout(() => setImpactFlash(false), 500);
      setTimeout(() => setScreenShake(false), 650);

      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const rX = rect.width * 0.74;
        const rY = rect.height * 0.44;
        createFireworkBurst(rX, rY, 80);
        createFlames(rX, rY, 35);
      }
    }, 2200);

    // Step 3: Transition to FULL-PLAYER FESTIVE GREETING (3.4s)
    // The battle animation is completely removed, full greeting fills the player!
    timer3Ref.current = setTimeout(() => {
      setScene("greeting");

      // Auto-close after reading the greeting for 6 seconds so it doesn't annoy the user
      autoCloseTimerRef.current = setTimeout(() => {
        handleClose();
      }, 6000);
    }, 3400);
  }, [handleClose]);

  useEffect(() => {
    if (isOpen) {
      runSequence();
    }
    return () => clearAllTimers();
  }, [isOpen, runSequence]);

  // Periodic celebration fireworks in night sky during battle hit OR full greeting
  useEffect(() => {
    if (!isOpen) return;
    if (scene === "battle" && battlePhase < 2) return;

    const interval = setInterval(() => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const skyX = rect.width * (0.15 + Math.random() * 0.7);
      const skyY = rect.height * (0.08 + Math.random() * 0.4);
      createFireworkBurst(skyX, skyY, 40);

      if (scene === "battle") {
        createFlames(rect.width * 0.74, rect.height * 0.46, 12);
      }
    }, 650);

    return () => clearInterval(interval);
  }, [isOpen, scene, battlePhase]);

  // 60 FPS HTML5 Canvas Particle Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isRunning = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalCompositeOperation = "source-over";
      animFrameRef.current = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      isRunning = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
        {/* Dark ethereal backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window Container (Pure Edge-to-Edge Animated Video Player) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 18 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            x: screenShake ? [-4, 4, -3, 3, -1, 1, 0] : 0,
          }}
          exit={{ opacity: 0, scale: 0.93, y: 15 }}
          transition={{
            type: "spring",
            damping: 28,
            stiffness: 320,
            x: { duration: 0.45, ease: "easeInOut" },
          }}
          className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl border border-amber-500/30 bg-gradient-to-b from-[#140F1E] via-[#0C0B12] to-[#07060A] shadow-[0_0_95px_rgba(245,158,11,0.25)] overflow-hidden text-white my-auto z-10"
        >
          {/* Top Control Bar: School Logo + Dussehra Special Badge, "Don't show again", Replay, and Close */}
          <div className="px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between border-b border-amber-500/20 bg-amber-500/5 z-40 relative">
            {/* Left: School Logo + Dussehra Badge (Clean & Elegant) */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <img
                src="/indo-logo.webp"
                alt="Indo American School Logo"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-[0_0_12px_rgba(245,158,11,0.4)]"
              />
              <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-gradient-to-r from-amber-500 to-yellow-500 text-black shadow-md shadow-amber-500/20">
                Dussehra Special
              </span>
            </div>

            {/* Right: "Don't show again today", Replay, and Close (✕) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="hidden sm:flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-400 hover:text-slate-200 select-none mr-1">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="rounded border-slate-700 bg-black/40 text-amber-500 focus:ring-amber-500/40 w-3.5 h-3.5 cursor-pointer"
                />
                <span>Don&apos;t show again today</span>
              </label>

              <button
                onClick={runSequence}
                title="Replay Story"
                className="px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-md"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>

              <button
                onClick={handleClose}
                title="Close"
                className="p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all active:scale-95 cursor-pointer shadow-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pure Edge-to-Edge Animated Screen */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2.1/1] bg-gradient-to-b from-[#050409] via-[#0D0916] to-[#07050C] overflow-hidden select-none">
            {/* 60 FPS Particle Canvas for Fireworks and Pyrotechnics */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-20" />

            {/* Night Sky: Stars, Golden Crescent Moon & Distant Fairground Silhouette */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <div className="absolute top-4 left-1/3 w-8 h-8 rounded-full border border-amber-200/40 shadow-[0_0_25px_rgba(251,191,36,0.3)] bg-gradient-to-tr from-amber-100/20 to-transparent" />
              <svg
                viewBox="0 0 1000 180"
                className="absolute bottom-6 left-0 w-full h-20 text-black/50 fill-current opacity-70"
                preserveAspectRatio="none"
              >
                <path d="M0,180 L0,150 Q160,130 320,150 Q480,120 640,145 Q800,125 1000,150 L1000,180 Z" />
                <polygon points="490,145 500,85 510,145" />
                <polygon points="497,85 500,65 503,85" />
              </svg>
            </div>

            {/* ============================================================= */}
            {/* SCENE 1: THE BATTLE (Ram Shooting Arrow, Ravana Burning)      */}
            {/* ============================================================= */}
            <AnimatePresence>
              {scene === "battle" && (
                <motion.div
                  key="battle-scene"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full z-10"
                >
                  <svg
                    viewBox="0 0 1000 500"
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <defs>
                      {/* Celestial Solar Aura */}
                      <radialGradient id="divineSunGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                        <stop offset="30%" stopColor="#FDE047" stopOpacity="0.8" />
                        <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                      </radialGradient>

                      {/* Golden Armor Gradient */}
                      <linearGradient id="armorGold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="30%" stopColor="#F59E0B" />
                        <stop offset="70%" stopColor="#D97706" />
                        <stop offset="100%" stopColor="#92400E" />
                      </linearGradient>

                      {/* Saffron Silk Dhoti */}
                      <linearGradient id="silkSaffron" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FDBA74" />
                        <stop offset="40%" stopColor="#EA580C" />
                        <stop offset="100%" stopColor="#9A3412" />
                      </linearGradient>

                      {/* Flaming Arrow Trail */}
                      <linearGradient id="celestialFireTrail" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity="0" />
                        <stop offset="25%" stopColor="#F97316" stopOpacity="0.7" />
                        <stop offset="75%" stopColor="#FBBF24" />
                        <stop offset="100%" stopColor="#FFFFFF" />
                      </linearGradient>

                      {/* Ravana Robe Gradient */}
                      <linearGradient id="ravanaRoyalRobe" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9333EA" />
                        <stop offset="50%" stopColor="#6B21A8" />
                        <stop offset="100%" stopColor="#3B0764" />
                      </linearGradient>

                      {/* Effigy Gold Crown Gradient */}
                      <linearGradient id="royalMukut" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="40%" stopColor="#EAB308" />
                        <stop offset="100%" stopColor="#78350F" />
                      </linearGradient>
                    </defs>

                    {/* ----------------------------------------------------------- */}
                    {/* 1. LORD RAMA (Majestic Anatomical Archer Rig)               */}
                    {/* ----------------------------------------------------------- */}
                    <g transform="translate(150, 260)">
                      {/* Radiant Divine Aura */}
                      <circle cx="0" cy="-65" r="55" fill="url(#divineSunGlow)" />

                      {/* Stone Temple Plinth / Cliff Base */}
                      <path d="M -90 130 L 55 130 L 45 105 L -80 105 Z" fill="#292524" />
                      <rect x="-95" y="130" width="155" height="18" fill="#1C1917" rx="3" />
                      <path d="M -80 108 L 45 108" stroke="#EAB308" strokeWidth="2" strokeDasharray="6,4" />

                      {/* Quiver with Feathers on Back */}
                      <g transform="translate(-40, -50) rotate(-22)">
                        <rect x="0" y="0" width="14" height="75" rx="4" fill="url(#armorGold)" stroke="#78350F" strokeWidth="1.5" />
                        {/* Peaked Fletched Arrows */}
                        <path d="M -3 -18 L 7 0 L 17 -18" stroke="#FEF08A" strokeWidth="2.5" fill="none" />
                        <polygon points="2,-18 7,-26 12,-18" fill="#F59E0B" />
                        <polygon points="-4,-12 1,-20 6,-12" fill="#EAB308" />
                        <polygon points="8,-12 13,-20 18,-12" fill="#EAB308" />
                      </g>

                      {/* Flowing Celestial Sash (Uttariya) in wind */}
                      <motion.path
                        animate={{
                          d: [
                            "M -30 -10 Q -65 -5 -75 25 Q -55 50 -70 85",
                            "M -30 -10 Q -70 5 -80 30 Q -60 55 -75 90",
                            "M -30 -10 Q -65 -5 -75 25 Q -55 50 -70 85",
                          ],
                        }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        stroke="#F59E0B"
                        strokeWidth="5"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.85"
                      />

                      {/* Legs in Classical Archer Stance (Alidhasana) */}
                      {/* Back leg braced */}
                      <path d="M -32 20 Q -42 60 -40 105 L -26 105 Q -22 65 -18 20 Z" fill="url(#silkSaffron)" />
                      {/* Front leg dynamic forward */}
                      <path d="M 5 20 Q 15 55 24 105 L 38 105 Q 26 55 18 20 Z" fill="url(#silkSaffron)" />
                      {/* Pleated Dhoti Center Folds */}
                      <path d="M -22 20 C -25 50 -20 85 -18 105 L 8 105 C 10 85 8 50 4 20 Z" fill="#C2410C" />
                      <path d="M -15 20 L -8 105" stroke="#FDE047" strokeWidth="2" />
                      <path d="M -5 20 L 0 105" stroke="#FDE047" strokeWidth="2" />

                      {/* Golden Sandals (Paduka) */}
                      <rect x="-44" y="104" width="22" height="6" rx="2" fill="url(#armorGold)" />
                      <rect x="22" y="104" width="22" height="6" rx="2" fill="url(#armorGold)" />

                      {/* Muscular Torso with Embossed Golden Kavach (Armor) */}
                      <path
                        d="M -26 -38 C -15 -42 12 -42 18 -38 C 16 -10 12 12 8 22 C -8 24 -18 24 -24 22 C -26 12 -28 -10 -26 -38 Z"
                        fill="url(#armorGold)"
                        stroke="#78350F"
                        strokeWidth="1.5"
                      />
                      {/* Embossed Sunburst on Breastplate */}
                      <circle cx="-3" cy="-12" r="9" fill="#FEF08A" />
                      <circle cx="-3" cy="-12" r="5" fill="#DC2626" />
                      {/* Pearl Necklace */}
                      <path d="M -16 -36 Q -3 -20 10 -36" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />

                      {/* Noble Head & Neck */}
                      <path d="M -10 -38 L -10 -46 L 4 -46 L 4 -38 Z" fill="#FED7AA" />
                      {/* Profile Face */}
                      <path
                        d="M -14 -52 C -14 -64 2 -64 5 -52 C 5 -44 -2 -42 -5 -42 C -10 -42 -14 -46 -14 -52 Z"
                        fill="#FED7AA"
                      />
                      {/* Red Tilak */}
                      <path d="M 2 -55 L 4 -55" stroke="#DC2626" strokeWidth="2.5" />
                      <circle cx="3" cy="-58" r="1.5" fill="#DC2626" />

                      {/* Majestic Royal Mukut (Multi-Tier Crown with Peacock Feather) */}
                      <path
                        d="M -18 -62 L 6 -62 L 0 -92 L -5 -75 L -10 -92 Z"
                        fill="url(#royalMukut)"
                        stroke="#FEF08A"
                        strokeWidth="1.5"
                      />
                      <circle cx="-4" cy="-94" r="3.5" fill="#EF4444" />
                      {/* Peacock Feather Crest */}
                      <path d="M -5 -94 Q -2 -112 5 -118 Q 8 -105 -2 -94" fill="#0284C7" stroke="#10B981" strokeWidth="1.5" />
                      <circle cx="2" cy="-110" r="2.5" fill="#F59E0B" />

                      {/* Left Arm extended forward holding bow */}
                      <path
                        d="M 12 -32 Q 28 -28 44 -24"
                        stroke="#FED7AA"
                        strokeWidth="9"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <rect x="22" y="-32" width="8" height="12" fill="url(#armorGold)" rx="2" />

                      {/* Right Arm pulling bowstring back smoothly */}
                      <motion.path
                        animate={{
                          d: battlePhase === 0
                            ? "M -20 -30 Q -42 -22 -22 -14" // Pulled back tightly to ear
                            : "M -20 -30 Q -24 -24 8 -18",   // Released spring forward
                        }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        stroke="#FED7AA"
                        strokeWidth="8.5"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* The Divine Recurve Bow (Kodanda) */}
                      <g transform="translate(44, -24)">
                        {/* Carved Double-Recurve Golden Bow */}
                        <path
                          d="M -4 -90 C -28 -40 -32 0 -2 90"
                          stroke="url(#armorGold)"
                          strokeWidth="7"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <path
                          d="M -4 -90 C -18 -40 -20 0 -2 90"
                          stroke="#FEF08A"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                        {/* Lotus End Terminals */}
                        <circle cx="-4" cy="-90" r="4.5" fill="#DC2626" />
                        <circle cx="-2" cy="90" r="4.5" fill="#DC2626" />

                        {/* Animated Bowstring with Realistic Spring Physics */}
                        <motion.path
                          animate={{
                            d: battlePhase === 0
                              ? "M -4 -90 L -38 0 L -2 90" // Stretched back with tension
                              : "M -4 -90 L -2 0 L -2 90",  // Snapped straight on release
                          }}
                          transition={{ duration: 0.15 }}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          fill="none"
                        />
                      </g>

                      {/* Arrow Notched on Bow during Aiming (Phase 0) */}
                      {battlePhase === 0 && (
                        <g transform="translate(8, -24)">
                          <line x1="-36" y1="0" x2="52" y2="0" stroke="url(#celestialFireTrail)" strokeWidth="4.5" />
                          <polygon points="52,-7 68,0 52,7" fill="#FEF08A" />
                          <circle cx="66" cy="0" r="12" fill="url(#divineSunGlow)" />
                        </g>
                      )}
                    </g>

                    {/* ----------------------------------------------------------- */}
                    {/* 2. THE BLAZING ARROW IN FLIGHT (Phase 1)                    */}
                    {/* ----------------------------------------------------------- */}
                    {battlePhase === 1 && (
                      <motion.g
                        initial={{ x: 202, y: 236 }}
                        animate={{ x: 736, y: 236 }}
                        transition={{ duration: 0.7, ease: [0.25, 0.8, 0.25, 1] }}
                      >
                        {/* Dynamic Double Comet Flame Trail */}
                        <line x1="-140" y1="0" x2="0" y2="0" stroke="url(#celestialFireTrail)" strokeWidth="7" strokeLinecap="round" />
                        <line x1="-200" y1="0" x2="-50" y2="0" stroke="#F59E0B" strokeWidth="3" opacity="0.7" />
                        {/* Starburst Arrowhead */}
                        <polygon points="0,-8 24,0 0,8" fill="#FFFFFF" />
                        <circle cx="20" cy="0" r="20" fill="url(#divineSunGlow)" />
                      </motion.g>
                    )}

                    {/* ----------------------------------------------------------- */}
                    {/* 3. 10-HEADED RAVANA (Grand Majestic Effigy Rig)             */}
                    {/* ----------------------------------------------------------- */}
                    <g transform="translate(740, 225)">
                      {/* Bamboo Effigy Stand */}
                      <rect x="-65" y="165" width="130" height="18" fill="#292524" rx="4" />
                      <line x1="0" y1="15" x2="0" y2="165" stroke="#44403C" strokeWidth="12" />

                      {/* Animated Effigy Body (staggers and turns fiery on impact) */}
                      <motion.g
                        animate={
                          battlePhase >= 2
                            ? {
                                x: [0, -7, 7, -5, 5, 0],
                                scale: [1, 1.05, 0.98, 1],
                                filter: [
                                  "drop-shadow(0 0 20px #F59E0B)",
                                  "drop-shadow(0 0 45px #EF4444)",
                                  "drop-shadow(0 0 30px #F59E0B)",
                                ],
                              }
                            : {}
                        }
                        transition={{
                          duration: 0.55,
                          repeat: battlePhase >= 2 ? Infinity : 0,
                          repeatType: "reverse",
                        }}
                      >
                        {/* Pleated Royal Effigy Robes with Gold Brocade */}
                        <path
                          d="M -60 45 L 60 45 L 75 160 L -75 160 Z"
                          fill={battlePhase >= 2 ? "#DC2626" : "url(#ravanaRoyalRobe)"}
                        />
                        {/* Decorative Gold Festive Bands */}
                        <line x1="-68" y1="85" x2="68" y2="85" stroke="#FDE047" strokeWidth="4" />
                        <line x1="-72" y1="125" x2="72" y2="125" stroke="#FBBF24" strokeWidth="4" />

                        {/* Armored Demonic Torso */}
                        <path
                          d="M -50 -35 L 50 -35 L 42 45 L -42 45 Z"
                          fill={battlePhase >= 2 ? "#991B1B" : "#4A044E"}
                          stroke="#EAB308"
                          strokeWidth="3.5"
                        />
                        {/* Golden Navel Target Chakra (Sacred Spot of Nectar) */}
                        <circle cx="0" cy="8" r="16" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
                        <circle cx="0" cy="8" r="8" fill="#DC2626" />

                        {/* Effigy Arms holding traditional curved swords and maces */}
                        <path d="M -50 -15 L -88 -45 L -92 -38" stroke="#7E22CE" strokeWidth="8" strokeLinecap="round" fill="none" />
                        {/* Flaming Chandrahasa Sword */}
                        <path d="M -105 -80 Q -110 -40 -92 -38" stroke="#E2E8F0" strokeWidth="6" fill="none" />

                        <path d="M 50 -15 L 88 -45 L 92 -38" stroke="#7E22CE" strokeWidth="8" strokeLinecap="round" fill="none" />
                        <path d="M 105 -80 Q 110 -40 92 -38" stroke="#E2E8F0" strokeWidth="6" fill="none" />

                        {/* ======================================================= */}
                        {/* 10 HEADS CRESCENT (Intricate Crowns, Eyes, & Mustaches) */}
                        {/* ======================================================= */}
                        <g transform="translate(0, -75)">
                          {/* Head -4 (Far Left) */}
                          <g transform="translate(-86, 12) scale(0.72)">
                            <circle cx="0" cy="0" r="15" fill="#7E22CE" stroke="#FDE047" strokeWidth="1" />
                            <polygon points="-13,-12 13,-12 0,-34" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head -3 */}
                          <g transform="translate(-64, 8) scale(0.76)">
                            <circle cx="0" cy="0" r="15" fill="#6B21A8" stroke="#FDE047" strokeWidth="1" />
                            <polygon points="-13,-12 13,-12 0,-36" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head -2 */}
                          <g transform="translate(-44, 4) scale(0.82)">
                            <circle cx="0" cy="0" r="16" fill="#6B21A8" stroke="#FDE047" strokeWidth="1.2" />
                            <polygon points="-14,-12 14,-12 0,-38" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head -1 */}
                          <g transform="translate(-22, 1) scale(0.88)">
                            <circle cx="0" cy="0" r="16" fill="#581C87" stroke="#FDE047" strokeWidth="1.2" />
                            <polygon points="-14,-12 14,-12 0,-40" fill="url(#royalMukut)" />
                            <circle cx="-5" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="5" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>

                          {/* MAIN CENTER HEAD (Colossal Demon King with Mustaches) */}
                          <g transform="translate(0, -4) scale(1.2)">
                            <circle cx="0" cy="0" r="18" fill="#4A044E" stroke="#FDE047" strokeWidth="2" />
                            <polygon points="-18,-14 18,-14 0,-48 -9,-26 9,-26" fill="url(#royalMukut)" stroke="#FEF08A" strokeWidth="1" />
                            <circle cx="0" cy="-50" r="3.5" fill="#EF4444" />
                            {/* Upturned Demonic Mustaches */}
                            <path d="M -12 4 Q 0 10 12 4 Q 15 -1 16 -4" stroke="#000000" strokeWidth="3" fill="none" strokeLinecap="round" />
                            {/* Glowing Third Eye */}
                            <ellipse cx="0" cy="-7" rx="2" ry="3.5" fill="#DC2626" />
                            {/* Menacing Eyes */}
                            <circle cx="-6" cy="-2" r="2.5" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="6" cy="-2" r="2.5" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>

                          {/* Head +1 */}
                          <g transform="translate(22, 1) scale(0.88)">
                            <circle cx="0" cy="0" r="16" fill="#581C87" stroke="#FDE047" strokeWidth="1.2" />
                            <polygon points="-14,-12 14,-12 0,-40" fill="url(#royalMukut)" />
                            <circle cx="-5" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="5" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head +2 */}
                          <g transform="translate(44, 4) scale(0.82)">
                            <circle cx="0" cy="0" r="16" fill="#6B21A8" stroke="#FDE047" strokeWidth="1.2" />
                            <polygon points="-14,-12 14,-12 0,-38" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head +3 */}
                          <g transform="translate(64, 8) scale(0.76)">
                            <circle cx="0" cy="0" r="15" fill="#6B21A8" stroke="#FDE047" strokeWidth="1" />
                            <polygon points="-13,-12 13,-12 0,-36" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head +4 */}
                          <g transform="translate(86, 12) scale(0.72)">
                            <circle cx="0" cy="0" r="15" fill="#7E22CE" stroke="#FDE047" strokeWidth="1" />
                            <polygon points="-13,-12 13,-12 0,-34" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                          {/* Head +5 (Far Right) */}
                          <g transform="translate(106, 17) scale(0.66)">
                            <circle cx="0" cy="0" r="14" fill="#9333EA" stroke="#FDE047" strokeWidth="1" />
                            <polygon points="-12,-11 12,-11 0,-32" fill="url(#royalMukut)" />
                            <circle cx="-4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                            <circle cx="4" cy="-2" r="2" fill={battlePhase >= 2 ? "#EF4444" : "#FEF08A"} />
                          </g>
                        </g>
                      </motion.g>

                      {/* Roaring Multi-Layer Flames when hit (Phase 2) */}
                      {battlePhase >= 2 && (
                        <motion.g
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: [1, 1.25, 1.1] }}
                          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                        >
                          <circle cx="0" cy="8" r="48" fill="url(#divineSunGlow)" />
                          <path d="M -35 25 Q -60 -35 0 -95 Q 60 -35 35 25 Z" fill="#EF4444" opacity="0.75" />
                          <path d="M -24 25 Q -35 -25 0 -75 Q 35 -25 24 25 Z" fill="#F59E0B" opacity="0.85" />
                          <path d="M -12 18 Q 0 -15 0 -55 Q 18 -15 12 18 Z" fill="#FEF08A" opacity="0.95" />
                        </motion.g>
                      )}
                    </g>

                    {/* ----------------------------------------------------------- */}
                    {/* 4. AUDIENCE SILHOUETTE (Cheering Spectators in Foreground)  */}
                    {/* ----------------------------------------------------------- */}
                    <g transform="translate(0, 420)">
                      <path d="M 0 45 Q 250 35 500 42 Q 750 32 1000 45 L 1000 90 L 0 90 Z" fill="#0A0912" />
                      <g className="fill-black/95">
                        <motion.g animate={battlePhase >= 2 ? { y: [0, -6, 0] } : {}} transition={{ duration: 0.7, repeat: Infinity }}>
                          <circle cx="60" cy="38" r="11" />
                          <path d="M 45 65 Q 60 45 75 65 Z" />
                          <circle cx="120" cy="35" r="11" />
                          <path d="M 105 65 Q 120 42 135 65 Z" />
                          <line x1="110" y1="46" x2="100" y2="24" stroke="#000" strokeWidth="4" />
                          <line x1="130" y1="46" x2="140" y2="24" stroke="#000" strokeWidth="4" />

                          <circle cx="340" cy="34" r="11" />
                          <path d="M 322 65 Q 340 42 358 65 Z" />
                          <line x1="350" y1="48" x2="365" y2="20" stroke="#000" strokeWidth="4" />
                          <circle cx="365" cy="20" r="4" fill="#FBBF24" />

                          <circle cx="500" cy="36" r="11" />
                          <path d="M 482 65 Q 500 44 518 65 Z" />

                          <circle cx="700" cy="30" r="12" />
                          <path d="M 680 65 Q 700 38 720 65 Z" />
                          <line x1="690" y1="45" x2="675" y2="16" stroke="#000" strokeWidth="4" />
                          <line x1="710" y1="45" x2="725" y2="16" stroke="#000" strokeWidth="4" />

                          <circle cx="750" cy="36" r="10" />
                          <path d="M 735 65 Q 750 46 765 65 Z" />
                          <line x1="760" y1="48" x2="775" y2="10" stroke="#78350F" strokeWidth="3" />
                          <polygon points="775,10 795,18 775,26" fill="#F97316" />

                          <circle cx="820" cy="32" r="11" />
                          <path d="M 802 65 Q 820 40 838 65 Z" />
                          <circle cx="920" cy="35" r="11" />
                          <path d="M 902 65 Q 920 44 938 65 Z" />
                        </motion.g>
                      </g>
                    </g>
                  </svg>

                  {/* Impact Flash Shockwave */}
                  {impactFlash && (
                    <motion.div
                      initial={{ scale: 0.2, opacity: 1 }}
                      animate={{ scale: 2.4, opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="absolute top-[45%] left-[74%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-radial-gradient from-white via-amber-300 to-transparent pointer-events-none z-30"
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ============================================================= */}
            {/* SCENE 2: FULL-PLAYER GRAND FESTIVE GREETING                   */}
            {/* (Replaces the battle scene completely once Ravana is struck!) */}
            {/* ============================================================= */}
            <AnimatePresence>
              {scene === "greeting" && (
                <motion.div
                  key="greeting-scene"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full z-30 flex flex-col items-center justify-center p-4 sm:p-8 text-center select-none"
                >
                  {/* Subtle Ambient Cosmic Glow */}
                  <div className="absolute inset-0 bg-radial-gradient from-amber-500/20 via-transparent to-transparent pointer-events-none" />

                  {/* Sacred Devanagari Heading with ample top clearance so matras are never cut off */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="pt-4 sm:pt-6 pb-2"
                  >
                    <p className="text-3xl sm:text-5xl md:text-6xl font-black text-amber-300 font-serif tracking-wider leading-relaxed drop-shadow-[0_0_35px_rgba(245,158,11,0.6)]">
                      ॥ शुभ विजयादशमी ॥
                    </p>
                  </motion.div>

                  {/* English Greeting Title */}
                  <motion.h2
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.6 }}
                    className="text-base sm:text-2xl md:text-3xl font-extrabold text-white tracking-widest uppercase mb-2 sm:mb-3"
                  >
                    HAPPY DUSSEHRA
                  </motion.h2>

                  {/* Warm Festive Greeting Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="max-w-xl mx-auto px-2"
                  >
                    <p className="text-xs sm:text-base md:text-lg text-amber-100/95 leading-relaxed font-medium mb-3">
                      Indo American School wishes all students, parents, teachers, and well-wishers a joyful, blessed, and victorious Dussehra!
                    </p>
                    <p className="text-[11px] sm:text-sm text-amber-200/80 font-normal">
                      May the triumph of light over darkness and truth over untruth inspire your journey toward wisdom, humility, and limitless achievement.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OccasionMotionPlayer;
