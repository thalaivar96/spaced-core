// Monochrome SVG icon builders: 1.5px outline icons + filled active-nav variants.

const SVG_NS = 'http://www.w3.org/2000/svg';

export function makeSvg(paths, size = 20) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  for (const spec of paths) {
    const el = document.createElementNS(SVG_NS, spec.tag);
    for (const [k, v] of Object.entries(spec.attrs)) {
      el.setAttribute(k, v);
    }
    svg.appendChild(el);
  }
  return svg;
}

export function makeCustomSvg(shapes, size = 18) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');

  for (const spec of shapes) {
    const el = document.createElementNS(SVG_NS, spec.tag);
    for (const [k, v] of Object.entries(spec.attrs)) {
      el.setAttribute(k, v);
    }
    svg.appendChild(el);
  }
  return svg;
}

// =====================================================================
// Outline Icons (1.5px stroke)
// =====================================================================
export function iconHome(size = 20) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' } },
      { tag: 'polyline', attrs: { points: '9 22 9 12 15 12 15 22' } },
    ],
    size
  );
}

export function iconSearch(size = 20) {
  return makeSvg(
    [
      { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' } },
      { tag: 'line', attrs: { x1: '21', y1: '21', x2: '16.65', y2: '16.65' } },
    ],
    size
  );
}

export function iconUser(size = 20) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' } },
      { tag: 'circle', attrs: { cx: '12', cy: '7', r: '4' } },
    ],
    size
  );
}

export function iconHistory(size = 20) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' } },
      { tag: 'path', attrs: { d: 'M3 3v5h5' } },
      { tag: 'path', attrs: { d: 'M12 7v5l3 2' } },
    ],
    size
  );
}

export function iconSettings(size = 20) {
  return makeSvg(
    [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '3' } },
      {
        tag: 'path',
        attrs: {
          d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
        },
      },
    ],
    size
  );
}

export function iconBack(size = 20) {
  return makeSvg([{ tag: 'path', attrs: { d: 'M15 18l-6-6 6-6' } }], size);
}

export function iconClose(size = 20) {
  return makeSvg(
    [
      { tag: 'line', attrs: { x1: '18', y1: '6', x2: '6', y2: '18' } },
      { tag: 'line', attrs: { x1: '6', y1: '6', x2: '18', y2: '18' } },
    ],
    size
  );
}

export function iconBackspace(size = 22) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z' } },
      { tag: 'line', attrs: { x1: '18', y1: '9', x2: '12', y2: '15' } },
      { tag: 'line', attrs: { x1: '12', y1: '9', x2: '18', y2: '15' } },
    ],
    size
  );
}

export function iconSun(size = 18) {
  return makeSvg(
    [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '4' } },
      { tag: 'path', attrs: { d: 'M12 2v2' } },
      { tag: 'path', attrs: { d: 'M12 20v2' } },
      { tag: 'path', attrs: { d: 'm4.93 4.93 1.41 1.41' } },
      { tag: 'path', attrs: { d: 'm17.66 17.66 1.41 1.41' } },
      { tag: 'path', attrs: { d: 'M2 12h2' } },
      { tag: 'path', attrs: { d: 'M20 12h2' } },
      { tag: 'path', attrs: { d: 'm6.34 17.66-1.41 1.41' } },
      { tag: 'path', attrs: { d: 'm19.07 4.93-1.41 1.41' } },
    ],
    size
  );
}

export function iconMoon(size = 18) {
  return makeSvg(
    [{ tag: 'path', attrs: { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' } }],
    size
  );
}

export function iconLayers(size = 18) {
  return makeSvg(
    [
      { tag: 'polygon', attrs: { points: '12 2 2 7 12 12 22 7 12 2' } },
      { tag: 'polyline', attrs: { points: '2 17 12 22 22 17' } },
      { tag: 'polyline', attrs: { points: '2 12 12 17 22 12' } },
    ],
    size
  );
}

export function iconLock(size = 18) {
  return makeSvg(
    [
      { tag: 'rect', attrs: { width: '18', height: '11', x: '3', y: '11', rx: '2', ry: '2' } },
      { tag: 'path', attrs: { d: 'M7 11V7a5 5 0 0 1 10 0v4' } },
    ],
    size
  );
}

export function iconCalendar(size = 16) {
  return makeSvg(
    [
      { tag: 'rect', attrs: { width: '18', height: '18', x: '3', y: '4', rx: '2', ry: '2' } },
      { tag: 'line', attrs: { x1: '16', x2: '16', y1: '2', y2: '6' } },
      { tag: 'line', attrs: { x1: '8', x2: '8', y1: '2', y2: '6' } },
      { tag: 'line', attrs: { x1: '3', x2: '21', y1: '10', y2: '10' } },
    ],
    size
  );
}

export function iconBookmark(size = 16) {
  return makeSvg(
    [{ tag: 'path', attrs: { d: 'm19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z' } }],
    size
  );
}

export function iconDownload(size = 16) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
      { tag: 'polyline', attrs: { points: '7 10 12 15 17 10' } },
      { tag: 'line', attrs: { x1: '12', x2: '12', y1: '15', y2: '3' } },
    ],
    size
  );
}

