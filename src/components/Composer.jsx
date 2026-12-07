import { useEffect, useRef, useState } from "react";

const MODELS = ["Cuddly 1.5", "Cuddly Think", "Cuddly Mini"];

export function Composer({ onSend, disabled, model, setModel, think, setThink, deepSearch, setDeepSearch }) {
  const [value, setValue] = useState("");
  const ta = useRef(null);

  useEffect(() => {
    const el = ta.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }, [value]);

  const send = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  return (
    <div className="composer-wrap">
      <div className="composer">
        <textarea
          ref={ta}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="What do you want to know?"
          aria-label="Message Cuddly"
        />
        <div className="composer-bar">
          <div className="composer-left">
            <button className="pill-btn" title="Attach files (demo)" onClick={() => alert("Attachments are decorative in this demo 📎")}>
              ＋
            </button>
            <div className="model-select">
              <select value={model} onChange={(e) => setModel(e.target.value)} aria-label="Model">
                {MODELS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <span className="chev">▾</span>
            </div>
            <button className={`toggle-btn ${think ? "on" : ""}`} onClick={() => setThink(!think)} title="Think longer">
              🧠 Think
            </button>
            <button className={`toggle-btn ${deepSearch ? "on" : ""}`} onClick={() => setDeepSearch(!deepSearch)} title="Search deeper">
              🌐 DeepSearch
            </button>
          </div>
          <button className={`send-btn ${value.trim() && !disabled ? "ready" : ""}`} onClick={send} disabled={disabled || !value.trim()} aria-label="Send">
            ↑
          </button>
        </div>
      </div>
      <div className="composer-hint">Cuddly is a demo — it can make mistakes. Check important info.</div>
    </div>
  );
}
