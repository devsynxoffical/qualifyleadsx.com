/**
 * Turns a raw campaign write-up (originally a social caption) into clean page
 * content: no emojis, hashtags, handles or "comment below" lines, bullet runs
 * as lists. Nothing is added: every remaining word comes from the write-up.
 */
export type CaptionBlock = { type: "p"; lines: string[] } | { type: "list"; items: string[] };

const PICTO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u20E3]/gu;
const BULLET_START = /^\s*(?:[\p{Extended_Pictographic}\u2190-\u21FF\u2700-\u27BF\u2022\u2726\u00B7]|\d\uFE0F?\u20E3|\d{1,2}[.)]\s)/u;

/** Lines that only make sense on the social post they came from. */
const DROP_CI =
  /(\bcomments?\b|\bdrop\b.*["\u201C\u201D'\u2018\u2019]|\bdrop me\b|link in bio|\brepost\b|stay tuned|message me|let[\u2019']s (talk|chat|fix)|^want in\??$|you know where to find me|^that[\u2019']s all|^\W*gaurav( kapoor)?\W*$|^your guy$|book a qualification call|^if this hits|^if it[\u2019']s a fit|dropping on youtube|work for free|by tomorrow|by the end of this week|^not only this|keep scrolling|on my profile|friend list|watch closely|i[\u2019']ll (send|share|show|personally|walk)|i will share|want (me|us) to|want the (exact|same|full)|want to (see|know)|want (results|leads|a custom)|^curious\b|^p\.s\b|^ready to see|drop them in)/i;
const DROP_CS = /\b(DMs?|Dm)\b/;

function cleanLine(raw: string): string {
  let s = raw.replace(/[\u2122\u00AE]\uFE0F?/g, "").replace(/(\d)\uFE0F?\u20E3/g, "$1.").normalize("NFKC");
  s = s.replace(/(^|\s)#[\p{L}\p{N}_]+/gu, " ");
  s = s.replace(/(^|\s)@[\w.]+/g, " ");
  s = s.replace(PICTO, " ");
  s = s.replace(/^\s*(?:[\u2190-\u21FF\u2700-\u27BF\u2022\u2726\u00B7>*-]+\s*)+/u, "");
  s = s.replace(/\*(?=\S)|(?<=\S)\*/g, "");
  s = s.replace(/(\d[%KkMm+]?)\s*[\u2013\u2014]\s*(\$?\d)/g, "$1 to $2");
  s = s.replace(/\s*[\u2013\u2014]\s*/g, ", ");
  s = s.replace(/\s*[\u2190-\u21FF]\s*/g, ", ");
  s = s.replace(/\s*>>\s*/g, ": ");
  s = s.replace(/\s+/g, " ").replace(/\s+([,.!?:;])/g, "$1").replace(/^[,;:\s]+/, "").trim();
  s = s.replace(/[,;]\s*$/, "").replace(/,\s*,/g, ",");
  return s;
}

export function parseCaption(description: string): CaptionBlock[] {
  const blocks: CaptionBlock[] = [];
  for (const chunk of description.split(/\n\s*\n/)) {
    type L = { text: string; bullet: boolean };
    const lines: L[] = [];
    for (const raw of chunk.split("\n")) {
      if (!raw.trim()) continue;
      const hadTag = raw.includes("#");
      const starEmphasis = /^\s*\*.*\*\s*$/.test(raw);
      const text = cleanLine(raw);
      if (!text || !/[\p{L}\p{N}]/u.test(text)) continue;
      if (hadTag && text.length < 70 && !/[.!?:$\d]/.test(text)) continue;
      if (DROP_CI.test(text) || DROP_CS.test(text)) continue;
      const bullet = !starEmphasis && (BULLET_START.test(raw) || /^\s*[*\-]\s/.test(raw)) && text.length <= 150;
      lines.push({ text: text.replace(/^\d{1,2}[.)]\s+/, (m) => (bullet ? "" : m)), bullet });
    }
    let i = 0;
    while (i < lines.length) {
      let j = i;
      while (j < lines.length && lines[j].bullet) j++;
      if (j - i >= 2) {
        blocks.push({ type: "list", items: lines.slice(i, j).map((l) => l.text) });
        i = j;
        continue;
      }
      let k = Math.max(j, i + 1);
      while (k < lines.length && !(lines[k].bullet && lines[k + 1]?.bullet)) k++;
      blocks.push({ type: "p", lines: lines.slice(i, k).map((l) => l.text) });
      i = k;
    }
  }
  return blocks;
}

/** Plain one-line version, for card snippets and schema descriptions. */
export function captionPlainText(description: string, max = 300): string {
  const text = parseCaption(description)
    .flatMap((b) => (b.type === "p" ? b.lines : b.items))
    .join(" ");
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "...";
}
