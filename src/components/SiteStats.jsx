import { useEffect, useState } from 'react';
import { profile } from '../data.js';

const API = 'https://abacus.jasoncameron.dev';

// What gets counted, and how each count is labelled in the footer.
const COUNTERS = [
  { key: 'visitors', icon: '👁', one: 'visitor', many: 'visitors' },
  { key: 'resume', icon: '⬇', one: 'resume download', many: 'resume downloads' },
  { key: 'store', icon: '📱', one: 'store click', many: 'store clicks' },
];

const STORE_LINK = /apps\.apple\.com|play\.google\.com/;

function call(action, key) {
  const { namespace } = profile.siteCounter;
  return fetch(`${API}/${action}/${namespace}/${key}`, { keepalive: true })
    .then((r) => r.json())
    .then((d) => (typeof d.value === 'number' ? d.value : 0)) // a counter nobody has hit yet reads as 0
    .catch(() => null);
}

// Each browser counts as one visitor: the first visit adds 1, refreshes and later visits
// only read the count. (Counting per IP address would need a server.)
const SEEN_KEY = 'portfolio-visitor-counted';
function isNewVisitor() {
  try {
    if (localStorage.getItem(SEEN_KEY)) return false;
    localStorage.setItem(SEEN_KEY, '1');
    return true;
  } catch {
    return false; // storage blocked (e.g. private mode): just read the count
  }
}

// Shared across renders so React's dev double-render doesn't count a visitor twice.
let initial;
function loadCounts() {
  if (!initial) {
    const newVisitor = isNewVisitor();
    initial = Promise.all(
      COUNTERS.map(({ key }) => call(key === 'visitors' && newVisitor ? 'hit' : 'get', key))
    ).then((values) => Object.fromEntries(COUNTERS.map(({ key }, i) => [key, values[i]])));
  }
  return initial;
}

// Which counter a clicked link belongs to, if any.
function counterFor(link) {
  const href = link.getAttribute('href') || '';
  if (href === profile.resumeUrl) return 'resume';
  if (STORE_LINK.test(href)) return 'store';
  return null;
}

export default function SiteStats() {
  const config = profile.siteCounter;
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    if (!config) return;
    let alive = true;
    loadCounts().then((c) => alive && setCounts(c));

    // Count Resume and App Store / Play Store clicks from anywhere on the page.
    const onClick = (e) => {
      const link = e.target.closest?.('a[href]');
      const key = link && counterFor(link);
      if (!key) return;
      call('hit', key).then((n) => {
        if (alive && n !== null) setCounts((c) => ({ ...c, [key]: n }));
      });
    };
    document.addEventListener('click', onClick);
    return () => {
      alive = false;
      document.removeEventListener('click', onClick);
    };
  }, [config]);

  if (!config || !counts) return null;

  // Leave out counts that failed to load or are still at zero.
  const shown = COUNTERS.filter(({ key }) => counts[key] > 0);
  if (!shown.length) return null;

  return (
    <span className="site-stats">
      {shown.map(({ key, icon, one, many }) => (
        <span className="visitors" key={key}>
          <span aria-hidden="true">{icon}</span>
          {counts[key].toLocaleString()} {counts[key] === 1 ? one : many}
        </span>
      ))}
    </span>
  );
}
