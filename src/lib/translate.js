// Switches the words on the page between English, Hindi and Odia.
//
// The site is written in English. Every piece of text React puts on the page is
// looked up in src/i18n/hi.js or src/i18n/or.js (keyed by the English text) and
// swapped in place. Pages and components stay plain English; to translate new
// text, add its English wording and the translation to both files.
// Text that is not in a file stays in English. In development, the missing
// pieces are listed in the browser console as window.__i18nMissing.
import hi from "../i18n/hi";
import or from "../i18n/or";

const DICTS = { hi, or };
const ATTRS = ["alt", "placeholder", "aria-label", "title"];
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE"]);

let lang = "en";
const original = new WeakMap(); // text node -> its English text
const written = new WeakMap(); // text node -> what we last put there
const attrOriginal = new WeakMap(); // element -> { attribute: English value }
const missing = new Set();

const lookup = (text) => {
  const dict = DICTS[lang];
  if (!dict) return text;
  const key = text.replace(/\s+/g, " ").trim();
  if (!key || !/[A-Za-z]/.test(key)) return text;
  let out = dict.words[key];
  if (out === undefined) {
    for (const [re, fn] of dict.patterns) {
      const m = key.match(re);
      if (m) { out = fn(...m.slice(1)); break; }
    }
  }
  if (out === undefined && key.includes(" · ")) {
    out = key.split(" · ").map((part) => dict.words[part] ?? part).join(" · ");
  }
  if (out === undefined) {
    if (import.meta.env.DEV) missing.add(key);
    return text;
  }
  // Keep the spaces around the text, so words next to it don't run together.
  const lead = text.match(/^\s*/)[0];
  const tail = text.match(/\s*$/)[0];
  return lead + out + tail;
};

const skipped = (el) => !el || SKIP.has(el.nodeName) || el.closest?.("[translate=no]");

const doText = (node) => {
  if (skipped(node.parentElement)) return;
  if (!original.has(node) || node.nodeValue !== written.get(node)) original.set(node, node.nodeValue);
  const next = lang === "en" ? original.get(node) : lookup(original.get(node));
  written.set(node, next);
  if (node.nodeValue !== next) node.nodeValue = next;
};

const doAttrs = (el) => {
  if (skipped(el)) return;
  for (const a of ATTRS) {
    if (!el.hasAttribute(a)) continue;
    const saved = attrOriginal.get(el) || {};
    const now = el.getAttribute(a);
    if (!(a in saved) || now !== saved[`${a}:written`]) saved[a] = now;
    const next = lang === "en" ? saved[a] : lookup(saved[a]);
    saved[`${a}:written`] = next;
    attrOriginal.set(el, saved);
    if (now !== next) el.setAttribute(a, next);
  }
};

const walk = (root) => {
  if (root.nodeType === Node.TEXT_NODE) return doText(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  doAttrs(root);
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = it.nextNode(); n; n = it.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) doText(n);
    else doAttrs(n);
  }
};

let observer;
const start = () => {
  if (observer) return;
  observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") {
        if (r.target.nodeValue !== written.get(r.target)) doText(r.target);
      } else if (r.type === "attributes") {
        doAttrs(r.target);
      } else {
        r.addedNodes.forEach(walk);
      }
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
};

export const setPageLanguage = (next) => {
  lang = DICTS[next] ? next : "en";
  document.documentElement.lang = lang;
  start();
  walk(document.body);
  if (import.meta.env.DEV) window.__i18nMissing = () => [...missing].sort();
};

// The same text in the language now shown, for code that needs it outside the page (such as search).
export const inPageLanguage = (text) => (lang === "en" ? text : lookup(text));
