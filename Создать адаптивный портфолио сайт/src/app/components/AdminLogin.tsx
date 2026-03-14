import { useState } from "react";
import { ADMIN_LOGIN, ADMIN_PASSWORD, setAdminAuthed } from "../types";

interface Props {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: Props) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
        setAdminAuthed(true);
        onSuccess();
      } else {
        setError("Неверный логин или пароль");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center"
      style={{ background: "#141414", fontFamily: "'Inter', sans-serif" }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          background: "#1e1e1e",
          border: "1px solid #333",
          padding: "40px 36px",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <svg width="28" height="28" viewBox="0 0 30 30" fill="none">
            <path
              d="M6 9.62768L15.5 15.1125M6 9.62768L15.5 4.14285L25 9.62768M6 9.62768V21.842L15.5 27.3268M15.5 15.1125L25 9.62768M15.5 15.1125V27.3268M25 9.62768L25 21.842L15.5 27.3268"
              stroke="#FF4D00"
              strokeWidth="2.71429"
            />
          </svg>
          <span style={{ color: "#FF4D00", fontSize: 14, fontWeight: 700 }}>
            Admin Panel
          </span>
        </div>

        <h1
          style={{
            color: "#fff",
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 6,
            lineHeight: "normal",
          }}
        >
          Вход в CMS
        </h1>
        <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 28 }}>
          Управление контентом портфолио
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label style={{ color: "#9ca3af", fontSize: 12, letterSpacing: "0.05em" }}>
              ЛОГИН
            </label>
            <input
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
              placeholder="admin"
              style={{
                background: "#111",
                border: "1px solid #333",
                color: "#fff",
                padding: "10px 12px",
                fontSize: 14,
                outline: "none",
                width: "100%",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#FF4D00")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label style={{ color: "#9ca3af", fontSize: 12, letterSpacing: "0.05em" }}>
              ПАРОЛЬ
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••••••"
              style={{
                background: "#111",
                border: "1px solid #333",
                color: "#fff",
                padding: "10px 12px",
                fontSize: 14,
                outline: "none",
                width: "100%",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#FF4D00")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#333")}
            />
          </div>

          {error && (
            <div
              style={{
                background: "rgba(212,24,61,0.12)",
                border: "1px solid rgba(212,24,61,0.4)",
                color: "#f87171",
                fontSize: 13,
                padding: "8px 12px",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? "#333" : "#FF4D00",
              color: "#fff",
              border: "none",
              padding: "12px",
              fontSize: 14,
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "0.05em",
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              transition: "background 0.2s",
            }}
          >
            {loading ? (
              <>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                ВХОД...
              </>
            ) : (
              "ВОЙТИ →"
            )}
          </button>
        </form>

        <div
          style={{
            marginTop: 24,
            padding: "12px",
            background: "#111",
            border: "1px solid #2a2a2a",
          }}
        >
          <p style={{ color: "#4b5563", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>
            // default credentials
          </p>
          <p style={{ color: "#6b7280", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>
            login: <span style={{ color: "#FF4D00" }}>admin</span>
          </p>
          <p style={{ color: "#6b7280", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>
            password: <span style={{ color: "#FF4D00" }}>portfolio2024</span>
          </p>
        </div>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
