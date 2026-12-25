'use strict';

// Only these eight inline delimiters are normalized. This is a conservative
// source-to-source repair, not a Markdown formatter or a new renderer.
const DELIMITERS = ['*', '_', '**', '__', '***', '___', '~~', '$'];
const HORIZONTAL_SPACE = /^[ \t]+|[ \t]+$/g;
const isWhitespace = ch => !ch || /\s/u.test(ch);
const isPunctuation = ch => {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return (code >= 33 && code <= 47) || (code >= 58 && code <= 64) ||
    (code >= 91 && code <= 96) || (code >= 123 && code <= 126) || /\p{P}/u.test(ch);
};
const isEscaped = (text, index) => {
  let backslashes = 0;
  while (index > 0 && text[--index] === '\\') backslashes++;
  return backslashes % 2 === 1;
};

function flanking(marker, before, after) {
  const left = !isWhitespace(after) &&
    (!isPunctuation(after) || isWhitespace(before) || isPunctuation(before));
  const right = !isWhitespace(before) &&
    (!isPunctuation(before) || isWhitespace(after) || isPunctuation(after));
  return marker[0] === '_'
    ? { open: left && (!right || isPunctuation(before)), close: right && (!left || isPunctuation(after)) }
    : { open: left, close: right };
}

// Do not turn a real Markdown list marker into an emphasis opener. Also
// recognize fenced code nested inside a blockquote or list item.
function contentPrefix(line) {
  let n = 0;
  while (true) {
    const rest = line.slice(n);
    const quote = rest.match(/^ {0,3}>[ \t]?/);
    if (quote) {
      n += quote[0].length;
      continue;
    }
    const list = rest.match(/^ {0,3}(?:[-+*]|\d{1,9}[.)])([ \t]+)(?=\S)/);
    if (list) {
      // Five or more spaces can introduce indented code within a list.
      // Tabs are also ambiguous, so preserve that indentation.
      const padding = list[1];
      if (padding.includes('\t')) return n + list[0].length - padding.length;
      if (padding.length > 4) return n + list[0].length - padding.length + 1;
      n += list[0].length;
      continue;
    }
    return n;
  }
}

function tokenRuns(text, mask, matcher) {
  const runs = [];
  for (const match of text.matchAll(matcher)) {
    const start = match.index;
    const end = start + match[0].length;
    if (isEscaped(text, start)) continue;
    let blocked = false;
    for (let i = start; i < end; i++) {
      if (mask[i]) {
        blocked = true;
        break;
      }
    }
    if (!blocked) runs.push({ marker: match[0], start, end });
  }
  return runs;
}

