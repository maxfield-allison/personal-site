/* Server closet with one rack.
 * Brief: an isometric cutaway of a small home server closet, drawn as a stand-in for rack
 * photographs. Hero state: normal. Must read: (1) the rack's unit types, top to bottom: a firewall
 * pair, a switch, compute nodes, storage; (2) the cable runs: a lane from the switch down to the
 * nodes and storage, and two uplinks from the firewalls to the wall; (3) which state it is in,
 * from light colour and shape alone. Verb: switch between three named states.
 * Left out on purpose: every text label, hostname, address and brand mark; real counts and model
 * names. The closet shows unit types, not the actual hardware. Illustrative, not photoreal.
 * Colours are the site's own tokens (dark and light sets) with opacity for extra steps. */
ISO.figure({
  id: 'server-closet',
  title: 'Server closet',
  description: 'A cutaway of a small server closet with two back walls and one open-frame rack. From the top of the rack down: a pair of firewalls side by side, a network switch with two rows of ports, four compute nodes, and a storage unit with a grid of drive bays. A cable lane runs down the right side of the rack from the switch to the nodes and the storage. Two uplink cables climb from the firewalls, cross the ceiling and reach a globe symbol on the left wall. A clock hangs on the back wall and a small battery backup stands on the floor.',
  hint: 'Press 1 normal, 2 backup window or 3 failover, or use the buttons below.',
  notice: 'Illustrative drawing. Lights, activity levels and the failover are invented to show three states; they are not live data, and the rack is not the real hardware.',
  aspect: 0.9,
  margin: 0.05,

  bounds: () => [[-6, -6, -8], [180, -6, -8], [-6, 104, -8], [180, 104, -8], [-6, -6, 160], [180, -6, 160], [-6, 104, 160], [180, 104, 160]],

  css: `
    :root[data-theme="dark"] {
      --bg:#0e0f11; --panel:#17191c; --edge:#3a3f46;
      --line:#a3a9b1; --detail:#3a3f46; --body:#17191c; --deck:#3a3f46; --wall:#0e0f11;
      --ink:#a3a9b1; --ink-hi:#f4f5f6; --glass:#0e0f11; --recess:#0e0f11;
      --accent:#a4d2ae; --accent-hi:#a4d2ae; --act:#e0b05c;
    }
    :root[data-theme="light"] {
      --bg:#f3f4f5; --panel:#ffffff; --edge:#c6cad0;
      --line:#4c535c; --detail:#c6cad0; --body:#f3f4f5; --deck:#ffffff; --wall:#c6cad0;
      --ink:#4c535c; --ink-hi:#16181b; --glass:#c6cad0; --recess:#c6cad0;
      --accent:#275846; --accent-hi:#275846; --act:#8a5a00;
    }
    [data-fig="server-closet"] .face { stroke-opacity:.55; }
    [data-fig="server-closet"] .detail { stroke-opacity:.9; }
    [data-fig="server-closet"] .face.recess.lit { fill:var(--accent); }
    [data-fig="server-closet"] .face.recess.lit.act { fill:var(--act); }
    [data-fig="server-closet"] .cab { fill:none; stroke:var(--ink); stroke-opacity:.9; stroke-width:1.8; vector-effect:non-scaling-stroke; stroke-linecap:round; stroke-linejoin:round; }
    [data-fig="server-closet"] .cab.ok { stroke:var(--accent); stroke-opacity:1; stroke-width:2; }
    [data-fig="server-closet"] .cab.act { stroke:var(--act); stroke-opacity:1; stroke-width:2; }
    [data-fig="server-closet"] .cab.fat { stroke-width:3.4; }
    [data-fig="server-closet"] .cab.off { stroke-dasharray:2 4; stroke-opacity:.65; stroke-width:1.4; }
    [data-fig="server-closet"] .sk { fill:none; stroke:var(--ink); stroke-opacity:.45; stroke-width:1; vector-effect:non-scaling-stroke; stroke-linecap:round; stroke-linejoin:round; }
    [data-fig="server-closet"] .sk.dash { stroke-dasharray:3 3; stroke-opacity:.35; }
    [data-fig="server-closet"] .lamp { fill:var(--detail); }
    [data-fig="server-closet"] .lamp.ok { fill:var(--accent); }
    [data-fig="server-closet"] .lamp.act { fill:var(--act); }
    [data-fig="server-closet"] .bar { fill:var(--accent); }
    [data-fig="server-closet"] .bar.act { fill:var(--act); }
    [data-fig="server-closet"] .chev { fill:none; stroke:var(--ink-hi); stroke-width:1.6; vector-effect:non-scaling-stroke; stroke-linecap:round; stroke-linejoin:round; opacity:0; }
    [data-fig="server-closet"] .chev.on { opacity:1; }
    [data-fig="server-closet"] .chev.on.ok { stroke:var(--accent); }
    [data-fig="server-closet"] .chev.on.act { stroke:var(--act); }
    [data-fig="server-closet"] .halo { fill:none; stroke:var(--accent); stroke-width:1.8; vector-effect:non-scaling-stroke; opacity:0; }
    [data-fig="server-closet"] .halo.on { opacity:1; filter:url(#soft); }
    [data-fig="server-closet"] .cross { fill:none; stroke:var(--act); stroke-width:2.4; stroke-linecap:round; vector-effect:non-scaling-stroke; opacity:0; }
    [data-fig="server-closet"] .cross.on { opacity:1; }
    [data-fig="server-closet"] .moon { fill:var(--act); opacity:0; }
    [data-fig="server-closet"] .moon.on { opacity:1; }
    [data-fig="server-closet"] .hand { stroke:var(--ink-hi); stroke-width:1.4; stroke-linecap:round; vector-effect:non-scaling-stroke; }
    [data-fig="server-closet"] .hand.act { stroke:var(--act); }
    [data-fig="server-closet"] .rim { fill:none; stroke:var(--ink); stroke-opacity:.6; stroke-width:1.2; vector-effect:non-scaling-stroke; }
    [data-fig="server-closet"] .rim.act { stroke:var(--act); stroke-opacity:1; }
    [data-fig="server-closet"] [data-part="fw-a"].down { opacity:.42; }
    [data-fig="server-closet"] [data-part="fw-a"].down .face { stroke-dasharray:3 2; }
  `,

  draw(K, _p, { depthSort }) {
    const { box, path, FRONT, TOP, SIDE } = K;
    const W = 180, D = 104, H = 160;
    // Rack geometry. Units sit between the posts; the rack front faces +y.
    const RX = 56, RW = 84, RY = 34, RD = 56, RFH = 134;
    const UX = 60, UW = 76, UY = 38, UD = 48, UF = UY + UD; // UF: the plane the unit faces are on
    const Z = { storage: 8, nodes: [43, 56, 69, 82], sw: 98, fw: 114 };
    const f = n => +n.toFixed(2);
    let s = '';

    /* ---- closet shell: floor, two back walls, dashed front edges (cutaway) ---- */
    s += `<g data-part="closet">${box(-6, -6, -8, W + 6, D + 6, 8, 0)}`;
    s += `<g transform="${TOP(0, 0, 0)}">${grid(W, D, 25)}</g>`;
    s += box(-6, -6, 0, 6, D + 6, H, 0) + box(0, -6, 0, W, 6, H, 0);
    // The two front walls are cut away; only their outlines show.
    s += `<path class="sk dash" d="${path([[0, D, 0], [0, D, H], [W, D, H], [W, D, 0], [W, 0, 0], [W, 0, H], [W, D, H]])}"/>`;
    s += '</g>';

    /* ---- wall furniture: clock, vent, globe ---- */
    s += `<g data-part="clock"><g transform="${FRONT(138, 0, 118)}"><circle class="face" r="13"/><circle class="rim" r="13"/>` +
      [0, 90, 180, 270].map(a => tick(a)).join('') +
      `<line class="hand" data-hand="h" x1="0" y1="0" x2="0" y2="-6"/><line class="hand" data-hand="m" x1="0" y1="0" x2="0" y2="-9.5"/></g>` +
      `<g transform="${FRONT(164, 0, 122)}"><path class="moon" d="${moonPath()}"/></g></g>`;
    s += `<g data-part="vent"><g transform="${FRONT(30, 0, 128)}"><rect class="face recess" width="40" height="18" rx="2"/>` +
      [4, 8, 12].map(y => `<line class="detail" x1="4" y1="${y}" x2="36" y2="${y}"/>`).join('') + '</g></g>';
    s += `<g data-part="globe"><g transform="${SIDE(0, 64, 144)}"><circle class="face recess" r="12"/>` +
      `<circle class="sk" r="9"/><ellipse class="sk" rx="4" ry="9"/><line class="sk" x1="-9" y1="0" x2="9" y2="0"/></g></g>`;

    /* ---- rack: base and back posts, units, front posts and top rails ---- */
    s += `<g data-part="rack">${box(RX, RY, 0, RW, RD, 4, 0)}` +
      box(RX, RY, 4, 4, 4, RFH - 4, 0) + box(RX + RW - 4, RY, 4, 4, 4, RFH - 4, 0) + '</g>';

    const units = [
      { box: [UX, UY, Z.storage, UW, UD, 30], svg: storage() },
      ...Z.nodes.map((z, i) => ({ box: [UX, UY, z, UW, UD, 11], svg: node(z, i + 1) })),
      { box: [UX, UY, Z.sw, UW, UD, 11], svg: swtch() },
      { box: [UX, UY, Z.fw, 36, UD, 14], svg: firewall('a', UX) },
      { box: [UX + 40, UY, Z.fw, 36, UD, 14], svg: firewall('b', UX + 40) },
    ];
    s += depthSort(units);

    s += `<g data-part="rack-front">${box(RX, RY + RD - 4, 4, 4, 4, RFH - 4, 0)}${box(RX + RW - 4, RY + RD - 4, 4, 4, 4, RFH - 4, 0)}` +
      `${box(RX, RY, RFH, 4, RD - 4, 3, 0)}${box(RX + RW - 4, RY, RFH, 4, RD - 4, 3, 0)}${box(RX, RY, RFH, RW, 4, 3, 0)}${box(RX, RY + RD - 4, RFH, RW, 4, 3, 0)}</g>`;

    /* ---- battery backup on the floor, with a power lead to the rack ---- */
    s += `<g data-part="ups">${box(148, 6, 0, 28, 26, 28, 3)}<g transform="${FRONT(148, 32, 28)}">` +
      `<rect class="face recess" x="4" y="4" width="20" height="8" rx="1.5"/>` +
      [8, 12, 16, 20].map(x => `<line class="detail" x1="${x}" y1="6" x2="${x}" y2="10"/>`).join('') +
      `<rect class="lamp" data-lamp="ups" x="4" y="17" width="5" height="3" rx="1"/></g></g>`;
    s += `<path class="cab" data-cab="power" d="${path([[152, 32, 4], [152, 60, 4], [140, 60, 4]])}"/>`;

    /* ---- cable runs ---- */
    const trunkX = 160, trunkY = 84;
    const zc = z => z + 5.5;
    const port = UX + UW - 6;
    // lan-nodes: switch down the lane, one stub to each node. lan-storage: the lane continues to storage.
    s += `<g data-part="lan-nodes">` +
      `<path class="cab" data-cab="nodes" d="${path([[port, UF, zc(Z.sw)], [trunkX, trunkY, zc(Z.sw)], [trunkX, trunkY, zc(Z.nodes[3])]])}"/>` +
      Z.nodes.map(z => `<path class="cab" data-cab="nodes" d="${path([[port, UF, zc(z)], [trunkX, trunkY, zc(z)]])}"/>`).join('') +
      `<path class="cab" data-cab="nodes" d="${path([[trunkX, trunkY, zc(Z.nodes[3])], [trunkX, trunkY, zc(Z.nodes[0])]])}"/></g>`;
    s += `<g data-part="lan-storage"><path class="cab" data-cab="storage" d="${path([
      [trunkX, trunkY, zc(Z.nodes[0])], [trunkX, trunkY, 23], [port, UF, 23],
    ])}"/>` + chevs([[trunkX, trunkY, 37, 0, 0, -1], [trunkX, trunkY, 30, 0, 0, -1]], 'lan') + '</g>';
    // Firewall to switch: one short link per firewall.
    s += `<g data-part="fw-links"><path class="cab" data-cab="fwa" d="${path([[UX + 8, UF, Z.fw], [UX + 8, UF + 4, Z.fw - 2.5], [UX + 8, UF, Z.sw + 11]])}"/>` +
      `<path class="cab" data-cab="fwb" d="${path([[UX + 68, UF, Z.fw], [UX + 68, UF + 4, Z.fw - 2.5], [UX + 68, UF, Z.sw + 11]])}"/></g>`;
    // Uplinks: from each firewall top, up, then along the ceiling to the globe on the left wall.
    const upA = [[UX + 18, 62, Z.fw + 14], [UX + 18, 62, 140], [0, 62, 140]];
    const upB = [[UX + 58, 66, Z.fw + 14], [UX + 58, 66, 148], [0, 66, 148]];
    s += `<g data-part="uplink-a"><path class="cab" data-cab="upa" d="${path(upA)}"/>${chevs([[26, 62, 140, -1, 0, 0], [44, 62, 140, -1, 0, 0]], 'upa')}</g>`;
    s += `<g data-part="uplink-b"><path class="cab" data-cab="upb" d="${path(upB)}"/>${chevs([[26, 66, 148, -1, 0, 0], [44, 66, 148, -1, 0, 0]], 'upb')}</g>`;
    return s;

    /* ---- helpers (hoisted) ---- */
    function grid(w, d, step) {
      let g = '';
      for (let a = step; a < w; a += step) g += `<line class="detail" x1="${a}" y1="0" x2="${a}" y2="${d}" stroke-opacity=".5"/>`;
      for (let b = step; b < d; b += step) g += `<line class="detail" x1="0" y1="${b}" x2="${w}" y2="${b}" stroke-opacity=".5"/>`;
      return g;
    }
    function tick(a) {
      const r = a * Math.PI / 180, x1 = Math.sin(r) * 10, y1 = -Math.cos(r) * 10, x2 = Math.sin(r) * 12, y2 = -Math.cos(r) * 12;
      return `<line class="detail" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
    }
    // A crescent beside the clock: night, when backups run.
    function moonPath() { return 'M0 -10 A10 10 0 1 0 8 8 A8 8 0 1 1 0 -10 Z'; }
    // Chevrons along a cable, pointing the way traffic flows. Each entry is [x,y,z,dx,dy,dz].
    function chevs(list, group) {
      return list.map(([x, y, z, dx, dy, dz]) => {
        const side = dz !== 0 ? [1, 0, 0] : [0, 0, 1];
        const t = [x, y, z];
        const a = [x - dx * 4 + side[0] * 2.8, y - dy * 4 + side[1] * 2.8, z - dz * 4 + side[2] * 2.8];
        const b = [x - dx * 4 - side[0] * 2.8, y - dy * 4 - side[1] * 2.8, z - dz * 4 - side[2] * 2.8];
        return `<path class="chev" data-chev="${group}" d="${path([a, t, b])}"/>`;
      }).join('');
    }
    function shell(x, z, w, h) { return box(x, UY, z, w, UD, h, 0); }
    function lamp(name, x, y, w = 3, h = 2.4) { return `<rect class="lamp" data-lamp="${name}" x="${x}" y="${y}" width="${w}" height="${h}" rx=".8"/>`; }

    function node(z, i) {
      return `<g data-part="node-${i}">${shell(UX, z, UW, 11)}<g transform="${FRONT(UX, UF, z + 11)}">` +
        [0, 1].map(k => `<rect class="face recess" x="${4 + k * 8}" y="3" width="6" height="5" rx="1"/>`).join('') +
        [24, 28, 32, 36, 40, 44, 48].map(x => `<line class="detail" x1="${x}" y1="2.5" x2="${x}" y2="8.5"/>`).join('') +
        lamp(`node-${i}`, 60, 3.2) + `<circle class="detail" cx="68" cy="5.5" r="2.2"/></g></g>`;
    }
    function swtch() {
      let ports = '';
      for (let k = 0; k < 12; k++) for (let r = 0; r < 2; r++) {
        ports += `<rect class="face recess" data-port="${k * 2 + r}" x="${f(4 + k * 4.8)}" y="${2.2 + r * 3.6}" width="3.4" height="2.8" rx=".5"/>`;
      }
      return `<g data-part="switch">${shell(UX, Z.sw, UW, 11)}<g transform="${FRONT(UX, UF, Z.sw + 11)}">${ports}` +
        `<rect class="face recess" x="64" y="2.2" width="6" height="6.4" rx="1"/>${lamp('switch', 71, 3.2, 2, 2)}</g></g>`;
    }
    function storage() {
      let bays = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        bays += `<rect class="face recess" x="${4 + c * 14.5}" y="${3 + r * 8.5}" width="13" height="6.6" rx="1"/>` +
          `<rect class="lamp" data-lamp="bay-${r * 4 + c}" x="${5.6 + c * 14.5}" y="${5.2 + r * 8.5}" width="3" height="2.2" rx=".6"/>` +
          `<line class="detail" x1="${10.6 + c * 14.5}" y1="${6.3 + r * 8.5}" x2="${15.6 + c * 14.5}" y2="${6.3 + r * 8.5}"/>`;
      }
      // Activity meter: five bars whose heights are set per state.
      let bars = '';
      for (let b = 0; b < 5; b++) bars += `<rect class="bar" data-bar="${b}" x="${f(64 + b * 2.4)}" y="24" width="1.8" height="2"/>`;
      return `<g data-part="storage">${shell(UX, Z.storage, UW, 30)}<g transform="${FRONT(UX, UF, Z.storage + 30)}">${bays}${bars}</g></g>`;
    }
    function firewall(id, x0) {
      // Brick-wall hatch on the left, three ports and a light on the right.
      const bricks = [0, 1, 2].map(r => `<line class="detail" x1="3" y1="${f(3 + r * 3.4)}" x2="21" y2="${f(3 + r * 3.4)}"/>` +
        [6 + (r % 2) * 4, 14 + (r % 2) * 4].map(x => `<line class="detail" x1="${x}" y1="${f(3 + r * 3.4)}" x2="${x}" y2="${f(6.4 + r * 3.4)}"/>`).join('')).join('');
      return `<g data-part="fw-${id}">${shell(x0, Z.fw, 36, 14)}<g transform="${FRONT(x0, UF, Z.fw + 14)}">${bricks}` +
        [0, 1, 2].map(k => `<rect class="face recess" x="${24 + k * 4}" y="3" width="3" height="3" rx=".5"/>`).join('') +
        lamp(`fw-${id}`, 24, 8.4) +
        `<rect class="halo" data-halo="${id}" x="-.5" y="-.5" width="37" height="15" rx="1.5"/>` +
        `<path class="cross" data-cross="${id}" d="M9 1.5 L27 12.5 M27 1.5 L9 12.5"/></g></g>`;
    }
  },

  states: {
    normal: { label: 'Normal', key: '1', text: 'Everything is up: the lights on the firewalls, switch, nodes and storage glow green, the first firewall carries the uplink to the wall and the second waits as a standby with a thin dotted uplink, and the clock shows daytime.', readout: 'normal' },
    'backup-window': { label: 'Backup window', key: '2', text: 'A moon appears beside the clock and activity rises: more switch ports light up in amber, the cable lane down to the storage unit thickens and shows arrows pointing at it, every drive bay lights and the activity bars on the storage unit climb.', readout: 'backup window · night' },
    failover: { label: 'Failover', key: '3', text: 'The first firewall fades with a dashed outline and a cross, and its uplink turns to a dotted line; the second firewall is ringed in green and its uplink now carries the traffic to the wall with arrows.', readout: 'failover · standby took over' },
  },
  initial: 'normal',

  apply(state, api) {
    const q = sel => api.q(sel), qa = sel => api.qa(sel);
    const backup = state === 'backup-window', fail = state === 'failover';
    const setCls = (el, cls) => el.setAttribute('class', cls.trim());

    // Lamps: green when healthy, amber when busy, unlit when the unit is out or idle.
    qa('[data-lamp]').forEach(el => {
      const id = el.dataset.lamp;
      let on = 'ok';
      if (id === 'fw-a' && fail) on = '';
      if (backup && (id.startsWith('bay-') || id === 'switch' || id.startsWith('node-'))) on = 'act';
      if (state === 'normal' && id.startsWith('bay-') && Number(id.slice(4)) % 3 === 2) on = '';
      setCls(el, 'lamp ' + on);
    });
    // Switch ports: some lit in normal, most in the backup window.
    qa('[data-port]').forEach(el => {
      const i = Number(el.dataset.port);
      const lit = backup ? i % 5 !== 4 : (fail ? i % 3 === 0 && i > 3 : i % 3 === 0);
      setCls(el, 'face recess' + (lit ? ' lit' : '') + (lit && backup ? ' act' : ''));
    });
    // Activity bars: low and green normally, high and amber in the backup window.
    const heights = backup ? [14, 18, 12, 18, 16] : fail ? [3, 5, 3, 5, 3] : [3, 6, 4, 3, 5];
    qa('[data-bar]').forEach(el => {
      const h = heights[Number(el.dataset.bar)] / 2;
      el.setAttribute('height', String(h)); el.setAttribute('y', String(26.6 - h));
      setCls(el, 'bar' + (backup ? ' act' : ''));
    });

    // Cables.
    const cab = (name, cls) => qa(`[data-cab="${name}"]`).forEach(el => setCls(el, 'cab ' + cls));
    cab('power', '');
    cab('nodes', backup ? 'act' : '');
    cab('storage', backup ? 'act fat' : '');
    cab('fwa', fail ? 'off' : 'ok');
    cab('fwb', fail ? 'ok' : '');
    cab('upa', fail ? 'off' : 'ok');
    cab('upb', fail ? 'ok' : 'off');
    // Flow arrows: toward storage in the backup window; out to the wall on whichever uplink is live.
    const chev = (group, on, tone) => qa(`[data-chev="${group}"]`).forEach(el => setCls(el, 'chev' + (on ? ' on ' + tone : '')));
    chev('lan', backup, 'act');
    chev('upa', !fail, 'ok');
    chev('upb', fail, 'ok');

    // The failing firewall and the one that takes over.
    setCls(q('[data-part="fw-a"]'), fail ? 'down' : '');
    setCls(q('[data-halo="a"]'), 'halo');
    setCls(q('[data-halo="b"]'), 'halo' + (fail ? ' on' : ''));
    setCls(q('[data-cross="a"]'), 'cross' + (fail ? ' on' : ''));
    setCls(q('[data-cross="b"]'), 'cross');

    // Clock: day hands normally, night hands and a moon in the backup window.
    const rot = (name, deg) => q(`[data-hand="${name}"]`).setAttribute('transform', `rotate(${deg})`);
    rot('h', backup ? 60 : 300); rot('m', backup ? 180 : 60);
    qa('[data-hand]').forEach(el => setCls(el, 'hand' + (backup ? ' act' : '')));
    setCls(q('.rim'), 'rim' + (backup ? ' act' : ''));
    setCls(q('.moon'), 'moon' + (backup ? ' on' : ''));
  },
});
