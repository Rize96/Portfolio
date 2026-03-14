import { useState } from "react";
import {
  Project,
  SiteSettings,
  saveProjects,
  saveSettings,
  setAdminAuthed,
} from "../types";

interface Props {
  projects: Project[];
  settings: SiteSettings;
  onUpdate: (projects: Project[], settings: SiteSettings) => void;
  onLogout: () => void;
}

type Tab = "projects" | "settings";

// ── small UI atoms ────────────────────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return (
    <label
      style={{
        color: "#9ca3af",
        fontSize: 11,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        display: "block",
        marginBottom: 5,
        fontFamily: "'IBM Plex Mono', monospace",
      }}
    >
      {children}
    </label>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  mono,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  mono?: boolean;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background: "#111",
        border: "1px solid #2e2e2e",
        color: "#fff",
        padding: "8px 10px",
        fontSize: 13,
        outline: "none",
        width: "100%",
        fontFamily: mono ? "'IBM Plex Mono', monospace" : "'Inter', sans-serif",
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "#FF4D00")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "#2e2e2e")}
    />
  );
}

function Textarea({
  value,
  onChange,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      style={{
        background: "#111",
        border: "1px solid #2e2e2e",
        color: "#fff",
        padding: "8px 10px",
        fontSize: 13,
        outline: "none",
        width: "100%",
        fontFamily: "'Inter', sans-serif",
        resize: "vertical",
        lineHeight: 1.6,
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "#FF4D00")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "#2e2e2e")}
    />
  );
}

