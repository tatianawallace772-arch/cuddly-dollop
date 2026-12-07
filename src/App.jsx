import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getExample } from "open-bot-avatar";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Composer } from "./components/Composer";
import { ChatMessage } from "./components/ChatMessage";
import { AvatarStudio } from "./components/AvatarStudio";
import { BotAvatar } from "./components/BotAvatar";
import { SUGGESTIONS, streamReply } from "./lib/brain";
import { loadChats, makeChat, saveChats, titleFromPrompt } from "./lib/chats";
import { wireCodeCopy } from "./lib/markdown";

const AVATAR_KEY = "cuddly-avatar-v1";
const DEFAULT_AVATAR = {
  definitionId: "chat",
  color: "#f4f4f5",
  eyeColor: "#151515",
  state: "idle",
  mood: "neutral",
  material: "flat",
  depth: 6,
  followPointer: true,
  autoState: true,
};

function loadAvatar() {
  try {
    const raw = localStorage.getItem(AVATAR_KEY);
    if (!raw) return DEFAULT_AVATAR;
    return { ...DEFAULT_AVATAR, ...JSON.parse(raw), state: "idle" };
  } catch {
    return DEFAULT_AVATAR;
  }
}

export default function App() {
  const [chats, setChats] = useState(loadChats);
  const [activeId, setActiveId] = useState(() => loadChats()[0]?.id ?? null);
  const [streaming, setStreaming] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(() => window.innerWidth > 900);
  const [theme, setTheme] = useState("dark");
  const [avatar, setAvatar] = useState(loadAvatar);
  const [model, setModel] = useState("Cuddly 1.5");
  const [think, setThink] = useState(false);
  const [deepSearch, setDeepSearch] = useState(false);

  const scrollRef = useRef(null);
  const stopRef = useRef(false);

  const active = useMemo(() => chats.find((c) => c.id === activeId) ?? null, [chats, activeId]);
  const avatarDef = useMemo(() => getExample(avatar.definitionId) ?? getExample("chat"), [avatar.definitionId]);

  // persist
  useEffect(() => saveChats(chats), [chats]);
  useEffect(() => {
    localStorage.setItem(AVATAR_KEY, JSON.stringify(avatar));
  }, [avatar]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // keep scrolled to bottom while streaming
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [active?.messages?.length, streaming]);

  useEffect(() => {
    wireCodeCopy(scrollRef.current);
  }, []);

  const setAutoState = useCallback(
    (state, mood) => {
      setAvatar((a) => (a.autoState ? { ...a, state, ...(mood ? { mood } : {}) } : a));
    },
    []
  );

  const send = useCallback(
    async (text) => {
      if (streaming) return;
      stopRef.current = false;

      let chatId = activeId;
      if (!chatId || !chats.some((c) => c.id === chatId)) {
        const fresh = makeChat(titleFromPrompt(text));
        chatId = fresh.id;
        setChats((prev) => [fresh, ...prev]);
        setActiveId(fresh.id);
      } else {
        // refresh title if this is the first exchange
        setChats((prev) =>
          prev.map((c) =>
            c.id === chatId && c.messages.length === 0 ? { ...c, title: titleFromPrompt(text), updatedAt: Date.now() } : c
          )
        );
      }

      const userMsg = { role: "user", text };
      const botMsg = { role: "assistant", text: "" };
      setChats((prev) =>
        prev.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, userMsg, botMsg], updatedAt: Date.now() } : c))
      );

      setStreaming(true);
      setAutoState("thinking");
      await new Promise((r) => setTimeout(r, 700));
      if (stopRef.current) return setStreaming(false);
      setAutoState("working");

      let acc = "";
      let mood = "neutral";
      try {
        for await (const { token, mood: m } of streamReply(text, { think, deepSearch })) {
          if (stopRef.current) break;
          acc += token;
          mood = m;
          const snapshot = acc;
          setChats((prev) =>
            prev.map((c) =>
              c.id === chatId
                ? {
                    ...c,
                    messages: c.messages.map((msg, i, arr) => (i === arr.length - 1 ? { ...msg, text: snapshot } : msg)),
                    updatedAt: Date.now(),
                  }
                : c
            )
          );
          const el = scrollRef.current;
          if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 220) el.scrollTop = el.scrollHeight;
        }
      } finally {
        setStreaming(false);
        setAutoState("done", mood);
        setTimeout(() => setAutoState("idle"), 2200);
      }
    },
    [activeId, chats, streaming, think, deepSearch, setAutoState]
  );

  const newChat = useCallback(() => {
    const fresh = makeChat();
    setChats((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    if (window.innerWidth <= 900) setSideOpen(false);
  }, []);

  const empty = !active || active.messages.length === 0;

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        activeId={activeId}
        open={sideOpen}
        onClose={() => setSideOpen(false)}
        onSelect={(id) => {
          setActiveId(id);
          if (window.innerWidth <= 900) setSideOpen(false);
        }}
        onNew={newChat}
        onDelete={(id) => {
          setChats((prev) => {
            const next = prev.filter((c) => c.id !== id);
            if (id === activeId) setActiveId(next[0]?.id ?? null);
            return next;
          });
        }}
        onRename={(id, title) => setChats((prev) => prev.map((c) => (c.id === id ? { ...c, title } : c)))}
      />

      <div className="main">
        <Header
          model={model}
          theme={theme}
          studioOpen={studioOpen}
          onMenu={() => setSideOpen((v) => !v)}
          onNew={newChat}
          onStudio={() => setStudioOpen((v) => !v)}
          onTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />

        <div className="scroll" ref={scrollRef}>
          {empty ? (
            <div className="hero">
              <BotAvatar
                definition={avatarDef}
                size={190}
                color={avatar.color}
                eyeColor={avatar.eyeColor}
                state={streaming ? "working" : avatar.state}
                mood={avatar.mood}
                material={avatar.material}
                depth={avatar.depth}
                followPointer={avatar.followPointer}
                label="Cuddly assistant avatar"
              />
              <h1 className="hero-title">What do you want to know?</h1>
              <p className="hero-sub">
                I'm <strong>Cuddly</strong> — a Grok-style bot with a live <em>open-bot-avatar</em> body. Ask me
                anything, or restyle me in the Avatar Studio 🎛
              </p>
              <div className="sugg-grid">
                {SUGGESTIONS.map((s) => (
                  <button key={s.label} className="sugg" onClick={() => send(s.prompt)} disabled={streaming}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="thread">
              {active.messages.map((m, i) => (
                <ChatMessage
                  key={i}
                  role={m.role}
                  text={m.text}
                  streaming={streaming && m.role === "assistant" && i === active.messages.length - 1}
                  avatarDef={avatarDef}
                  avatarColor={avatar.color}
                  avatarEye={avatar.eyeColor}
                  avatarMood={avatar.mood}
                />
              ))}
              {/* mini live avatar reacting while streaming */}
              <div className="live-row">
                <BotAvatar
                  definition={avatarDef}
                  size={54}
                  color={avatar.color}
                  eyeColor={avatar.eyeColor}
                  state={avatar.state}
                  mood={avatar.mood}
                  material={avatar.material}
                  depth={avatar.depth}
                  followPointer={false}
                  label=""
                />
                <span className="live-label">
                  {streaming ? (avatar.state === "thinking" ? "thinking…" : "working…") : avatar.state === "done" ? "done! 🎉" : "idle"}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="composer-dock">
          {streaming && (
            <button className="stop-btn" onClick={() => (stopRef.current = true)}>
              ■ Stop generating
            </button>
          )}
          <Composer
            onSend={send}
            disabled={streaming}
            model={model}
            setModel={setModel}
            think={think}
            setThink={setThink}
            deepSearch={deepSearch}
            setDeepSearch={setDeepSearch}
          />
        </div>
      </div>

      <AvatarStudio open={studioOpen} onClose={() => setStudioOpen(false)} cfg={avatar} onChange={setAvatar} />
    </div>
  );
}
