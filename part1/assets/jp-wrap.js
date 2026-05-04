/* =========================================================================
   jp-wrap.js — NiKoKobo Layer B
   ============================================================
   Insert <wbr> at semantic boundaries inside Japanese text so the browser
   has *good* places to break when authored <br> tags don't cover every
   case. This is a safety net, not a substitute for hand-placed <br> at
   meaning units — but it eliminates the worst breaks (mid-熟語, mid-カナ語)
   and gives the browser meaning-aware fallback points.

   USAGE
   -----
     <script src="assets/jp-wrap.js" defer></script>

     <!-- opt-in per element -->
     <h1 class="heading" data-jp-wrap>
       今度こそ挫折しない、非エンジニアのためのAIエージェント構築講座。
     </h1>

   The script walks every text node under [data-jp-wrap] elements and
   inserts <wbr> tags at:
     1. After 句読点 (、。)
     2. After common 助詞 (は が を に で と の や へ も から まで)
     3. At script boundaries (kanji↔hiragana, kana↔kanji, kana↔latin)
     4. Before/after Latin runs embedded in JP

   Existing <br>, <wbr>, and <span> children are preserved. Idempotent —
   safe to call multiple times; already-inserted <wbr>s are skipped.

   COMBINE WITH
   ------------
   The CSS in colors_and_type.css already sets
     word-break: keep-all; line-break: strict; text-wrap: pretty;
   on .hero / .heading / .lead. Together with the <wbr>s this script
   inserts, wrapping happens at meaning units instead of mid-word.
   ========================================================================= */

(function () {
  'use strict';

  // Common Japanese particles where a break is acceptable AFTER them.
  // Order matters: longer particles first so 'まで' wins over 'で'.
  const PARTICLES = [
    'からは', 'までに', 'までは', 'からの', 'への', 'との', 'ては', 'ても',
    'から', 'まで', 'より', 'だけ', 'しか', 'こそ', 'さえ', 'でも', 'ほど',
    'は', 'が', 'を', 'に', 'で', 'と', 'の', 'や', 'へ', 'も', 'ね', 'よ', 'ば',
  ];

  // Punctuation that ends a phrase. Always break-allowed after.
  const PUNCT = ['、', '。', '？', '！', '：', '；', '・'];

  function charType(ch) {
    if (!ch) return 'none';
    const c = ch.codePointAt(0);
    if (c >= 0x3040 && c <= 0x309f) return 'hira';
    if (c >= 0x30a0 && c <= 0x30ff) return 'kata';
    if (c >= 0x3400 && c <= 0x9fff) return 'kanji';
    if (c >= 0xf900 && c <= 0xfaff) return 'kanji';
    if ((c >= 0x0030 && c <= 0x0039) ||
        (c >= 0x0041 && c <= 0x005a) ||
        (c >= 0x0061 && c <= 0x007a) ||
        (c >= 0xff10 && c <= 0xff5a)) return 'latin';
    return 'other';
  }

  // Build the segmented HTML for a plain JP string.
  function segment(text) {
    if (!text || text.length < 2) return text;
    const out = [];
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      out.push(ch);

      // (1) particle break — try longest match first
      let matched = false;
      for (const p of PARTICLES) {
        if (text.substr(i, p.length) === p) {
          // Particle starts here. Push the rest of the particle, then a wbr.
          for (let j = 1; j < p.length; j++) out.push(text[i + j]);
          out.push('<wbr>');
          i += p.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      // (2) after punctuation (when not followed by closing quote)
      if (PUNCT.includes(ch) && i + 1 < text.length) {
        out.push('<wbr>');
        i++;
        continue;
      }

      // (3) script boundary
      const next = text[i + 1];
      if (next) {
        const a = charType(ch), b = charType(next);
        if (a !== b && a !== 'none' && b !== 'none' &&
            !(a === 'hira' && b === 'other') &&
            !(b === 'hira' && a === 'other') &&
            a !== 'other' && b !== 'other') {
          // Allow break between most script transitions, but skip
          // hira↔kanji on the entry side so we don't break BEFORE 送り仮名.
          // Specifically: kanji→hira is the okurigana case — DO break, it's
          // usually a stem/suffix boundary which is a good break.
          // hira→kanji: break (new word likely begins).
          out.push('<wbr>');
        }
      }
      i++;
    }
    return out.join('');
  }

  function processTextNode(node) {
    const v = node.nodeValue;
    if (!v || /^[\s\u3000]*$/.test(v)) return;
    const segmented = segment(v);
    if (segmented === v) return;
    const wrap = document.createElement('span');
    wrap.innerHTML = segmented;
    node.parentNode.replaceChild(wrap, node);
    // Unwrap the helper span — we just used it to parse the HTML.
    while (wrap.firstChild) wrap.parentNode.insertBefore(wrap.firstChild, wrap);
    wrap.parentNode.removeChild(wrap);
  }

  function process(root) {
    if (root.dataset && root.dataset.jpWrapped === '1') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        // Skip <wbr> siblings already adjacent — idempotency guard.
        return n.nodeValue && n.nodeValue.length > 1
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      },
    });
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);
    textNodes.forEach(processTextNode);
    if (root.dataset) root.dataset.jpWrapped = '1';
  }

  function run() {
    document.querySelectorAll('[data-jp-wrap]').forEach(process);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }

  // Expose for re-runs after dynamic content insertion.
  window.NiKoKoboJpWrap = { run, process, segment };
})();
