// Renders the private events page from /events.json (mounted on the server,
// never committed to git). Builds DOM via textContent to avoid HTML injection.

const container = document.getElementById('events');

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function isExpired(ev, now) {
  if (!ev.expiresAt) return false;
  const end = new Date(ev.expiresAt + 'T23:59:59');
  if (isNaN(end)) return false;
  return end < now;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    return; // clipboard unavailable; the value is selectable anyway
  }
  const original = btn.textContent;
  btn.textContent = 'Copied';
  setTimeout(() => { btn.textContent = original; }, 1500);
}

function renderEvent(ev) {
  const card = el('article', 'event-card');

  const top = el('div', 'event-top');
  top.appendChild(el('h2', 'event-title', ev.title || 'Untitled event'));
  if (ev.date) top.appendChild(el('span', 'event-date', formatDate(ev.date)));
  card.appendChild(top);

  if (ev.location) card.appendChild(el('p', 'event-meta', ev.location));
  if (ev.description) card.appendChild(el('p', 'event-desc', ev.description));

  const actions = el('div', 'event-actions');

  if (ev.url) {
    const link = el('a', 'open-btn', 'Open album →');
    link.href = ev.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    actions.appendChild(link);
  }

  if (ev.password) {
    const row = el('div', 'password-row');
    row.appendChild(el('span', 'password-label', 'Password'));
    row.appendChild(el('code', 'password-value', ev.password));
    const btn = el('button', 'copy-btn', 'Copy');
    btn.type = 'button';
    btn.addEventListener('click', () => copyText(ev.password, btn));
    row.appendChild(btn);
    actions.appendChild(row);
  }

  if (actions.childElementCount > 0) card.appendChild(actions);

  if (ev.expiresAt) {
    card.appendChild(el('p', 'event-expiry', 'Link valid until ' + formatDate(ev.expiresAt)));
  }

  return card;
}

function render(data) {
  container.replaceChildren();

  if (data && data.subtitle) {
    document.getElementById('subtitle').textContent = data.subtitle;
  }
  if (data && data.title) {
    document.title = data.title;
  }

  const now = new Date();
  const events = Array.isArray(data && data.events) ? data.events : [];
  const visible = events
    .filter(ev => ev && !isExpired(ev, now))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  if (visible.length === 0) {
    container.appendChild(el('p', 'status', 'No active events right now — check back soon.'));
    return;
  }

  for (const ev of visible) {
    container.appendChild(renderEvent(ev));
  }
}

fetch('/events.json', { cache: 'no-store' })
  .then(res => {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  })
  .then(render)
  .catch(() => {
    container.replaceChildren(
      el('p', 'status error', "Couldn't load the event list. Refresh the page, or ask me for a fresh link.")
    );
  });
