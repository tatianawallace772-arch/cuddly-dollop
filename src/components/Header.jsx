export function Header({ onMenu, onNew, onStudio, studioOpen, theme, onTheme, model }) {
  return (
    <header className="topbar">
      <div className="top-left">
        <button className="icon-btn" onClick={onMenu} aria-label="Toggle sidebar">☰</button>
        <button className="brand" onClick={onNew} title="New chat">
          <span className="logo-mark sm">✦</span>
          <span className="brand-word">cuddly</span>
        </button>
        <span className="model-pill">{model}</span>
      </div>
      <div className="top-right">
        <button className={`icon-btn ${studioOpen ? "active" : ""}`} onClick={onStudio} title="Avatar Studio" aria-label="Avatar Studio">
          🎛
        </button>
        <button className="icon-btn" onClick={onTheme} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} aria-label="Toggle theme">
          {theme === "dark" ? "☀" : "🌙"}
        </button>
        <button className="upgrade-btn" onClick={() => alert("This demo is already premium. Obviously. 💅")}>Upgrade ✨</button>
      </div>
    </header>
  );
}
