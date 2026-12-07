// Minimal, dependency-free markdown renderer for chat bubbles.
// Supports: headings, bold, italic, inline code, fenced code blocks,
// links, unordered/ordered lists, blockquotes, tables, paragraphs.

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inlineMd(s) {
  let out = escapeHtml(s);
  // images ![alt](url)
  out = out.replace(/!\[([^\]]*)\]\((https?:[^)\s]+)\)/g, '<img alt="$1" src="$2" loading="lazy" />');
  // links [text](url)
  out = out.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  // inline code (do before bold/italic so * inside code isn't parsed)
  out = out.replace(/`([^`\n]+)`/g, "<code>$1</code>");
  // bold + italic
  out = out.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/(^|[\s(])_([^_\n]+)_/g, "$1<em>$2</em>");
  return out;
}

export function renderMarkdown(src) {
  const lines = (src || "").replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  let i = 0;
  let inCode = false;
  let codeLang = "";
  let codeBuf = [];

  const flushCode = () => {
    const label = codeLang ? `<span class="md-code-lang">${escapeHtml(codeLang)}</span>` : "";
    html.push(
      `<div class="md-codeblock"><div class="md-codebar">${label}<button class="md-copy" data-code="${encodeURIComponent(codeBuf.join("\n"))}">Copy</button></div><pre><code>${escapeHtml(codeBuf.join("\n"))}</code></pre></div>`
    );
    codeBuf = [];
  };

  while (i < lines.length) {
    const line = lines[i];

    // fenced code block
    const fence = line.match(/^```\s*([\w+-]*)\s*$/);
    if (fence) {
      if (!inCode) {
        inCode = true;
        codeLang = fence[1] || "";
      } else {
        inCode = false;
        flushCode();
      }
      i++;
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      i++;
      continue;
    }

    if (/^\s*$/.test(line)) {
      i++;
      continue;
    }

    // headings
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      html.push(`<h${level} class="md-h">${inlineMd(h[2])}</h${level}>`);
      i++;
      continue;
    }

    // blockquote
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      html.push(`<blockquote class="md-quote">${inlineMd(buf.join(" "))}</blockquote>`);
      continue;
    }

    // table (header | --- | rows)
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        rows.push(cells(lines[i]));
        i++;
      }
      html.push(
        `<div class="md-tablewrap"><table class="md-table"><thead><tr>${head.map((c) => `<th>${inlineMd(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      );
      continue;
    }

    // lists
    const listMatch = line.match(/^(\s*)([-*]|\d+[.)])\s+(.*)$/);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[2]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*]|\d+[.)])\s+(.*)$/);
        if (!m) break;
        items.push(m[3]);
        i++;
      }
      const tag = ordered ? "ol" : "ul";
      html.push(`<${tag} class="md-list">${items.map((t) => `<li>${inlineMd(t)}</li>`).join("")}</${tag}>`);
      continue;
    }

    // paragraph (join wrapped lines)
    const buf = [line];
    i++;
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^(#{1,4}\s|```|>|\s*\|.*\|\s*$|\s*([-*]|\d+[.)])\s+)/.test(lines[i])
    ) {
      buf.push(lines[i]);
      i++;
    }
    html.push(`<p class="md-p">${inlineMd(buf.join(" "))}</p>`);
  }

  if (inCode) flushCode();
  return html.join("");
}

// Delegate copy-button clicks inside a chat container.
export function wireCodeCopy(container) {
  if (!container || container.dataset.copyWired) return;
  container.dataset.copyWired = "1";
  container.addEventListener("click", (e) => {
    const btn = e.target.closest?.(".md-copy");
    if (!btn) return;
    const text = decodeURIComponent(btn.dataset.code || "");
    navigator.clipboard?.writeText(text).then(
      () => {
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1400);
      },
      () => (btn.textContent = "Failed")
    );
  });
}
