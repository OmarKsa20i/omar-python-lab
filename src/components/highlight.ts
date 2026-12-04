// Tiny Python highlighter for read-only code blocks (the editor uses CodeMirror).
const KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(' '));
const BI = new Set('print len range int float str bool list dict set tuple type input sum min max sorted enumerate zip abs round isinstance issubclass open super help repr map filter any all reversed hasattr getattr setattr id'.split(' '));
const RE = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rbfu]{0,2}"(?:\\.|[^"\\\n])*"|[rbfu]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlightPython(code: string): string {
  let out = '';
  let last = 0;
  let prevWord = '';
  for (const m of code.matchAll(RE)) {
    out += esc(code.slice(last, m.index));
    const [tok, com, str, num, word] = m;
    if (com) out += `<span class="tok-com">${esc(com)}</span>`;
    else if (str) out += `<span class="tok-str">${esc(str)}</span>`;
    else if (num) out += `<span class="tok-num">${esc(num)}</span>`;
    else if (word) {
      if (KW.has(word)) out += `<span class="tok-kw">${word}</span>`;
      else if (prevWord === 'def' || prevWord === 'class') out += `<span class="tok-def">${word}</span>`;
      else if (BI.has(word)) out += `<span class="tok-bi">${word}</span>`;
      else out += esc(word);
      prevWord = word;
    } else out += esc(tok);
    last = m.index! + tok.length;
  }
  return out + esc(code.slice(last));
}
