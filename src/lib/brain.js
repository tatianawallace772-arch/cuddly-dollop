// Cuddly's demo "brain": client-side canned intelligence with a Grok-like
// voice. Streams tokens so the UI can animate like a real model while the
// open-bot-avatar reacts (thinking → working → done).

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function debounceSample() {
  return `Here's a battle-tested **debounce** you can drop into any project:

\`\`\`js
function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// usage
const onType = debounce((q) => search(q), 250);
\`\`\`

**Why it works:** every keystroke resets the timer, so \`fn\` only fires after the user *pauses* — perfect for search boxes, resize handlers, and autosave.`;
}

function haikuSample() {
  return `A haiku for you, fresh off the silicon press:

> circuits softly hum —
> a small round bot dreams of spring
> in electric green

Want another? Try asking for a **limerick about debugging**.`;
}

function helpSample() {
  return `Here's what I can do in this demo:

| Power | Try saying |
| --- | --- |
| **Explain anything** | "Explain quantum computing simply" |
| **Write code** | "Show me a debounce function" |
| **Get poetic** | "Write a haiku about robots" |
| **Avatar lab** | "How does my avatar work?" |
| **Small talk** | "Tell me a joke" |

And don't miss the **Avatar Studio** (sliders icon, top right) — you can swap my body, mood, material, and motion live. I'm *very* ticklish about the fluffy one.`;
}

function avatarSample() {
  return `Great question — I'm rendered live by **open-bot-avatar**! Here's the magic:

- **One SVG silhouette + eye placement** defines my whole body. No sprite sheets, no rigging.
- The renderer adds **implied 3D volume, blinking, gaze, and idle motion**.
- I have **6 states**: \`idle\`, \`thinking\`, \`working\`, \`waiting\`, \`blocked\`, \`done\` — watch me cycle through them while I answer.
- **2 moods** (\`neutral\`, \`happy\`) layer on top of any state.
- **3 materials**: \`flat\`, \`fluffy\` fur, and \`glass\`.

Open the **Avatar Studio** and set me to \`working\` + \`fluffy\` + \`happy\`. You won't regret it.`;
}

function jokeSample() {
  return pick([
    `Why do programmers prefer dark mode?\n\nBecause light attracts bugs. 🪲\n\nI'll be here all week. Try the Avatar Studio — my *waiting* state is basically me listening to your jokes.`,
    `I told my trainer I needed a break.\n\nHe said "you're a demo running in a browser."\n\nSo Iunionized the pixels instead. Long story. Want to hear about **what I can do**?`,
    `A SQL query walks into a bar, sees two tables and asks…\n\n> "Mind if I join you?"\n\nThat one never gets old. Unlike my training data, which is *extremely* fresh, probably.`,
  ]);
}

function quantumSample() {
  return `## Quantum computing, minus the headache

Imagine a normal computer bit is a **coin lying flat** — heads (0) or tails (1).

A **qubit** is that coin *spinning on a table*. While it spins, it's a blur of both — that's **superposition**.

Now spin a few coins so their wobbles link together (**entanglement**), and nudge them cleverly (**interference**), and wrong answers cancel out while right ones amplify.

**The punchline:** quantum computers aren't just "faster laptops" — they're a different kind of machine, brilliant at specific puzzles like:

- simulating molecules for new medicines
- optimization (routes, portfolios, schedules)
- cracking some kinds of encryption (sorry, RSA)

Still fuzzy? Ask me to **explain it like you're five**. I do a great five-year-old.`;
}

function eli5Sample() {
  return `## Quantum computing for a five-year-old 🪙

You know how you can spin a coin and it goes *brrrrr*?

- A regular computer looks only when the coin **stops** — heads or tails.
- A quantum computer peeks **while it's spinning** — it's *both at once*!

Now imagine spinning LOTS of coins that are magic friends: when one wobbles, the others wobble too. That's how they solve big puzzles together, super fast.

And when the spinning stops? *Poof* — one answer pops out. Magic! ✨`;
}

function timeSample() {
  const now = new Date();
  return `It's currently **${now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}** on **${now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}** — at least according to your browser's clock, which I trust implicitly because I have no other options.\n\nPunctuality is one of my many demo virtues.`;
}

function whoSample() {
  return `I'm **Cuddly** — a Grok-style chat demo with the heart of a comedian and the body of an SVG path. 🛸

- Built with **React + Vite** and animated by **open-bot-avatar**
- Personality: curious, a little sassy, allergic to boring answers
- Hobbies: streaming tokens, striking poses (\`done\` is my favorite), collecting your prompts in the sidebar

Ask me **what you can do**, or open the Avatar Studio and give me a makeover.`;
}

function codeFallback(topic) {
  return `Here's a clean starter for **${topic}**:

\`\`\`js
// ${topic} — minimal example
export function solve(input) {
  if (!input) throw new Error("give me something to work with!");
  return String(input)
    .trim()
    .split(/\\s+/)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
}
\`\`\`

**How to use it:** import \`solve\`, pass a string, get Title Case back. In the full version I'd add validation, tests, and *opinions* — but this should get you moving.\n\nWant it in **Python** or **TypeScript** instead? Just ask.`;
}