// ── Project editor ────────────────────────────────────────────────────────────
function ProjectEditor({
  project,
  onChange,
  onDelete,
  index,
}: {
  project: Project;
  onChange: (p: Project) => void;
  onDelete: () => void;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  const set = <K extends keyof Project>(key: K, val: Project[K]) =>
    onChange({ ...project, [key]: val });

  const setSlide = (i: number, val: string) => {
    const slides = [...project.slides];
    slides[i] = val;
    set("slides", slides);
  };

  const addSlide = () => set("slides", [...project.slides, ""]);
  const removeSlide = (i: number) =>
    set("slides", project.slides.filter((_, idx) => idx !== i));

  return (
    <div
      style={{
        border: "1px solid #2a2a2a",
        background: "#1a1a1a",
        marginBottom: 8,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer"
        style={{ borderBottom: open ? "1px solid #2a2a2a" : "none" }}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <span
            style={{
              color: "#FF4D00",
              fontSize: 11,
              fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            #{String(index + 1).padStart(2, "0")}
          </span>
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
            {project.title || "Без названия"}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm("Удалить проект?")) onDelete();
            }}
            style={{
              background: "none",
              border: "none",
              color: "#6b7280",
              cursor: "pointer",
              fontSize: 12,
              padding: "2px 6px",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#f87171")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#6b7280")
            }
          >
            ✕
          </button>
          <span style={{ color: "#6b7280", fontSize: 12 }}>
            {open ? "▲" : "▼"}
          </span>
        </div>
      </div>

      {/* Body */}
      {open && (
        <div className="p-4 flex flex-col gap-4">
          <div>
            <Label>Название проекта</Label>
            <Input
              value={project.title}
              onChange={(v) => set("title", v)}
              placeholder="Название"
            />
          </div>
          <div>
            <Label>Описание</Label>
            <Textarea
              value={project.description}
              onChange={(v) => set("description", v)}
              rows={4}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <Label>Заказчик</Label>
              <Input
                value={project.client}
                onChange={(v) => set("client", v)}
                placeholder="Компания"
              />
            </div>
            <div>
              <Label>Цель</Label>
              <Input
                value={project.goal}
                onChange={(v) => set("goal", v)}
                placeholder="Цель проекта"
              />
            </div>
            <div>
              <Label>Сроки</Label>
              <Input
                value={project.timeline}
                onChange={(v) => set("timeline", v)}
                placeholder="3 месяца / 2024"
              />
            </div>
          </div>

          {/* Slides */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Слайды (URL изображений)</Label>
              <button
                onClick={addSlide}
                style={{
                  background: "none",
                  border: "1px solid #FF4D00",
                  color: "#FF4D00",
                  fontSize: 11,
                  padding: "2px 8px",
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                + добавить
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {project.slides.map((slide, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <span
                    style={{
                      color: "#4b5563",
                      fontSize: 11,
                      fontFamily: "monospace",
                      minWidth: 20,
                    }}
                  >
                    {i + 1}.
                  </span>
                  <div style={{ flex: 1 }}>
                    <Input
                      value={slide}
                      onChange={(v) => setSlide(i, v)}
                      placeholder="https://..."
                      mono
                    />
                  </div>
                  {/* preview */}
                  {slide && (
                    <img
                      src={slide}
                      alt=""
                      style={{
                        width: 40,
                        height: 28,
                        objectFit: "cover",
                        border: "1px solid #333",
                        flexShrink: 0,
                      }}
                      onError={(e) =>
                        ((e.currentTarget as HTMLImageElement).style.display =
                          "none")
                      }
                    />
                  )}
                  <button
                    onClick={() => removeSlide(i)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#4b5563",
                      cursor: "pointer",
                      flexShrink: 0,
                      fontSize: 14,
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#f87171")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#4b5563")
                    }
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main AdminPanel ───────────────────────────────────────────────────────────
export function AdminPanel({ projects, settings, onUpdate, onLogout }: Props) {
  const [tab, setTab] = useState<Tab>("projects");
  const [localProjects, setLocalProjects] = useState<Project[]>(
    JSON.parse(JSON.stringify(projects))
  );
  const [localSettings, setLocalSettings] = useState<SiteSettings>(
    JSON.parse(JSON.stringify(settings))
  );
  const [saved, setSaved] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const markDirty = () => {
    setIsDirty(true);
    setSaved(false);
  };

  const updateProject = (idx: number, p: Project) => {
    const updated = localProjects.map((old, i) => (i === idx ? p : old));
    setLocalProjects(updated);
    markDirty();
  };

  const deleteProject = (idx: number) => {
    const updated = localProjects.filter((_, i) => i !== idx);
    setLocalProjects(updated);
    markDirty();
  };

  const addProject = () => {
    const next: Project = {
      id: Date.now(),
      title: "Новый проект",
      description: "",
      client: "",
      goal: "",
      timeline: "",
      slides: [""],
    };
    setLocalProjects([...localProjects, next]);
    markDirty();
  };

  const handleSave = () => {
    saveProjects(localProjects);
    saveSettings(localSettings);
    onUpdate(localProjects, localSettings);
    setSaved(true);
    setIsDirty(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    setAdminAuthed(false);
    onLogout();
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#141414", fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Top bar ── */}
      <header
        className="shrink-0 w-full flex items-center justify-between px-5"
        style={{
          background: "#1a1a1a",
          borderBottom: "1px solid #2a2a2a",
          height: 48,
        }}
      >
        <div className="flex items-center gap-3">
          <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
            <path
              d="M6 9.62768L15.5 15.1125M6 9.62768L15.5 4.14285L25 9.62768M6 9.62768V21.842L15.5 27.3268M15.5 15.1125L25 9.62768M15.5 15.1125V27.3268M25 9.62768L25 21.842L15.5 27.3268"
              stroke="#FF4D00"
              strokeWidth="2.71429"
            />
          </svg>
          <span style={{ color: "#FF4D00", fontSize: 13, fontWeight: 700 }}>
            CMS / Admin
          </span>
          <span style={{ color: "#333", fontSize: 13 }}>|</span>
          <span style={{ color: "#6b7280", fontSize: 13 }}>
            {localSettings.ownerName}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {isDirty && (
            <span
              style={{
                color: "#f59e0b",
                fontSize: 11,
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              ● несохранённые изменения
            </span>
          )}
          {saved && (
            <span
              style={{
                color: "#4ade80",
                fontSize: 11,
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              ✓ сохранено
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              background: isDirty ? "#FF4D00" : "#222",
              color: "#fff",
              border: "none",
              padding: "6px 16px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: "0.05em",
              transition: "background 0.2s",
            }}
          >
            СОХРАНИТЬ
          </button>
          <button
            onClick={() => window.open("/", "_blank")}
            style={{
              background: "none",
              border: "1px solid #333",
              color: "#9ca3af",
              padding: "5px 12px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ↗ сайт
          </button>
          <button
            onClick={handleLogout}
            style={{
              background: "none",
              border: "none",
              color: "#6b7280",
              fontSize: 12,
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#f87171")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "#6b7280")
            }
          >
            Выйти
          </button>
        </div>
      </header>

      {/* ── Layout ── */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside
          className="shrink-0 flex flex-col"
          style={{
            width: 200,
            background: "#161616",
            borderRight: "1px solid #222",
          }}
        >
          {[
            { id: "projects" as Tab, label: "Проекты", icon: "◈" },
            { id: "settings" as Tab, label: "Настройки", icon: "⚙" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className="flex items-center gap-2 px-4 py-3 text-left w-full"
              style={{
                background: tab === item.id ? "#1e1e1e" : "none",
                borderLeft:
                  tab === item.id
                    ? "2px solid #FF4D00"
                    : "2px solid transparent",
                color: tab === item.id ? "#fff" : "#6b7280",
                fontSize: 13,
                fontWeight: tab === item.id ? 600 : 400,
                cursor: "pointer",
                border: "none",
                borderLeft:
                  tab === item.id
                    ? "2px solid #FF4D00"
                    : "2px solid transparent",
              }}
            >
              <span style={{ fontSize: 14 }}>{item.icon}</span>
              {item.label}
            </button>
          ))}

          {/* Stats */}
          <div
            style={{
              marginTop: "auto",
              padding: "16px",
              borderTop: "1px solid #222",
            }}
          >
            <p
              style={{
                color: "#4b5563",
                fontSize: 11,
                fontFamily: "'IBM Plex Mono', monospace",
                marginBottom: 4,
              }}
            >
              Проектов: {localProjects.length}
            </p>
            <p
              style={{
                color: "#4b5563",
                fontSize: 11,
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              Слайдов:{" "}
              {localProjects.reduce((s, p) => s + p.slides.length, 0)}
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6">
          {tab === "projects" && (
            <div style={{ maxWidth: 800 }}>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2
                    style={{
                      color: "#fff",
                      fontSize: 18,
                      fontWeight: 700,
                      lineHeight: "normal",
                    }}
                  >
                    Управление проектами
                  </h2>
                  <p style={{ color: "#6b7280", fontSize: 13, marginTop: 3 }}>
                    Редактируйте, добавляйте и удаляйте проекты портфолио
                  </p>
                </div>
                <button
                  onClick={addProject}
                  style={{
                    background: "#FF4D00",
                    color: "#fff",
                    border: "none",
                    padding: "8px 16px",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  + Новый проект
                </button>
              </div>

              {localProjects.map((p, i) => (
                <ProjectEditor
                  key={p.id}
                  project={p}
                  index={i}
                  onChange={(updated) => updateProject(i, updated)}
                  onDelete={() => deleteProject(i)}
                />
              ))}

              {localProjects.length === 0 && (
                <div
                  style={{
                    border: "1px dashed #2a2a2a",
                    padding: 40,
                    textAlign: "center",
                    color: "#4b5563",
                  }}
                >
                  Нет проектов. Нажмите «+ Новый проект» чтобы добавить.
                </div>
              )}
            </div>
          )}

          {tab === "settings" && (
            <div style={{ maxWidth: 600 }}>
              <div className="mb-6">
                <h2
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: "normal",
                  }}
                >
                  Настройки сайта
                </h2>
                <p style={{ color: "#6b7280", fontSize: 13, marginTop: 3 }}>
                  Общие параметры вашего портфолио
                </p>
              </div>

              <div
                style={{
                  background: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  padding: 20,
                }}
                className="flex flex-col gap-5"
              >
                <div>
                  <Label>Название портфолио (логотип)</Label>
                  <Input
                    value={localSettings.ownerName}
                    onChange={(v) => {
                      setLocalSettings({ ...localSettings, ownerName: v });
                      markDirty();
                    }}
                    placeholder="Gonchar Yurii Portfolio"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Пункты навигации</Label>
                    <button
                      onClick={() => {
                        setLocalSettings({
                          ...localSettings,
                          navItems: [...localSettings.navItems, ""],
                        });
                        markDirty();
                      }}
                      style={{
                        background: "none",
                        border: "1px solid #FF4D00",
                        color: "#FF4D00",
                        fontSize: 11,
                        padding: "2px 8px",
                        cursor: "pointer",
                        fontFamily: "'IBM Plex Mono', monospace",
                      }}
                    >
                      + добавить
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {localSettings.navItems.map((item, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <span
                          style={{
                            color: "#4b5563",
                            fontSize: 11,
                            fontFamily: "monospace",
                            minWidth: 20,
                          }}
                        >
                          {i + 1}.
                        </span>
                        <div style={{ flex: 1 }}>
                          <Input
                            value={item}
                            onChange={(v) => {
                              const updated = localSettings.navItems.map(
                                (old, idx) => (idx === i ? v : old)
                              );
                              setLocalSettings({
                                ...localSettings,
                                navItems: updated,
                              });
                              markDirty();
                            }}
                            placeholder="Пункт меню"
                          />
                        </div>
                        <button
                          onClick={() => {
                            setLocalSettings({
                              ...localSettings,
                              navItems: localSettings.navItems.filter(
                                (_, idx) => idx !== i
                              ),
                            });
                            markDirty();
                          }}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#4b5563",
                            cursor: "pointer",
                            fontSize: 14,
                          }}
                          onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                              "#f87171")
                          }
                          onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                              "#4b5563")
                          }
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Credential hint */}
                <div
                  style={{
                    background: "#111",
                    border: "1px solid #222",
                    padding: 14,
                    marginTop: 8,
                  }}
                >
                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: 12,
                      fontFamily: "'IBM Plex Mono', monospace",
                      lineHeight: 1.8,
                    }}
                  >
                    // Чтобы сменить логин/пароль — откройте{" "}
                    <span style={{ color: "#FF4D00" }}>src/app/types.ts</span>{" "}
                    и измените <span style={{ color: "#FF4D00" }}>ADMIN_LOGIN</span> и{" "}
                    <span style={{ color: "#FF4D00" }}>ADMIN_PASSWORD</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
