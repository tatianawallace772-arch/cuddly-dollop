import { useState } from "react";

export function Sidebar({ chats, activeId, onSelect, onNew, onDelete, onRename, open, onClose }) {
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState("");

  const filtered = chats.filter((c) => c.title.toLowerCase().includes(q.toLowerCase()));

  const commitRename = (id) => {
    onRename(id, draft.trim() || "Untitled");
    setEditing(null);
  };

  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="side-top">
          <button className="side-logo" onClick={onNew} title="New chat">
            <span className="logo-mark">✦</span>
            <span className="logo-word">cuddly</span>
          </button>
          <button className="icon-btn" onClick={onClose} title="Close sidebar" aria-label="Close sidebar">
            ✕
          </button>
        </div>

        <button className="newchat-btn" onClick={onNew}>
          <span className="plus">＋</span> New chat
        </button>

        <div className="side-search">
          <span className="search-ico">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chats" aria-label="Search chats" />
        </div>

        <div className="side-label">Chats</div>
        <div className="chat-list">
          {filtered.length === 0 && <div className="chat-empty">No conversations yet.</div>}
          {filtered.map((c) => (
            <div key={c.id} className={`chat-row ${c.id === activeId ? "active" : ""}`}>
              {editing === c.id ? (
                <input
                  autoFocus
                  className="rename-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={() => commitRename(c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitRename(c.id);
                    if (e.key === "Escape") setEditing(null);
                  }}
                />
              ) : (
                <button className="chat-title" onClick={() => onSelect(c.id)} title={c.title}>
                  <span className="chat-dot">💬</span>
                  <span className="chat-title-text">{c.title}</span>
                </button>
              )}
              <span className="row-actions">
                <button
                  className="mini-btn"
                  title="Rename"
                  onClick={() => {
                    setEditing(c.id);
                    setDraft(c.title);
                  }}
                >
                  ✎
                </button>
                <button className="mini-btn danger" title="Delete" onClick={() => onDelete(c.id)}>
                  🗑
                </button>
              </span>
            </div>
          ))}
        </div>

        <div className="side-foot">
          <div className="side-card">
            <div className="side-card-title">✨ Avatar Studio</div>
            <div className="side-card-sub">Restyle your bot: body, mood, fluffy fur, glass…</div>
          </div>
          <div className="side-ver">Cuddly v1.0 · open-bot-avatar demo</div>
        </div>
      </aside>
    </>
  );
}
