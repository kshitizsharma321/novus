// Penpot MCP helpers for the "EmpowerOne Learner App" file.
// Paste this whole file into one `execute_code` call after the Penpot plugin connects.
// `storage` is wiped whenever the plugin reconnects, so run it again at the start of each session.
//
// Lessons learned (1 Dec 2026):
// - createShapeFromSvg (and so S.icon) drops the new shape into whatever board sits at the page's
//   (0,0). If that board is a component copy (e.g. a Sidebar instance), nothing can move it out again.
//   Always call S.ensureScratch() on the active page first, and delete `_scratch` boards when done.
// - A child set to "fill" on the cross axis inside an "auto"-sized parent collapses to 0.
//   For cards that must match heights side by side, give them fixed heights after layout.
// - Layout updates are async. Read sizes in the NEXT execute_code call, not the same one.
// - Per-side strokes on boards don't render reliably: use a 1px rectangle as a border instead.
// - Only shapes on the active page can be changed: `await penpot.openPage(...)` first.
// - Export can fail with "Bad Gateway" or "tab suspended" when the Penpot tab isn't in front.
// - Variant property order: Course art = [Style, Color]; others have a single property (index 0).

const S = storage, lib = penpot.library.local;
S.C = {}; for (const c of lib.colors) S.C[(c.path ? c.path + '/' : '') + c.name] = c;           // library colours by "group/name"
S.TY = {}; for (const t of lib.typographies) S.TY[t.path + '/' + t.name] = t;                    // text styles by "Group/Name"
S.F = (n, op = 1) => { const c = S.C[n]; if (!c) throw new Error('no colour ' + n); return { ...c.asFill(), fillOpacity: op }; };
S.S = (n, w = 1, op = 1, align = 'inner') => ({ ...S.C[n].asStroke(), strokeWidth: w, strokeOpacity: op, strokeStyle: 'solid', strokeAlignment: align });
S.hex = n => S.C[n].color;

// Text with a library text style. Pass w for wrapping text (auto-height), otherwise auto-width.
S.txt = (str, ty, col, w) => { const t = penpot.createText(str); t.applyTypography(S.TY[ty]); t.fills = [S.F(col)];
  t.name = str.length > 40 ? str.slice(0, 40) + '…' : str; if (w) { t.resize(w, t.height); t.growType = 'auto-height'; } else t.growType = 'auto-width'; return t; };

// Flex board. o: {gap, align, justify, pad (n | [v,h] | [t,r,b,l]), wrap, w, h, fill, fillOp, stroke, sw, r, clip}
S.box = (name, dir = 'row', o = {}) => { const b = penpot.createBoard(); b.name = name; b.fills = []; b.clipContent = false; const f = b.addFlexLayout(); f.dir = dir;
  f.rowGap = o.gap ?? 0; f.columnGap = o.gap ?? 0; f.alignItems = o.align ?? (dir === 'row' ? 'center' : 'start'); f.justifyContent = o.justify ?? 'start';
  const p = o.pad ?? [0, 0, 0, 0]; const [pt, pr, pb, pl] = typeof p === 'number' ? [p, p, p, p] : (p.length === 2 ? [p[0], p[1], p[0], p[1]] : p);
  f.topPadding = pt; f.rightPadding = pr; f.bottomPadding = pb; f.leftPadding = pl; if (o.wrap) f.wrap = 'wrap';
  f.horizontalSizing = o.w ? 'fix' : 'auto'; f.verticalSizing = o.h ? 'fix' : 'auto'; if (o.w || o.h) b.resize(o.w || 100, o.h || 100);
  if (o.w && !o.h) f.verticalSizing = 'auto'; if (o.h && !o.w) f.horizontalSizing = 'auto';
  if (o.fill) b.fills = [S.F(o.fill, o.fillOp ?? 1)]; if (o.stroke) b.strokes = [S.S(o.stroke, o.sw ?? 1)]; if (o.r) b.borderRadius = o.r; if (o.clip) b.clipContent = true; return b; };
S.fill = (s, h = 'fill', v) => { if (h) s.layoutChild.horizontalSizing = h; if (v) s.layoutChild.verticalSizing = v; return s; };

// Lucide icons (2px stroke). Add paths here as needed; 'play' is drawn filled.
S.ICON = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', check: '<path d="M20 6 9 17l-5-5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', 'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>', 'chevron-down': '<path d="m6 9 6 6 6-6"/>',
};
S.icon = (name, col, size = 24) => { const hex = S.C[col] ? S.C[col].color : col; const fill = name === 'play' ? hex : 'none';
  const g = penpot.createShapeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${fill}" stroke="${hex}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${S.ICON[name]}</svg>`);
  g.name = 'icon/' + name; if (size !== 24) g.resize(size, size); return g; };
S.ensureScratch = () => { let s = penpot.root.children.find(c => c.name === '_scratch'); if (!s) { s = penpot.createBoard(); s.name = '_scratch'; s.resize(40, 40); s.x = -20; s.y = -20; s.fills = []; } s.bringToFront(); return s; };

// Components
S.comp = (shape, name) => { const c = lib.createComponent([shape]); c.name = name; return c; };
S.variants = (items, name) => { const v = penpotUtils.createVariantContainer(items); v.name = name; return v; };   // then add a flex layout to v so variants don't overlap
S.vset = name => penpotUtils.findShape(s => s.type === 'board' && s.isVariantContainer && s.isVariantContainer() && s.name === name);
S.vc = (name, props) => { const c = S.vset(name).variants.variantComponents().find(k => Object.entries(props).every(([p, v]) => k.variantProps[p] === v)); if (!c) throw new Error('no variant ' + name); return c; };
S.cc = name => lib.components.find(c => c.name === name);   // non-variant components, e.g. 'Sidebar', 'Select', 'Assigned', 'Trophy illustration'
S.setText = (inst, from, to) => { const t = penpotUtils.findShape(s => s.type === 'text' && s.characters === from, inst); if (!t) throw new Error('no text ' + from + ' in ' + inst.name); t.characters = to; return t; };

// Variant sets on the Components page: Button {Type: Primary | Secondary | Danger outline | On dark}, Status chip {State: Selected | Default},
// Status pill {Status: In progress | Not started | Completed}, Due tag {State: Due | Overdue}, Date chip {Style: Overdue | Plain | Pop-up},
// Progress bar {Color: Green | Blue}, Course art {Style: Home | Library, Color: mint | orange | lavender | sky | rose | blue | sage},
// Course card / Library {Layout: Grid | Phone row}, Deadline row {State: Overdue | Upcoming}, Overdue banner {Device: Desktop | Phone},
// Overdue pop-up row {Device: Desktop | Phone}, Top bar {Device: Desktop | Phone}, Page footer {Layout: Row | Stacked}.
'helpers ready';
