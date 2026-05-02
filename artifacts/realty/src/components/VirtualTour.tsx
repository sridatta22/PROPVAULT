import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Play, RotateCcw, Info } from "lucide-react";
import { getTourRooms, TourRoom } from "@/data/tourRooms";

/* ─── Pan hook ───────────────────────────────────────────── */
function usePan(roomId: string) {
  const [pan, setPan] = useState(30);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartPan = useRef(30);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dirRef = useRef(1);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset pan when room changes
  useEffect(() => { setPan(30); }, [roomId]);

  const startAutoPan = useCallback(() => {
    if (autoRef.current) return;
    autoRef.current = setInterval(() => {
      setPan((p) => {
        const next = p + dirRef.current * 0.18;
        if (next >= 70) { dirRef.current = -1; return 70; }
        if (next <= 10) { dirRef.current = 1; return 10; }
        return next;
      });
    }, 16);
  }, []);

  const stopAutoPan = useCallback(() => {
    if (autoRef.current) { clearInterval(autoRef.current); autoRef.current = null; }
  }, []);

  const scheduleAutoPan = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(startAutoPan, 3000);
  }, [startAutoPan]);

  useEffect(() => {
    scheduleAutoPan();
    return () => {
      stopAutoPan();
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [roomId, scheduleAutoPan, stopAutoPan]);

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartPan.current = pan;
    stopAutoPan();
    if (idleTimer.current) clearTimeout(idleTimer.current);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const delta = (e.clientX - dragStartX.current) / (e.currentTarget as HTMLElement).offsetWidth;
    const newPan = Math.max(0, Math.min(100, dragStartPan.current - delta * 80));
    setPan(newPan);
  };

  const onPointerUp = () => {
    isDragging.current = false;
    scheduleAutoPan();
  };

  return { pan, onPointerDown, onPointerMove, onPointerUp };
}

