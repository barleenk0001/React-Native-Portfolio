import { useEffect, useState } from 'react';
import { profile } from '../data.js';

const API = 'https://abacus.jasoncameron.dev';
const SEEN_KEY = 'portfolio-visited';

// Shared across renders so React's dev double-render doesn't count a visit twice.
let request;

function loadCount({ namespace, key }) {
  if (!request) {
    let firstVisit = false;
    try {
      firstVisit = !localStorage.getItem(SEEN_KEY);
      if (firstVisit) localStorage.setItem(SEEN_KEY, '1');
    } catch {
      // storage blocked (private mode): just read the count
    }
    const action = firstVisit ? 'hit' : 'get';
    request = fetch(`${API}/${action}/${namespace}/${key}`)
      .then((r) => r.json())
      .then((d) => (typeof d.value === 'number' ? d.value : null))
      .catch(() => null);
  }
  return request;
}

export default function VisitorCount() {
  const config = profile.visitorCounter;
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!config) return;
    let alive = true;
    loadCount(config).then((n) => alive && setCount(n));
    return () => {
      alive = false;
    };
  }, [config]);

  if (!config || count === null) return null;

  return (
    <span className="visitors" title="Unique visitors">
      <span className="dot" />
      {count.toLocaleString()} {count === 1 ? 'visitor' : 'visitors'}
    </span>
  );
}
