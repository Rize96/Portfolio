import { useState, useRef, useCallback, useEffect } from "react";
import svgPaths from "../imports/svg-rlevnv3iqf";
import {
  Project,
  SiteSettings,
  loadProjects,
  loadSettings,
  isAdminAuthed,
} from "./types";
import { AdminLogin } from "./components/AdminLogin";
import { AdminPanel } from "./components/AdminPanel";

// ─── Detect /admin route ──────────────────────────────────────────────────────
function isAdminRoute() {
  return window.location.pathname.startsWith("/admin");
}

// ─── Progressive Image (canvas pixelation → sharp over 3s) ───────────────────
const RENDER_DURATION = 3000;

function ProgressiveImage({ src, alt }: { src: string; alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setProgress(0);
    setDone(false);
    cancelAnimationFrame(animRef.current);

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const W = Math.max(Math.round(rect.width), 2);
    const H = Math.max(Math.round(rect.height), 2);
    canvas.width = W;
    canvas.height = H;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    let cancelled = false;

    img.onload = () => {
      if (cancelled) return;
      startRef.current = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const elapsed = now - startRef.current;
        const t = Math.min(elapsed / RENDER_DURATION, 1);
        setProgress(t);

        const cW = canvas.width;
        const cH = canvas.height;

        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const maxBlock = 64;
        const blockSize = Math.max(1, Math.round(maxBlock * (1 - eased)));

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, cW, cH);

        if (blockSize <= 1) {
          ctx.drawImage(img, 0, 0, cW, cH);
          setDone(true);
          return;
        }

        const tmp = document.createElement("canvas");
        const sw = Math.max(1, Math.ceil(cW / blockSize));
        const sh = Math.max(1, Math.ceil(cH / blockSize));
        tmp.width = sw;
        tmp.height = sh;
        const tc = tmp.getContext("2d")!;
        tc.imageSmoothingEnabled = false;
        tc.drawImage(img, 0, 0, sw, sh);
        ctx.drawImage(tmp, 0, 0, cW, cH);

        const gridAlpha = Math.max(0, (blockSize - 2) / maxBlock) * 0.25;
        if (gridAlpha > 0.01 && blockSize > 3) {
          ctx.strokeStyle = `rgba(0,0,0,${gridAlpha})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          for (let x = 0; x <= cW; x += blockSize) {
            ctx.moveTo(x, 0); ctx.lineTo(x, cH);
          }
          for (let y = 0; y <= cH; y += blockSize) {
            ctx.moveTo(0, y); ctx.lineTo(cW, y);
          }
          ctx.stroke();
        }

        const scanProgress = (t * 1.3) % 1;
        const scanY = scanProgress * (cH + 120) - 120;
        const scanGrad = ctx.createLinearGradient(0, scanY, 0, scanY + 120);
        scanGrad.addColorStop(0, "rgba(255,255,255,0)");
        scanGrad.addColorStop(0.5, "rgba(180,210,255,0.09)");
        scanGrad.addColorStop(0.85, "rgba(255,255,255,0.18)");
        scanGrad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanY, cW, 120);

        animRef.current = requestAnimationFrame(tick);
      };

      animRef.current = requestAnimationFrame(tick);
    };

    img.src = src;
    return () => {
      cancelled = true;
      cancelAnimationFrame(animRef.current);
    };
  }, [src]);

  const pct = Math.round(progress * 100);

  return (
    <div ref={containerRef} className="absolute inset-0" style={{ overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />

      {!done && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "rgba(0,0,0,0.4)" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: "#FF4D00", boxShadow: "0 0 6px rgba(255,77,0,0.8)", transition: "width 80ms linear" }} />
        </div>
      )}

      {!done && (
        <div style={{ position: "absolute", bottom: 36, left: 16, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#FF4D00", letterSpacing: "0.1em", textShadow: "0 0 10px rgba(255,77,0,0.7)", userSelect: "none", pointerEvents: "none" }}>
          {"RENDERING"} {String(pct).padStart(3, "\u00A0")}%
          <span style={{ display: "inline-block", width: "1ch", animation: "blink 0.8s step-end infinite" }}>_</span>
        </div>
      )}

      {done && (
        <div style={{ position: "absolute", bottom: 36, left: 16, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#4ade80", letterSpacing: "0.1em", textShadow: "0 0 8px rgba(74,222,128,0.6)", userSelect: "none", pointerEvents: "none", animation: "fadeOut 2s ease 1s forwards" }}>
          RENDER COMPLETE ✓
        </div>
      )}

      <style>{`@keyframes blink { 50% { opacity: 0; } } @keyframes fadeOut { to { opacity: 0; } }`}</style>
    </div>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function LogoIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d={svgPaths.p15f07540} stroke="#FF4D00" strokeWidth="2.71429" />
    </svg>
  );
}

function ProjectIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d={svgPaths.p29e8f000} stroke="#999999" strokeWidth="0.8" />
      <path d={svgPaths.p1bdfc580} stroke="#999999" strokeWidth="0.8" />
      <path d={svgPaths.p25867780} stroke="#999999" strokeWidth="0.8" />
    </svg>
  );
}

function DragIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M5 8H19M5 12H12H19M5 16H19" stroke="#9CA3AF" strokeWidth="1.16667" />
    </svg>
  );
}

function PrevIcon() {
  return (
    <svg width="17" height="20" viewBox="0 0 17.5741 20.2778" fill="none">
      <path d="M4.05557 2.70369V17.5741" stroke="#9CA3AF" strokeWidth="0.675926" />
      <path d={svgPaths.p23369300} stroke="#9CA3AF" strokeWidth="0.675926" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg width="17" height="20" viewBox="0 0 17.5741 20.2778" fill="none" style={{ transform: "rotate(180deg)" }}>
      <path d="M4.05557 2.70369V17.5741" stroke="#9CA3AF" strokeWidth="0.675926" />
      <path d={svgPaths.p23369300} stroke="#9CA3AF" strokeWidth="0.675926" />
    </svg>
  );
}

function FirstIcon() {
  return (
    <svg width="13" height="20" viewBox="0 0 12.8427 20.2778" fill="none">
      <path d={svgPaths.p3d0a3500} fill="#D1D5DB" />
    </svg>
  );
}

function LastIcon() {
  return (
    <svg width="13" height="20" viewBox="0 0 12.8427 20.2778" fill="none" style={{ transform: "rotate(180deg)" }}>
      <path d={svgPaths.p3d0a3500} fill="#D1D5DB" />
    </svg>
  );
}

// ─── Portfolio Site ───────────────────────────────────────────────────────────
function PortfolioSite({
  projects,
  settings,
}: {
  projects: Project[];
  settings: SiteSettings;
}) {
  const [activeProject, setActiveProject] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const project = projects[activeProject] ?? projects[0];
  const totalSlides = project?.slides?.length ?? 1;

  const handleSelectProject = (idx: number) => {
    setActiveProject(idx);
    setCurrentSlide(0);
  };

  const goToSlide = useCallback(
    (idx: number) => {
      setCurrentSlide(Math.max(0, Math.min(totalSlides - 1, idx)));
    },
    [totalSlides]
  );

  const getSlideFromEvent = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return currentSlide;
      const rect = trackRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      return Math.round(ratio * (totalSlides - 1));
    },
    [currentSlide, totalSlides]
  );

  const handleThumbMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
  }, []);

  const handleThumbTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    isDragging.current = true;
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => { if (isDragging.current) goToSlide(getSlideFromEvent(e.clientX)); };
    const onUp = () => { isDragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [getSlideFromEvent, goToSlide]);

  useEffect(() => {
    const onMove = (e: TouchEvent) => { if (isDragging.current) { e.preventDefault(); goToSlide(getSlideFromEvent(e.touches[0].clientX)); } };
    const onEnd = () => { isDragging.current = false; };
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    return () => { window.removeEventListener("touchmove", onMove); window.removeEventListener("touchend", onEnd); };
  }, [getSlideFromEvent, goToSlide]);

  const thumbPercent = totalSlides > 1 ? (currentSlide / (totalSlides - 1)) * 100 : 0;
  const slideLabel = `${String(currentSlide + 1).padStart(2, "0")}/${String(totalSlides).padStart(2, "0")} slide`;

  if (!project) return null;

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: "#282828", fontFamily: "'Inter', sans-serif" }}>
      {/* NAVBAR */}
      <header
        className="shrink-0 w-full flex items-center justify-between px-4 md:px-5"
        style={{ background: "#282828", borderBottom: "0.5px solid #000", height: 40, minHeight: 40 }}
      >
        <div className="flex items-center gap-8 md:gap-16">
          <div className="flex items-center gap-2 shrink-0">
            <LogoIcon />
            <span style={{ color: "#FF4D00", fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>
              {settings.ownerName}
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-4 lg:gap-[18px]">
            {settings.navItems.map((item, i) => (
              <button
                key={i}
                style={{ color: "#b9babd", fontSize: 12, fontWeight: 500, background: "none", border: "none", cursor: "pointer", padding: 0, lineHeight: "normal" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#b9babd")}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {/* Admin shortcut */}
          <button
            onClick={() => window.location.href = "/admin"}
            style={{ background: "none", border: "none", color: "#4b5563", fontSize: 11, cursor: "pointer", fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.05em" }}
            title="Войти в CMS"
          >
            CMS
          </button>
          <div className="flex items-center gap-[5px] px-3 py-1" style={{ background: "#1a1a1a" }}>
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#1F733E", flexShrink: 0 }} />
            <span style={{ color: "#b9babd", fontSize: 12, letterSpacing: "-0.72px", whiteSpace: "nowrap" }}>LIVE PREVIEW</span>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* LEFT: Viewport */}
        <div className="flex-1 flex flex-col min-h-0" style={{ borderRight: "0.5px solid #000" }}>
          {/* Tabs */}
          <div className="shrink-0 w-full flex items-center overflow-x-auto" style={{ background: "#222", borderBottom: "0.5px solid #000", height: 36 }}>
            {projects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => handleSelectProject(idx)}
                className="flex items-center gap-2 h-full px-4 shrink-0"
                style={{
                  background: activeProject === idx ? "#323232" : "#282828",
                  borderRight: "0.5px solid #000",
                  borderLeft: idx === 0 ? "0.5px solid #000" : undefined,
                  borderBottom: activeProject === idx ? "none" : "0.5px solid #000",
                  cursor: "pointer",
                  outline: "none",
                  border: "none",
                  borderRight: "0.5px solid #000",
                  borderLeft: idx === 0 ? "0.5px solid #000" : "none",
                  borderBottom: activeProject === idx ? "none" : "0.5px solid #000",
                  background: activeProject === idx ? "#323232" : "#282828",
                }}
              >
                <ProjectIcon />
                <span style={{ color: "#fff", fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", lineHeight: "normal" }}>
                  {p.title}
                </span>
              </button>
            ))}
          </div>

          {/* Viewport */}
          <div className="flex-1 min-h-0 relative overflow-hidden" style={{ background: "#1a1a1a", minHeight: 300 }}>
            <ProgressiveImage
              key={`${activeProject}-${currentSlide}`}
              src={project.slides[currentSlide] ?? ""}
              alt={`${project.title} slide ${currentSlide + 1}`}
            />
            <div className="absolute bottom-3 right-4" style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontFamily: "monospace", zIndex: 10 }}>
              {slideLabel}
            </div>
          </div>

          {/* Slider */}
          <div className="shrink-0 w-full" style={{ background: "#222", borderTop: "0.5px solid #000", height: 48 }}>
            <div className="flex items-center h-full px-5 gap-4">
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => goToSlide(0)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><PrevIcon /></button>
                <button onClick={() => goToSlide(currentSlide - 1)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><FirstIcon /></button>
                <button onClick={() => goToSlide(currentSlide + 1)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><LastIcon /></button>
                <button onClick={() => goToSlide(totalSlides - 1)} style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}><NextIcon /></button>
              </div>

              <div className="relative flex-1 flex items-center" style={{ height: 16 }}>
                <div
                  ref={trackRef}
                  onClick={(e) => goToSlide(getSlideFromEvent(e.clientX))}
                  className="relative w-full"
                  style={{ height: 2, background: "#d9d9d9", cursor: "pointer", borderRadius: 1 }}
                >
                  <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${thumbPercent}%`, background: "#FF4D00", borderRadius: 1, transition: "width 0.2s ease" }} />
                  <div
                    onMouseDown={handleThumbMouseDown}
                    onTouchStart={handleThumbTouchStart}
                    style={{ position: "absolute", left: `${thumbPercent}%`, top: "50%", transform: "translate(-50%, -50%)", width: 8, height: 16, background: "#d9d9d9", borderRadius: 2, cursor: "grab", transition: "left 0.2s ease", boxShadow: "0 1px 4px rgba(0,0,0,0.4)", zIndex: 2 }}
                  />
                </div>
              </div>

              <div className="shrink-0 px-3 py-1 flex items-center" style={{ background: "#1a1a1a" }}>
                <span style={{ color: "#fff", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", whiteSpace: "nowrap" }}>{slideLabel}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Info */}
        <div className="shrink-0 flex flex-col w-full lg:w-[576px]" style={{ maxWidth: 576, minWidth: 0, borderLeft: "0.5px solid #000" }}>
          {/* Object Manager */}
          <div className="shrink-0 flex items-center justify-between px-4" style={{ background: "#323232", borderBottom: "0.5px solid #000", height: 36 }}>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>Object Manager</span>
            <DragIcon />
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto" style={{ background: "#252525", borderBottom: "0.5px solid #000", borderRight: "0.5px solid #000" }}>
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-start gap-2 p-2 rounded-md" style={{ background: "#1a1a1a" }}>
                <div className="shrink-0 mt-0.5">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect width="24" height="24" rx="6" fill="#482415" />
                    <path d="M5 8H19M5 12H12H19M5 16H19" stroke="#FF4D00" strokeWidth="1.16667" />
                  </svg>
                </div>
                <p key={`title-${activeProject}`} style={{ color: "#fff", fontSize: 16, fontWeight: 700, lineHeight: "normal" }}>
                  {project.title}
                </p>
              </div>
              <div className="p-2 rounded-md w-full" style={{ background: "#2a2a2a" }}>
                <p key={`desc-${activeProject}`} style={{ color: "#fff", fontSize: 14, lineHeight: 1.6 }}>
                  {project.description}
                </p>
              </div>
            </div>
          </div>

          {/* Attributes */}
          <div className="shrink-0 flex items-center justify-between px-4" style={{ background: "#323232", borderTop: "0.5px solid #000", borderBottom: "0.5px solid #000", borderRight: "0.5px solid #000", height: 36 }}>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>Attributes</span>
            <DragIcon />
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto" style={{ background: "#2a2a2a", borderRight: "0.5px solid #000", borderBottom: "0.5px solid #000" }}>
            <div className="p-5 flex flex-col gap-6">
              {[
                { label: "Заказчик", value: project.client },
                { label: "Цель", value: project.goal },
                { label: "Сроки", value: project.timeline },
              ].map((attr) => (
                <div key={attr.label} className="flex flex-col gap-2">
                  <p style={{ color: "#6b7280", fontSize: 14, fontWeight: 400, lineHeight: "normal" }}>{attr.label}</p>
                  <div className="w-full px-2 py-2 rounded-md" style={{ background: "#1a1a1a" }}>
                    <p key={`${attr.label}-${activeProject}`} style={{ color: "#fff", fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", lineHeight: "normal" }}>
                      {attr.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [projects, setProjects] = useState<Project[]>(loadProjects);
  const [settings, setSettings] = useState<SiteSettings>(loadSettings);

  // Admin route
  const [showAdmin, setShowAdmin] = useState(isAdminRoute);
  const [authed, setAuthed] = useState(isAdminAuthed);

  // Listen for popstate (browser back/forward)
  useEffect(() => {
    const onPop = () => setShowAdmin(isAdminRoute());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Intercept "CMS" link clicks without full reload
  useEffect(() => {
    if (showAdmin && !isAdminRoute()) {
      window.history.pushState({}, "", "/admin");
    } else if (!showAdmin && isAdminRoute()) {
      window.history.pushState({}, "", "/");
    }
  }, [showAdmin]);

  const handleUpdate = (p: Project[], s: SiteSettings) => {
    setProjects(p);
    setSettings(s);
  };

  const handleLogout = () => {
    setAuthed(false);
    setShowAdmin(false);
    window.history.pushState({}, "", "/");
  };

  if (showAdmin) {
    if (!authed) {
      return (
        <AdminLogin
          onSuccess={() => setAuthed(true)}
        />
      );
    }
    return (
      <AdminPanel
        projects={projects}
        settings={settings}
        onUpdate={handleUpdate}
        onLogout={handleLogout}
      />
    );
  }

  return <PortfolioSite projects={projects} settings={settings} />;
}
