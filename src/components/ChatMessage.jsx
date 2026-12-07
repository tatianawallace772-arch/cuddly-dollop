import { memo, useMemo } from "react";
import { renderMarkdown } from "../lib/markdown";
import { StaticAvatar } from "./BotAvatar";

export const ChatMessage = memo(function ChatMessage({ role, text, streaming, avatarDef, avatarColor, avatarEye, avatarMood }) {
  const html = useMemo(() => (role === "assistant" ? renderMarkdown(text) : null), [role, text]);

  if (role === "user") {
    return (
      <div className="msg msg-user">
        <div className="bubble bubble-user">{text}</div>
      </div>
    );
  }

  return (
    <div className="msg msg-bot">
      <div className="bot-face">
        <StaticAvatar definition={avatarDef} color={avatarColor} eyeColor={avatarEye} mood={avatarMood} size={34} />
      </div>
      <div className="bubble bubble-bot">
        <div className="md" dangerouslySetInnerHTML={{ __html: html }} />
        {streaming && <span className="caret" aria-hidden />}
      </div>
    </div>
  );
});