function maskInlineCode(line, mask) {
  // A backtick span closes only on a run of exactly the same length.
  const runs = [...line.matchAll(/`+/g)];
  for (let i = 0; i < runs.length; i++) {
    const open = runs[i];
    if (mask[open.index] || isEscaped(line, open.index)) continue;
    let close = i + 1;
    while (close < runs.length && runs[close][0].length !== open[0].length) close++;
    if (close === runs.length) return open[0].length; // possible multiline code
    mask.fill(1, open.index, runs[close].index + runs[close][0].length);
    i = close;
  }
  return 0;
}

function trimCandidate(line, left, right, kind) {
  const inner = line.slice(left.end, right.start);
  const fixed = inner.replace(HORIZONTAL_SPACE, '');
  if (!fixed || fixed === inner) return null;

  // A trailing control-space or backslash can be intentional; trimming
  // it may create an escaped closing delimiter or change a TeX command.
  if (fixed.endsWith('\\')) return null;
  if (kind !== '$' && (fixed.startsWith(kind[0]) || fixed.endsWith(kind[0]))) return null;

  const startSpaces = inner.match(/^[ \t]+/)?.[0].length || 0;
  const endSpaces = inner.match(/[ \t]+$/)?.[0].length || 0;
  const edits = [];
  if (startSpaces) edits.push([left.end, left.end + startSpaces]);
  if (endSpaces) edits.push([right.start - endSpaces, right.start]);

  if (kind === '$') {
    if (/\d/.test(line[right.end] || '')) return null;
    // Don't guess that a span containing ordinary prose/currency is math.
    if (/[\p{Script=Han}]/u.test(fixed) && !/\\[A-Za-z]+\s*\{/.test(fixed)) return null;
    if (/^\d+(?:[.,]\d+)?\s+[A-Za-z]{2,}(?:\s+[A-Za-z]+)*$/.test(fixed)) return null;
  } else {
    // Verify that the two delimiters could really open and close after
    // trimming, including intraword underscores and punctuation rules.
    const before = line[left.start - 1];
    const after = line[right.end];
    if (!flanking(kind, before, fixed[0]).open ||
        !flanking(kind, fixed[fixed.length - 1], after).close) return null;

    // A standalone multiplication expression such as a * b * c is not a
    // likely emphasis span. Leave it alone instead of guessing.
    if ((kind === '*' || kind === '_') && startSpaces && endSpaces &&
        /^[A-Za-z0-9]+$/.test(fixed) &&
        /(?:^|[\s(=,+-])(?:\d+(?:\.\d+)?|[A-Za-z](?:_[A-Za-z0-9]+|\d+)?)[ \t]+$/.test(line.slice(0, left.start)) &&
        /^[ \t]+(?:\d+(?:\.\d+)?|[A-Za-z](?:_[A-Za-z0-9]+|\d+)?)(?:\s|$|[.,;:!?+)])/.test(line.slice(right.end))) return null;
  }

  return { kind, left: left.start, right: right.end, edits };
}

function emphasisCandidates(line, tokens) {
  const result = [];
  for (const kind of DELIMITERS.filter(marker => marker !== '$')) {
    const group = tokens.filter(token => token.marker === kind);
    if (group.length === 0 || group.length % 2 !== 0) continue;

    // Preserve already-valid pairs before considering repairs, so a
    // malformed pair cannot consume a correctly formatted neighboring span.
    const opens = [];
    const matched = new Set();
    for (const token of group) {
      const flags = flanking(kind, line[token.start - 1], line[token.end]);
      if (flags.close && opens.length) {
        matched.add(opens.pop());
        matched.add(token);
      } else if (flags.open) {
        opens.push(token);
      }
    }
    const unmatched = group.filter(token => !matched.has(token));
    for (let i = 0; i + 1 < unmatched.length; i += 2) {
      const left = unmatched[i];
      const right = unmatched[i + 1];
      const candidate = trimCandidate(line, left, right, kind);
      if (candidate) result.push(candidate);
    }
  }

  // Crossing repairs with different markers are ambiguous. Nested spans
  // are allowed, provided their whitespace edits don't overlap.
  return result.filter(a => !result.some(b =>
    a !== b && ((a.left < b.left && b.left < a.right && a.right < b.right) ||
      (b.left < a.left && a.left < b.right && b.right < a.right))));
}

function normalizeMarkdown(source) {
  const counts = Object.fromEntries(DELIMITERS.map(marker => [marker, 0]));
  let total = 0;
  // Preserve CRLF, LF, CR, trailing spaces and missing final newline.
  const parts = source.split(/(\r\n|\n|\r)/);
  let frontMatter = /^\uFEFF?---[ \t]*$/.test(parts[0]);
  let fence = null;
  let blockMath = false;
  let bracketMath = false;
  let htmlComment = false;
  let htmlBlock = null;
  let hexoBlock = null;
  let inlineCode = 0;
  let carryMath = false;
  const carryEmphasis = new Set();

  const resetParagraph = () => {
    carryMath = false;
    carryEmphasis.clear();
    inlineCode = 0;
  };

  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i];
    const trimmed = line.trim();
    if (frontMatter) {
      if (i > 0 && /^(?:---|\.\.\.)$/.test(trimmed)) frontMatter = false;
      continue;
    }

    const prefix = contentPrefix(line);
    const text = line.slice(prefix);
    const marker = text.match(/^[ \t]*(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length &&
          !marker[2].trim()) fence = null;
      continue;
    }
    if (blockMath) {
      if (tokenRuns(line, new Uint8Array(line.length), /\$+/g)
        .filter(token => token.marker === '$$').length % 2 !== 0) blockMath = false;
      continue;
    }
    if (bracketMath) {
      if (line.includes('\\]')) bracketMath = false;
      continue;
    }
    if (htmlComment) {
      if (line.includes('-->')) htmlComment = false;
      continue;
    }
    if (htmlBlock) {
      if (new RegExp('</' + htmlBlock + '\\s*>', 'i').test(line)) htmlBlock = null;
      continue;
    }
    if (hexoBlock) {
      if (new RegExp('{%\\s*end' + hexoBlock + '\\b', 'i').test(line)) hexoBlock = null;
      continue;
    }

    if (!trimmed || /^\s*(?:>\s*)+$/.test(line)) {
      resetParagraph();
      continue;
    }

    // Protect actual multiline inline-code spans as well as ordinary
    // same-line code. Do not interpret fences within a carried code span.
    if (inlineCode) {
      if ([...line.matchAll(/`+/g)].some(run => run[0].length === inlineCode)) {
        inlineCode = 0;
      }
      continue;
    }

    if (marker) {
      fence = marker[1];
      resetParagraph();
      continue;
    }
    if (/^(?:\t| {4})/.test(text)) continue;

    // Recognize code before examining HTML, Hexo tags and alternate math
    // delimiters; a literal marker inside code cannot open a block.
    const mask = new Uint8Array(line.length);
    mask.fill(1, 0, prefix);
    inlineCode = maskInlineCode(line, mask);
    if (inlineCode) continue;
    const visible = line.split('').map((ch, index) => mask[index] ? ' ' : ch).join('');

    if (visible.includes('<!--')) {
      const start = visible.indexOf('<!--');
      htmlComment = visible.indexOf('-->', start + 4) === -1;
      resetParagraph();
      continue;
    }
    const tag = visible.match(/^\s*<(pre|code|script|style|textarea|div|table|details|figure|section|article)\b[^>]*>/i);
    if (tag) {
      const name = tag[1].toLowerCase();
      if (!new RegExp('</' + name + '\\s*>', 'i').test(visible.slice(tag.index + tag[0].length))) {
        htmlBlock = name;
      }
      resetParagraph();
      continue;
    }
    const hexo = visible.match(/{%\s*(raw|codeblock|highlight)\b/i);
    if (hexo) {
      const name = hexo[1].toLowerCase();
      if (!new RegExp('{%\\s*end' + name + '\\b', 'i').test(visible.slice(hexo.index + hexo[0].length))) {
        hexoBlock = name;
      }
      resetParagraph();
      continue;
    }
    if (visible.includes('\\[')) {
      bracketMath = !visible.includes('\\]');
      resetParagraph();
      continue;
    }

    // Skip indented code, thematic breaks, raw HTML, Hexo tags, reference
    // definitions, link destinations, and alternate math delimiters.
    if (/^(?:\s*[-*_]){3,}\s*$/.test(text) ||
        /<\/?[A-Za-z][\w:-]*(?:[ \t/>])/.test(visible) ||
        /{%|\]\s*\(|\]\s*\[/.test(visible) ||
        /^\s*\[[^\]]+\]:/.test(text) ||
        /\\[()\]]/.test(visible)) continue;

    // Bare URLs may contain literal underscores, stars, or dollar signs.
    for (const url of line.matchAll(/(?:https?:\/\/|ftp:\/\/|www\.)[^\s<>()]+/gi)) {
      mask.fill(1, url.index, url.index + url[0].length);
    }

    const dollars = tokenRuns(line, mask, /\$+/g);
    const blocks = dollars.filter(token => token.marker === '$$');
    if (blocks.length || dollars.some(token => token.marker.length > 2)) {
      blockMath = blocks.length % 2 !== 0;
      resetParagraph();
      continue;
    }
    if (carryMath || dollars.length % 2 !== 0) {
      carryMath = carryMath !== (dollars.length % 2 !== 0);
      // May be a multiline formula or an unpaired currency sign.
      continue;
    }

    const candidates = [];
    for (let j = 0; j < dollars.length; j += 2) {
      const left = dollars[j];
      const right = dollars[j + 1];
      const candidate = trimCandidate(line, left, right, '$');
      if (candidate) candidates.push(candidate);
      mask.fill(1, left.start, right.end); // TeX is not Markdown emphasis
    }

    const emphasis = tokenRuns(line, mask, /\*+|_+|~+/g)
      .filter(token => DELIMITERS.includes(token.marker));

    // A delimiter with an odd count on an adjacent line may belong to a
    // multiline span. Never repair a span involving such a delimiter.
    const blocked = new Set(carryEmphasis);
    for (const kind of DELIMITERS.filter(marker => marker !== '$')) {
      if (emphasis.filter(token => token.marker === kind).length % 2 !== 0) {
        blocked.add(kind);
        if (carryEmphasis.has(kind)) carryEmphasis.delete(kind);
        else carryEmphasis.add(kind);
      }
    }
    candidates.push(...emphasisCandidates(line, emphasis.filter(token => !blocked.has(token.marker))));

    if (!candidates.length) continue;
    const edits = candidates.flatMap(candidate => candidate.edits);
    edits.sort((a, b) => b[0] - a[0]);
    if (edits.some((edit, j) => j > 0 && edit[1] > edits[j - 1][0])) continue;
    let fixed = line;
    for (const [start, end] of edits) fixed = fixed.slice(0, start) + fixed.slice(end);
    for (const candidate of candidates) {
      counts[candidate.kind]++;
      total++;
    }
    parts[i] = fixed;
  }
  return { source: parts.join(''), total, counts };
}

module.exports = { normalizeMarkdown };