export function iconShare(size = 16) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' } },
      { tag: 'polyline', attrs: { points: '16 6 12 2 8 6' } },
      { tag: 'line', attrs: { x1: '12', x2: '12', y1: '2', y2: '15' } },
    ],
    size
  );
}

export function iconChevronRight(size = 16) {
  return makeSvg([{ tag: 'path', attrs: { d: 'm9 18 6-6-6-6' } }], size);
}

export function iconChevronDown(size = 16) {
  return makeSvg([{ tag: 'path', attrs: { d: 'm6 9 6 6 6-6' } }], size);
}

export function iconChevronUp(size = 16) {
  return makeSvg([{ tag: 'path', attrs: { d: 'm18 15-6-6-6 6' } }], size);
}

export function iconMinus(size = 15) {
  return makeSvg([{ tag: 'path', attrs: { d: 'M5 12h14' } }], size);
}

export function iconPlus(size = 15) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M5 12h14' } },
      { tag: 'path', attrs: { d: 'M12 5v14' } },
    ],
    size
  );
}

export function iconReset(size = 14) {
  return makeSvg(
    [
      { tag: 'path', attrs: { d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' } },
      { tag: 'path', attrs: { d: 'M3 3v5h5' } },
    ],
    size
  );
}

// =====================================================================
// Filled Monochrome Icons (Active Floating Dock State)
// =====================================================================
export function iconHomeFilled(size = 18) {
  return makeCustomSvg(
    [
      {
        tag: 'path',
        attrs: {
          d: 'M12 2L3 9v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-9-7zm-1.5 18v-6h3v6h-3z',
          fill: 'currentColor',
          'fill-rule': 'evenodd',
        },
      },
    ],
    size
  );
}

export function iconLayersFilled(size = 18) {
  return makeCustomSvg(
    [
      {
        tag: 'polygon',
        attrs: {
          points: '12 2 2 7 12 12 22 7 12 2',
          fill: 'currentColor',
          stroke: 'currentColor',
          'stroke-width': '1.5',
          'stroke-linejoin': 'round',
        },
      },
      {
        tag: 'polyline',
        attrs: {
          points: '2 17 12 22 22 17',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
      {
        tag: 'polyline',
        attrs: {
          points: '2 12 12 17 22 12',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
    ],
    size
  );
}

export function iconLockFilled(size = 18) {
  return makeCustomSvg(
    [
      {
        tag: 'rect',
        attrs: { x: '3', y: '11', width: '18', height: '11', rx: '2', ry: '2', fill: 'currentColor' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M7 11V7a5 5 0 0 1 10 0v4',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
    ],
    size
  );
}

export function iconSettingsFilled(size = 18) {
  return makeCustomSvg(
    [
      {
        tag: 'path',
        attrs: {
          d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
          fill: 'currentColor',
          'fill-rule': 'evenodd',
          stroke: 'currentColor',
          'stroke-width': '1',
          'stroke-linejoin': 'round',
        },
      },
    ],
    size
  );
}

export function iconCalendarFilled(size = 18) {
  return makeCustomSvg(
    [
      { tag: 'rect', attrs: { x: '3', y: '4', width: '18', height: '6', rx: '1.5', fill: 'currentColor' } },
      {
        tag: 'rect',
        attrs: {
          x: '3',
          y: '4',
          width: '18',
          height: '18',
          rx: '2',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '1.8',
        },
      },
      { tag: 'line', attrs: { x1: '16', x2: '16', y1: '2', y2: '6', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
      { tag: 'line', attrs: { x1: '8', x2: '8', y1: '2', y2: '6', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
    ],
    size
  );
}

export function iconSearchFilled(size = 18) {
  return makeCustomSvg(
    [
      {
        tag: 'path',
        attrs: {
          d: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z',
          fill: 'currentColor',
          'fill-rule': 'evenodd',
        },
      },
      {
        tag: 'line',
        attrs: {
          x1: '21',
          y1: '21',
          x2: '16.4',
          y2: '16.4',
          stroke: 'currentColor',
          'stroke-width': '2.4',
          'stroke-linecap': 'round',
        },
      },
    ],
    size
  );
}
