const KEY = "cuddly-chats-v1";

export function loadChats() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChats(chats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(chats));
  } catch {
    /* storage full / unavailable — ignore */
  }
}

export function makeChat(title = "New conversation") {
  return {
    id: `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    title,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  };
}

export function titleFromPrompt(text) {
  const clean = (text || "").trim().replace(/\s+/g, " ");
  if (!clean) return "New conversation";
  return clean.length > 42 ? clean.slice(0, 42).trimEnd() + "…" : clean;
}
