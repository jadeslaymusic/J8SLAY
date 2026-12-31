import { bots } from './bots.js';

const main = document.querySelector('#main');
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};

// Each stone is an outline plus an inner table; the facets between them are shaded by angle.
const ring = (n, r, turn = 0, sx = 1, sy = 1) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * 2 * Math.PI + turn;
  return [100 + Math.cos(a) * r * sx, 100 + Math.sin(a) * r * sy];
});
const cuts = {
  bam: [ring(16, 1).map((_, i) => { const a = (i / 16) * 2 * Math.PI; const r = i % 2 ? 66 : 94; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r]; }), ring(16, 40, Math.PI / 16)],
  ixi: [[[100, 4], [128, 52], [178, 26], [150, 100], [178, 174], [128, 148], [100, 196], [72, 148], [22, 174], [50, 100], [22, 26], [72, 52]], ring(12, 34, -Math.PI / 2, .8, 1.25)],
  ez: [[[52, 12], [148, 12], [180, 44], [180, 156], [148, 188], [52, 188], [20, 156], [20, 44]], [[70, 52], [130, 52], [142, 64], [142, 136], [130, 148], [70, 148], [58, 136], [58, 64]]],
};
function gem(id) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('gem');
  const [outer, table] = cuts[id];
  const add = (pts, light) => {
    const p = document.createElementNS(NS, 'polygon');
    p.setAttribute('points', pts.map(q => q.map(v => v.toFixed(1)).join()).join(' '));
    p.setAttribute('fill', bots[id].color);
    svg.append(p);
    const shade = p.cloneNode();
    shade.setAttribute('fill', light > 0 ? '#fff' : '#050a2a');
    shade.setAttribute('fill-opacity', Math.abs(light).toFixed(2));
    svg.append(shade);
  };
  outer.forEach((p, i) => {
    const j = (i + 1) % outer.length;
    const mid = Math.atan2((p[1] + outer[j][1]) / 2 - 100, (p[0] + outer[j][0]) / 2 - 100);
    const lit = Math.cos(mid + 2.2);
    add([p, outer[j], table[j]], lit * .5 - .12);
    add([p, table[j], table[i]], lit * .4 + (i % 2 ? .12 : -.2));
  });
  add(table, .32);
  return svg;
}

function home() {
  document.title = 'J8SLAY bots';
  main.className = 'home';
  main.append(
    el('h1', { textContent: 'Pick a jewel. It talks.' }),
    el('ul', { className: 'stones' }, ...Object.entries(bots).map(([id, b]) =>
      el('li', {}, el('a', { href: `/${id}` }, gem(id), el('strong', { textContent: b.name }), el('span', { textContent: b.line }))))),
  );
}

function botPage(id) {
  const b = bots[id];
  document.title = `${b.name} | J8SLAY`;
  main.className = 'talk';
  main.style.setProperty('--stone', b.color);
  document.querySelector(`nav a[href="/${id}"]`).setAttribute('aria-current', 'page');
  const log = el('div', { className: 'log' });
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', `Conversation with ${b.name}`);
  const choices = el('div', { className: 'choices' });
  const say = key => {
    const turn = b.says[key];
    const bubble = el('div', { className: 'bot' }, el('p', { textContent: turn.text }));
    if (turn.link) bubble.append(el('a', { href: turn.link[1], textContent: turn.link[0] }));
    log.append(bubble);
    choices.replaceChildren(...turn.choices.map(([label, next]) => {
      const button = el('button', { type: 'button', textContent: label });
      button.addEventListener('click', () => {
        log.append(el('p', { className: 'you', textContent: label }));
        say(next);
        choices.firstChild.focus({ preventScroll: true });
        choices.scrollIntoView({ block: 'nearest' });
      });
      return button;
    }));
  };
  main.append(
    el('div', { className: 'who' }, gem(id), el('h1', { textContent: b.name }), el('p', { textContent: b.line })),
    el('section', {}, log, choices, el('p', { className: 'status', textContent: b.status })),
  );
  say(b.start);
}

const id = location.pathname.replace(/^\/|\/$/g, '').toLowerCase();
Object.hasOwn(bots, id) ? botPage(id) : home();