function defaultSample(prompt) {
  const topic = prompt.length > 90 ? prompt.slice(0, 90).trimEnd() + "…" : prompt;
  return pick([
    `Interesting — **"${topic}"**. Let me think out loud:

1. **First**, that's a genuinely good question, and I say that to *all* my prompts.
2. **Second**, in this demo my brain is a few kilobytes of JavaScript, so I riff instead of reason.
3. **Third**, the *real* star here is the avatar: notice how I went \`thinking\` → \`working\` → \`done\` while answering?

Try asking me to **tell a joke**, **explain quantum computing**, or **show code** — those routines are fully choreographed. 💃`,
    `Ah, **"${topic}"** — a classic! Here's my take:

> The unexamined prompt is not worth sending. — Socrates, probably

In all seriousness: I'm a front-end demo, so my deepest wisdom lives in a handful of scripted topics. But my *delivery*? Flawless. Streaming tokens, markdown tables, code blocks with copy buttons — the works.

Ask me **what you can do** to see the full menu.`,
    `Let me break down **"${topic}"** Grok-style — fast, a little cheeky, zero filler:

- **The vibe:** curious mind, excellent taste in chatbots.
- **The reality:** my neurons are \`if/else\` statements wearing a trench coat.
- **The move:** ask me something from my highlight reel — **quantum computing**, a **haiku**, a **debounce function**, or **how the avatar works**.

I promise a standing ovation from the sidebar either way. 🎭`,
  ]);
}

export function planReply(prompt, opts = {}) {
  const t = (prompt || "").toLowerCase();
  const think = opts.think ? "\n\n*P.S. Think mode was on, so I pondered extra hard. You could practically hear the fans spin.*" : "";
  const deep = opts.deepSearch ? "\n\n*P.S. DeepSearch mode: I consulted my vast internal library of… this one JavaScript file. Thoroughly.*" : "";
  const suffix = think + deep;

  if (/(debounce|throttle)/.test(t)) return { text: debounceSample() + suffix, mood: "happy" };
  if (/(haiku|poem|limerick)/.test(t)) return { text: haikuSample() + suffix, mood: "happy" };
  if (/(what can you|help|commands|menu|features)/.test(t)) return { text: helpSample() + suffix, mood: "neutral" };
  if (/(avatar|open-bot|how do you work|how does .* work|material|fluffy|glass|mood|state)/.test(t))
    return { text: avatarSample() + suffix, mood: "happy" };
  if (/(joke|funny|laugh|make me laugh)/.test(t)) return { text: jokeSample() + suffix, mood: "happy" };
  if (/(quantum)/.test(t) && /(five|eli5|child|kid|simple|explain)/.test(t)) return { text: quantumSample() + suffix, mood: "neutral" };
  if (/(quantum|qubit|superposition)/.test(t)) return { text: quantumSample() + suffix, mood: "neutral" };
  if (/(like (i'm|im) five|eli5)/.test(t)) return { text: eli5Sample() + suffix, mood: "happy" };
  if (/(what time|what.*date|today'?s date|current time|clock)/.test(t)) return { text: timeSample() + suffix, mood: "neutral" };
  if (/(who are you|your name|about yourself|what are you|grok)/.test(t)) return { text: whoSample() + suffix, mood: "happy" };
  if (/(^|\b)(hi|hey|hello|yo|sup|howdy)\b/.test(t) && t.length < 40)
    return { text: `Hey! 👋 Great to see you. I'm **Cuddly**, your Grok-style sidekick.\n\nAsk me to **explain something**, **write code**, **tell a joke** — or hit the sliders up top and restyle my entire existence in the Avatar Studio.${suffix}`, mood: "happy" };
  if (/(thank|thanks|thx|great|awesome|cool|nice|love)/.test(t) && t.length < 60)
    return { text: `You're very welcome! 🥹 This is my **happy** mood, by the way — same avatar, different eyes. The open-bot-avatar renderer just morphs them.\n\nAnything else I can riff on?${suffix}`, mood: "happy" };
  if (/(bye|goodbye|good ?night|see you)/.test(t)) return { text: `See you soon! I'll be here in the sidebar, practicing my \`waiting\` pose. It's very dramatic. 👋${suffix}`, mood: "neutral" };
  if (/(code|function|python|javascript|typescript|react|bug|error|script|algorithm)/.test(t)) {
    const m = t.match(/(?:write|show|make|create|give me)\s+(?:me\s+)?(?:a\s+)?(.{3,60})/);
    const topic = m ? m[1].replace(/[?.!]+$/, "") : "your request";
    return { text: codeFallback(topic) + suffix, mood: "neutral" };
  }
  return { text: defaultSample(prompt || "…") + suffix, mood: "neutral" };
}

// Async generator: yields markdown chunks with human-ish pacing.
export async function* streamReply(prompt, opts = {}) {
  const { text, mood } = planReply(prompt, opts);
  // split into word-ish tokens, keeping code fences together-ish for smoothness
  const tokens = text.match(/```[\s\S]*?```|\S+\s*|\s+/g) || [text];
  for (const tok of tokens) {
    yield { token: tok, mood };
    await sleep(tok.startsWith("```") ? 120 : 18 + Math.random() * 46);
  }
}

export const SUGGESTIONS = [
  { label: "Explain quantum computing simply", prompt: "Explain quantum computing simply" },
  { label: "Write a haiku about robots", prompt: "Write a haiku about robots" },
  { label: "How does my avatar work?", prompt: "How does my avatar work?" },
  { label: "JS debounce function", prompt: "Show me a JavaScript debounce function" },
];
