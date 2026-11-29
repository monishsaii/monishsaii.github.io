/**
 * Wrap every word in <span class="w"><span class="w-i">word</span></span>, walking into
 * child elements (so <strong>/<em> survive). Returns the inner spans.
 */
export function splitWords(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.w-i')];
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const outer = document.createElement('span');
          outer.className = 'w';
          const inner = document.createElement('span');
          inner.className = 'w-i';
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.matches('sup')) {
        walk(child);
      }
    });
  };
  walk(el);
  el.dataset.split = 'words';
  return [...el.querySelectorAll('.w-i')];
}

/** Wrap each character of an element's text in <span class="c"><span class="c-i">x</span></span>. */
export function splitChars(el) {
  const text = el.textContent;
  el.textContent = '';
  [...text].forEach((ch) => {
    if (ch === ' ') {
      el.appendChild(document.createTextNode(' '));
      return;
    }
    const outer = document.createElement('span');
    outer.className = 'c';
    const inner = document.createElement('span');
    inner.className = 'c-i';
    inner.textContent = ch;
    outer.appendChild(inner);
    el.appendChild(outer);
  });
  return [...el.querySelectorAll('.c-i')];
}
