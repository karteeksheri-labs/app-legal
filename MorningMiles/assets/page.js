// Everything here is an extra. The pages work without it, and it sends nothing anywhere.

// The contents are a route: grey ahead, coloured behind, with a ring where you are.
(() => {
  const list = document.querySelector('.rail ul');
  if (!list) return;
  const links = [...list.querySelectorAll('a')];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  if (links.length < 2 || sections.includes(null)) return;

  const make = (name, className) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    element.setAttribute('class', className);
    return element;
  };
  const svg = make('svg', '');
  svg.setAttribute('aria-hidden', 'true');
  const ahead = make('path', 'line ahead');
  const behind = make('path', 'line');
  const ring = make('circle', 'ring');
  ring.setAttribute('r', 6);
  svg.append(ahead, behind, ring);
  list.classList.add('drawn');
  list.style.position = 'relative';
  list.prepend(svg);

  let stops = [];

  function layOut() {
    if (!list.offsetParent) return;
    const top = list.getBoundingClientRect().top;
    // Wanders from side to side, but always down the page.
    const points = links.map((link, index) => {
      const box = link.getBoundingClientRect();
      return { x: 17 + 10 * Math.sin(index * 2.4 + 0.4) + 4 * Math.sin(index * 1.1), y: box.top - top + box.height / 2 };
    });
    let route = `M${points[0].x} ${points[0].y}`;
    for (let index = 1; index < points.length; index++) {
      const from = points[index - 1], to = points[index], middle = (from.y + to.y) / 2;
      route += `C${from.x} ${middle} ${to.x} ${middle} ${to.x} ${to.y}`;
    }
    svg.setAttribute('width', 32);
    svg.setAttribute('height', list.offsetHeight);
    ahead.setAttribute('d', route);
    behind.setAttribute('d', route);

    // How far along the line each heading is.
    const total = behind.getTotalLength();
    stops = points.map((point) => {
      let low = 0, high = total;
      while (high - low > 0.5) {
        const middle = (low + high) / 2;
        if (behind.getPointAtLength(middle).y < point.y) low = middle; else high = middle;
      }
      return high;
    });
    stops[0] = 0;
    stops[stops.length - 1] = total;
    behind.style.strokeDasharray = `${total} ${total}`;
    follow();
  }

  function follow() {
    if (!stops.length || !list.offsetParent) return;
    const line = innerHeight * 0.3;
    const tops = sections.map((section) => section.getBoundingClientRect().top - line);
    let current = Math.max(0, tops.findLastIndex((top) => top <= 0));
    let part = 0;
    if (current < tops.length - 1) {
      part = Math.min(1, Math.max(0, -tops[current] / (tops[current + 1] - tops[current])));
    }
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
      current = tops.length - 1;
      part = 0;
    }
    const total = stops[stops.length - 1];
    const length = stops[current] + part * ((stops[current + 1] ?? total) - stops[current]);
    behind.style.strokeDashoffset = total - length;
    const place = behind.getPointAtLength(length);
    ring.setAttribute('cx', place.x);
    ring.setAttribute('cy', place.y);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
  }

  let waiting = false;
  addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; follow(); });
  }, { passive: true });
  addEventListener('resize', layOut);
  layOut();
})();

// On a phone, choosing a heading closes the contents.
document.querySelector('.contents')?.addEventListener('click', (event) => {
  if (event.target.closest('a')) event.currentTarget.open = false;
});

// A link to a question opens it.
function openLinkedQuestion() {
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && target.matches('details')) target.open = true;
}
addEventListener('hashchange', openLinkedQuestion);
openLinkedQuestion();

const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.textContent = 'Address copied';
    } catch {
      copy.textContent = 'Select the address below';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
  });
}
