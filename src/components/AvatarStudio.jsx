import { examples } from "open-bot-avatar";
import { BotAvatar, StaticAvatar } from "./BotAvatar";

const STATES = ["idle", "thinking", "working", "waiting", "blocked", "done"];
const MOODS = ["neutral", "happy"];
const MATERIAL_OPTS = [
  { id: "flat", label: "Flat", hint: "solid color" },
  { id: "fluffy", label: "Fluffy", hint: "fur coat" },
  { id: "glass", label: "Glass", hint: "tinted glass" },
];
const COLOR_PRESETS = ["#f4f4f5", "#ff6a1a", "#1fbf68", "#3b82f6", "#a855f7", "#ec4899", "#eab308", "#111111"];
const EYE_PRESETS = ["#151515", "#ffffff", "#1d4ed8", "#b91c1c"];

export function AvatarStudio({ open, onClose, cfg, onChange }) {
  const set = (patch) => onChange({ ...cfg, ...patch });

  const snippet = `import { getExample } from "open-bot-avatar";
import { mountAvatar } from "open-bot-avatar/dom";${cfg.material !== "flat" ? `\nimport { ${cfg.material} } from "open-bot-avatar/materials/${cfg.material}";` : ""}

mountAvatar(document.querySelector("#bot"), {
  definition: getExample("${cfg.definitionId}"),
  color: "${cfg.color}",
  eyeColor: "${cfg.eyeColor}",
  state: "${cfg.autoState ? "idle" : cfg.state}",
  mood: "${cfg.mood}",
  material: ${cfg.material === "flat" ? '"flat"' : cfg.material},
  depth: ${cfg.depth},
  followPointer: ${cfg.followPointer},
});`;

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      alert("Snippet copied to clipboard ✅");
    } catch {
      alert("Copy failed — select the code manually.");
    }
  };

  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`studio ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="studio-head">
          <div>
            <div className="studio-title">Avatar Studio</div>
            <div className="studio-sub">Powered by open-bot-avatar</div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close studio">✕</button>
        </div>

        <div className="studio-preview">
          <BotAvatar
            definition={examples.find((e) => e.id === cfg.definitionId)}
            size={168}
            color={cfg.color}
            eyeColor={cfg.eyeColor}
            state={cfg.state}
            mood={cfg.mood}
            material={cfg.material}
            depth={cfg.depth}
            followPointer={cfg.followPointer}
          />
          <div className="studio-state-line">
            <span className="state-chip">{cfg.state}</span>
            <span className="mood-chip">{cfg.mood}</span>
            {cfg.autoState && <span className="auto-chip">auto</span>}
          </div>
        </div>

        <div className="studio-body">
          <div className="field">
            <div className="field-label">Character</div>
            <div className="char-grid">
              {examples.map((ex) => (
                <button
                  key={ex.id}
                  className={`char-btn ${ex.id === cfg.definitionId ? "active" : ""}`}
                  onClick={() => set({ definitionId: ex.id })}
                  title={ex.name}
                >
                  <StaticAvatar definition={ex} size={44} color={cfg.color} eyeColor={cfg.eyeColor} />
                  <span>{ex.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label">Body color</div>
            <div className="swatches">
              {COLOR_PRESETS.map((c) => (
                <button
                  key={c}
                  className={`swatch ${c.toLowerCase() === cfg.color.toLowerCase() ? "active" : ""}`}
                  style={{ background: c }}
                  onClick={() => set({ color: c })}
                  aria-label={c}
                />
              ))}
              <label className="swatch custom" title="Custom color">
                <input type="color" value={cfg.color} onChange={(e) => set({ color: e.target.value })} />
                <span>🎨</span>
              </label>
            </div>
          </div>

          <div className="field">
            <div className="field-label">Eye color</div>
            <div className="swatches">
              {EYE_PRESETS.map((c) => (
                <button
                  key={c}
                  className={`swatch ${c.toLowerCase() === cfg.eyeColor.toLowerCase() ? "active" : ""}`}
                  style={{ background: c }}
                  onClick={() => set({ eyeColor: c })}
                  aria-label={c}
                />
              ))}
              <label className="swatch custom" title="Custom eye color">
                <input type="color" value={cfg.eyeColor} onChange={(e) => set({ eyeColor: e.target.value })} />
                <span>🎨</span>
              </label>
            </div>
          </div>

          <div className="field">
            <div className="field-label row">
              <span>State</span>
              <label className="switch">
                <input type="checkbox" checked={cfg.autoState} onChange={(e) => set({ autoState: e.target.checked })} />
                <span className="track"><span className="thumb" /></span>
                <span className="switch-label">Auto (follows chat)</span>
              </label>
            </div>
            <div className="chip-grid">
              {STATES.map((s) => (
                <button
                  key={s}
                  disabled={cfg.autoState}
                  className={`chip ${cfg.state === s ? "active" : ""}`}
                  onClick={() => set({ state: s })}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label">Mood</div>
            <div className="chip-grid">
              {MOODS.map((m) => (
                <button key={m} className={`chip ${cfg.mood === m ? "active" : ""}`} onClick={() => set({ mood: m })}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label">Material</div>
            <div className="mat-grid">
              {MATERIAL_OPTS.map((m) => (
                <button key={m.id} className={`mat-btn ${cfg.material === m.id ? "active" : ""}`} onClick={() => set({ material: m.id })}>
                  <span className="mat-name">{m.label}</span>
                  <span className="mat-hint">{m.hint}</span>
                </button>
              ))}
            </div>
            {cfg.material !== "flat" && (
              <div className="field-note">Fluffy &amp; glass paint with WebGL2 on the canvas renderer (they fall back to flat without it).</div>
            )}
          </div>

          <div className="field">
            <div className="field-label row">
              <span>Depth: {cfg.depth}</span>
            </div>
            <input className="slider" type="range" min={0} max={14} step={1} value={cfg.depth} onChange={(e) => set({ depth: Number(e.target.value) })} />
            <div className="field-note">Volume amount, 0 = flat.</div>
          </div>

          <div className="field">
            <label className="switch">
              <input type="checkbox" checked={cfg.followPointer} onChange={(e) => set({ followPointer: e.target.checked })} />
              <span className="track"><span className="thumb" /></span>
              <span className="switch-label">Follow pointer with gaze 👀</span>
            </label>
          </div>

          <div className="field">
            <div className="field-label">Embed snippet</div>
            <pre className="snippet">{snippet}</pre>
            <button className="copy-btn" onClick={copySnippet}>Copy snippet</button>
          </div>
        </div>
      </aside>
    </>
  );
}
