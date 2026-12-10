import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Volume2, VolumeX, RotateCcw, Sparkles } from "lucide-react";

interface DussehraModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Particle interface for canvas fireworks & fire embers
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
}

export const DussehraCelebrationModal: React.FC<DussehraModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Animation phases: 'aiming' -> 'shooting' -> 'impact' -> 'celebration'
  const [phase, setPhase] = useState<"aiming" | "shooting" | "impact" | "celebration">("aiming");
  const [isMuted, setIsMuted] = useState(true);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  // Initialize Web Audio Context on user interaction (unmute)
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Synthesize sound effects using Web Audio API
  const playSound = (type: "bow" | "arrow" | "explosion" | "crackles") => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === "bow") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.35);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === "arrow") {
        // High divine swoosh
        const bufferSize = Math.floor(ctx.sampleRate * 0.5);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(3200, now + 0.25);
        filter.frequency.exponentialRampToValueAtTime(800, now + 0.5);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.5);
      } else if (type === "explosion") {
        // Resonant boom
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(25, now + 0.9);
        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.95);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.95);
      } else if (type === "crackles") {
        // Multi sparkler crackles
        for (let k = 0; k < 7; k++) {
          const delay = now + k * 0.07 + Math.random() * 0.04;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(700 + Math.random() * 1000, delay);
          gain.gain.setValueAtTime(0.06, delay);
          gain.gain.exponentialRampToValueAtTime(0.005, delay + 0.06);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(delay);
          osc.stop(delay + 0.07);
        }
      }
    } catch {
      // Audio fails gracefully if user has not interacted
    }
  };

  // Generate celestial firework bursts on canvas
  const createFireworkBurst = (originX: number, originY: number, count = 50, colors = ["#F59E0B", "#EF4444", "#10B981", "#38BDF8", "#F43F5E", "#FDE047"]) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const speed = 2.5 + Math.random() * 7;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2.5 + Math.random() * 3.5,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.018,
        gravity: 0.07,
      });
    }
  };

  // Generate golden flame embers rising from Ravana
  const createFlames = (originX: number, originY: number, count = 16) => {
    const flameColors = ["#FF4500", "#FF8C00", "#FFD700", "#FFA500", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 110,
        y: originY + (Math.random() - 0.5) * 90,
        vx: (Math.random() - 0.5) * 2.8,
        vy: -3 - Math.random() * 5,
        color: flameColors[Math.floor(Math.random() * flameColors.length)],
        size: 3 + Math.random() * 4,
        alpha: 1,
        decay: 0.02 + Math.random() * 0.02,
        gravity: -0.06, // Floats upward
      });
    }
  };

  // Theatrical cinematic sequence timeline
  const runSequence = () => {
    setPhase("aiming");
    setScreenShake(false);
    particlesRef.current = [];

    // Phase 1: Rama focuses & draws divine bow (0.0s - 1.2s)
    const t1 = setTimeout(() => {
      playSound("bow");
    }, 450);

    // Phase 2: Arrow release & flight (1.3s - 2.1s)
    const t2 = setTimeout(() => {
      setPhase("shooting");
      playSound("arrow");
    }, 1300);

    // Phase 3: Arrow strikes Ravana (2.1s)
    const t3 = setTimeout(() => {
      setPhase("impact");
      setScreenShake(true);
      playSound("explosion");
      playSound("crackles");

      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const rX = rect.width * 0.73; // Ravana center
        const rY = rect.height * 0.44;
        createFireworkBurst(rX, rY, 80);
        createFlames(rX, rY, 30);
      }
    }, 2100);

    // Stop screen shake shortly after impact
    const tShake = setTimeout(() => {
      setScreenShake(false);
    }, 2600);

    // Phase 4: Celebration fireworks & greeting reveal (3.3s)
    const t4 = setTimeout(() => {
      setPhase("celebration");
      playSound("crackles");
    }, 3300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tShake);
      clearTimeout(t4);
    };
  };

  useEffect(() => {
    if (isOpen) {
      const cancelSequence = runSequence();
      return () => cancelSequence();
    }
  }, [isOpen]);

  // Periodic celebration fireworks in night sky during celebration phase
  useEffect(() => {
    if (phase !== "impact" && phase !== "celebration") return;

    const interval = setInterval(() => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      // Burst fireworks across the night sky
      const skyX = rect.width * (0.35 + Math.random() * 0.55);
      const skyY = rect.height * (0.12 + Math.random() * 0.35);
      createFireworkBurst(skyX, skyY, 40);

      // Continuous golden fire embers at Ravana
      createFlames(rect.width * 0.73, rect.height * 0.45, 12);
      playSound("crackles");
    }, 800);

    return () => clearInterval(interval);
  }, [phase, isMuted]);

  // 60 FPS HTML5 Canvas Particle Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isRunning = true;

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };
    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lighter blend mode creates intense glowing fireworks and fire bloom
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
      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      isRunning = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, []);

  const handleClose = () => {
    if (dontShowAgain) {
      const todayStr = new Date().toISOString().split("T")[0];
      try {
        localStorage.setItem("ias_dussehra_dismissed_date", todayStr);
      } catch {
        // Ignore local storage error
      }
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
        {/* Dark ethereal backdrop with golden twilight blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            x: screenShake ? [-4, 4, -3, 3, -1, 1, 0] : 0,
          }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          transition={{
            type: "spring",
            damping: 26,
            stiffness: 300,
            x: { duration: 0.45, ease: "easeInOut" },
          }}
          className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl border border-amber-500/30 bg-gradient-to-b from-[#140F1D] via-[#0C0B12] to-[#07060A] shadow-[0_0_90px_rgba(245,158,11,0.22)] overflow-hidden text-white my-auto z-10"
        >
          {/* Top Control Bar (Audio Mute Toggle, Replay, Close) */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 flex items-center gap-2">
            <button
              onClick={() => {
                const nextMute = !isMuted;
                setIsMuted(nextMute);
                if (!nextMute) {
                  getAudioContext();
                }
              }}
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-1.5 backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              <span className="hidden sm:inline">{isMuted ? "Audio Off" : "Sound On"}</span>
            </button>

            <button
              onClick={runSequence}
              title="Replay Story"
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-black/60 hover:bg-black/80 border border-amber-500/30 text-amber-300 text-xs font-medium flex items-center gap-1.5 backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Replay</span>
            </button>

            <button
              onClick={handleClose}
              title="Close Greeting"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Golden Festive Header Badge */}
          <div className="pt-3 px-4 sm:pt-4 sm:px-6 flex items-center justify-between border-b border-amber-500/20 bg-amber-500/5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Sparkles className="w-4 h-4 text-black" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-400">
                  Indo American School Jhajjar
                </p>
                <p className="text-[11px] sm:text-xs text-amber-200/80 font-medium">
                  Grand Festive Celebration
                </p>
              </div>
            </div>
          </div>

          {/* Theatrical Cinematic Stage */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[2.1/1] bg-black overflow-hidden select-none">
            {/* High-Resolution Epic Illustration Layer with Smooth Cinematic Camera Motion */}
            <motion.div
              animate={{
                scale: phase === "aiming" ? 1.05 : phase === "shooting" ? 1.03 : 1,
                x: phase === "aiming" ? "-1.5%" : phase === "shooting" ? "1%" : "0%",
              }}
              transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src="/dussehra_epic_battle.jpg"
                alt="Dussehra Celebration - Lord Rama and Ravana"
                className="w-full h-full object-cover object-center pointer-events-none"
              />

              {/* Dynamic Aura on Lord Rama's Divine Bow (during aiming phase) */}
              <motion.div
                animate={{
                  opacity: phase === "aiming" ? [0.4, 0.85, 0.5] : 0,
                  scale: phase === "aiming" ? [0.95, 1.08, 1] : 0.9,
                }}
                transition={{ duration: 0.9, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-[26%] left-[28%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-radial-gradient from-amber-400/50 via-yellow-500/20 to-transparent pointer-events-none blur-lg"
              />

              {/* Dynamic Blazing Aura on Ravana's Effigy (during conflagration & celebration) */}
              <motion.div
                animate={{
                  opacity: phase === "impact" || phase === "celebration" ? [0.5, 0.9, 0.6] : 0,
                  scale: phase === "impact" || phase === "celebration" ? [1, 1.15, 1.05] : 0.9,
                }}
                transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-[38%] left-[73%] -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-radial-gradient from-orange-500/50 via-red-600/25 to-transparent pointer-events-none blur-xl"
              />
            </motion.div>

            {/* Flaming Arrow In Flight (Phase: 'shooting') */}
            {phase === "shooting" && (
              <motion.div
                initial={{ left: "34%", top: "35%", opacity: 0 }}
                animate={{ left: "73%", top: "42%", opacity: [0, 1, 1] }}
                transition={{ duration: 0.8, ease: [0.25, 0.8, 0.25, 1] }}
                className="absolute -translate-y-1/2 pointer-events-none z-20"
              >
                {/* Arrow Head with Divine Glow & Comet Tail */}
                <div className="relative flex items-center">
                  {/* Blazing Comet Tail */}
                  <div className="w-24 sm:w-36 h-2 rounded-full bg-gradient-to-r from-transparent via-amber-500 to-white shadow-[0_0_20px_#F59E0B]" />
                  {/* Arrowhead */}
                  <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_25px_#FFFFFF,0_0_40px_#F59E0B]" />
                  {/* Flame flare */}
                  <div className="absolute right-0 w-8 h-8 rounded-full bg-amber-400/80 blur-xs" />
                </div>
              </motion.div>
            )}

            {/* Impact Flash Shockwave (Phase: 'impact') */}
            {phase === "impact" && (
              <motion.div
                initial={{ scale: 0.2, opacity: 1 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="absolute top-[42%] left-[73%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-radial-gradient from-white via-amber-300 to-transparent pointer-events-none z-20"
              />
            )}

            {/* Canvas Layer for 60 FPS Firework Bursts & Rising Flame Embers */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
            />
          </div>

          {/* Grand Festive Greeting Card (Clean, Luxurious, Free of Cluttered Buttons) */}
          <div className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-[#110E1A] to-[#08070C] border-t border-amber-500/20 text-center relative z-20">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 via-transparent to-transparent pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative z-10 max-w-xl mx-auto"
            >
              {/* Sacred Sanskrit / Hindi Blessing Heading */}
              <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 tracking-wide mb-1 font-serif">
                ॥ शुभ विजयादशमी ॥
              </p>

              {/* Modern English Title */}
              <h2 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white mb-2">
                HAPPY DUSSEHRA FROM INDO AMERICAN SCHOOL
              </h2>

              {/* Elegant Festive Message */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-3">
                May the divine triumph of light over darkness, truth over untruth, and wisdom over ignorance illuminate the path of our students toward greatness and virtue.
              </p>

              {/* "Don't show again today" Option */}
              <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer hover:text-slate-200 select-none">
                  <input
                    type="checkbox"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                    className="rounded border-slate-700 bg-black/40 text-amber-500 focus:ring-amber-500/40 w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>Don&apos;t show this greeting again today</span>
                </label>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DussehraCelebrationModal;
