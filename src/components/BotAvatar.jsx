import { useEffect, useMemo, useRef } from "react";
import { mountAvatar } from "open-bot-avatar/dom";
import { fluffy } from "open-bot-avatar/materials/fluffy";
import { glass } from "open-bot-avatar/materials/glass";
import { renderAvatarSvg } from "open-bot-avatar";

export const MATERIALS = { flat: "flat", fluffy, glass };

export function materialValue(name) {
  return name === "fluffy" ? fluffy : name === "glass" ? glass : "flat";
}

// Live, animated avatar (canvas renderer). Mount once, update on prop change.
export function BotAvatar({
  definition,
  size = 96,
  color = "#f4f4f5",
  eyeColor = "#151515",
  state = "idle",
  mood = "neutral",
  material = "flat",
  depth = 6,
  followPointer = false,
  reducedMotion,
  label,
  className = "",
  style = {},
}) {
  const host = useRef(null);
  const avatar = useRef(null);

  const options = useMemo(
    () => ({
      definition,
      color,
      eyeColor,
      state,
      mood,
      material: materialValue(material),
      depth,
      followPointer,
      ...(reducedMotion !== undefined ? { reducedMotion } : {}),
      ...(label !== undefined ? { label } : {}),
    }),
    [definition, color, eyeColor, state, mood, material, depth, followPointer, reducedMotion, label]
  );

  useEffect(() => {
    if (!host.current || !definition) return;
    avatar.current = mountAvatar(host.current, options);
    return () => {
      avatar.current?.destroy();
      avatar.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [definition]);

  useEffect(() => {
    avatar.current?.update(options);
  }, [options]);

  return (
    <div
      ref={host}
      className={`bot-avatar ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden={label === "" ? true : undefined}
    />
  );
}

// Cheap static avatar for chat bubbles / lists (one SVG, no animation loop).
export function StaticAvatar({ definition, size = 32, color = "#f4f4f5", eyeColor = "#151515", mood = "neutral" }) {
  const svg = useMemo(() => {
    try {
      return renderAvatarSvg(definition, { color, eyeColor, mood, size, time: 1.2 });
    } catch {
      return "";
    }
  }, [definition, color, eyeColor, mood, size]);
  return (
    <span
      className="static-avatar"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