/* ─── Hotspot ────────────────────────────────────────────── */
function Hotspot({ label, x, y, pan }: { label: string; x: number; y: number; pan: number }) {
  const [visible, setVisible] = useState(false);
  // Map x from pan-adjusted space: hotspot x is in the original 0-100 space of the wide image
  // We show hotspots that fall in the visible window (pan ± ~35%)
  const adjustedX = x - pan + 50; // center at 50% when pan matches hotspot

  if (adjustedX < 8 || adjustedX > 92) return null;

  return (
    <motion.div
      className="absolute z-20 cursor-pointer"
      style={{ left: `${adjustedX}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
    >
      <button
        className="relative group"
        onClick={() => setVisible((v) => !v)}
        aria-label={label}
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-white/60 animate-ping" style={{ animationDuration: "2.5s" }} />
        <span className="relative w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm border-2 border-primary flex items-center justify-center shadow-lg">
          <Info size={10} className="text-primary" />
        </span>
        {/* Label tooltip */}
        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-foreground/95 text-background text-[11px] font-bold px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl"
            >
              {label}
              <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground/95" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}

/* ─── Room view ──────────────────────────────────────────── */
function RoomView({ room }: { room: TourRoom }) {
  const { pan, onPointerDown, onPointerMove, onPointerUp } = usePan(room.id);

  return (
    <div className="relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* Background image — panned via backgroundPosition */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${room.image})`,
          backgroundSize: "180% 100%",
          backgroundPosition: `${pan}% 50%`,
          backgroundRepeat: "no-repeat",
        }}
        transition={{ backgroundPosition: { duration: 0 } }}
      />

      {/* Gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50 pointer-events-none" />

      {/* Pan progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 pointer-events-none z-10">
        <motion.div
          className="h-full bg-primary/80 rounded-full"
          style={{ width: `${pan}%` }}
        />
      </div>

      {/* Drag hint — fades after first interaction */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 pointer-events-none z-20"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        key={room.id}
      >
        <RotateCcw size={12} className="text-white/80" />
        <span className="text-white/80 text-xs font-semibold">Drag to explore</span>
        <ChevronLeft size={12} className="text-white/80" />
        <ChevronRight size={12} className="text-white/80" />
      </motion.div>

      {/* Hotspots */}
      {room.hotspots.map((h) => (
        <Hotspot key={h.label} label={h.label} x={h.x} y={h.y} pan={pan} />
      ))}
    </div>
  );
}

/* ─── Thumbnail ──────────────────────────────────────────── */
function Thumbnail({ room, active, onClick }: { room: TourRoom; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200 ${
        active ? "ring-2 ring-primary ring-offset-2 ring-offset-black scale-105" : "opacity-70 hover:opacity-100"
      }`}
      style={{ width: 80, height: 52 }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${room.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className={`absolute inset-0 ${active ? "bg-primary/20" : "bg-black/20"}`} />
      <div className="absolute bottom-0 left-0 right-0 bg-black/60 py-1 px-1.5">
        <p className="text-[9px] text-white font-bold text-center leading-tight line-clamp-1">
          {room.icon} {room.label}
        </p>
      </div>
    </button>
  );
}

/* ─── Main modal ─────────────────────────────────────────── */
interface VirtualTourProps {
  propertyType: string;
  propertyTitle: string;
  heroImage: string;
  onClose: () => void;
}

export function VirtualTourModal({ propertyType, propertyTitle, heroImage, onClose }: VirtualTourProps) {
  const rooms = getTourRooms(propertyType, heroImage);
  const [activeIdx, setActiveIdx] = useState(0);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const activeRoom = rooms[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + rooms.length) % rooms.length);
  const next = () => setActiveIdx((i) => (i + 1) % rooms.length);

  // Scroll thumbnail into view
  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const thumb = container.children[activeIdx] as HTMLElement;
    if (thumb) thumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeIdx]);

  // Keyboard navigation
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Virtual Tour"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/80 backdrop-blur-sm border-b border-white/10 flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Play size={13} className="text-white fill-white ml-0.5" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">{propertyTitle}</p>
            <p className="text-white/50 text-[11px]">Virtual Tour · {rooms.length} rooms</p>
          </div>
        </div>

        {/* Room indicator pills */}
        <div className="hidden sm:flex items-center gap-1.5">
          {rooms.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`rounded-full transition-all duration-200 ${
                i === activeIdx ? "bg-primary w-5 h-2" : "bg-white/30 w-2 h-2 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/50 text-xs hidden sm:block">{activeIdx + 1} / {rooms.length}</span>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Close tour"
          >
            <X size={16} className="text-white" />
          </button>
        </div>
      </div>

      {/* Main image area */}
      <div className="relative flex-1 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoom.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <RoomView room={activeRoom} />
          </motion.div>
        </AnimatePresence>

        {/* Room name badge */}
        <div className="absolute top-4 left-4 z-30 pointer-events-none">
          <motion.div
            key={activeRoom.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-2xl px-4 py-2.5"
          >
            <span className="text-2xl">{activeRoom.icon}</span>
            <div>
              <p className="text-white font-bold text-base leading-tight">{activeRoom.label}</p>
              <p className="text-white/60 text-[11px]">{activeRoom.hotspots.length} feature{activeRoom.hotspots.length !== 1 ? "s" : ""} · tap <span className="text-white/80">●</span> to explore</p>
            </div>
          </motion.div>
        </div>

        {/* Fullscreen hint */}
        <div className="absolute top-4 right-4 z-30 pointer-events-none">
          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-lg px-2 py-1.5">
            <Maximize2 size={11} className="text-white/60" />
            <span className="text-white/60 text-[10px] font-semibold">Immersive View</span>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-2xl bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-105 shadow-xl"
          aria-label="Previous room"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-2xl bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-105 shadow-xl"
          aria-label="Next room"
        >
          <ChevronRight size={20} className="text-white" />
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="bg-black/90 backdrop-blur-sm border-t border-white/10 py-3 px-4 flex-shrink-0">
        <div
          ref={thumbsRef}
          className="flex gap-2.5 overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {rooms.map((room, i) => (
            <Thumbnail key={room.id} room={room} active={i === activeIdx} onClick={() => setActiveIdx(i)} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Tour trigger button ────────────────────────────────── */
export function VirtualTourButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-2 bg-black/60 hover:bg-black/75 backdrop-blur-md border border-white/30 rounded-full px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-colors"
    >
      <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
        <Play size={10} className="text-white fill-white ml-0.5" />
      </span>
      Virtual Tour
    </motion.button>
  );
}
