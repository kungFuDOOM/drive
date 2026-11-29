// The video's broadcast graphics, painted on the recorded 2D canvas over each 3D frame. Sizes are for 1280x720
// and large enough to read when the video is watched on a phone.
import { cssColor } from '../daily/replayModel.js';
import { formatTime } from '../timing.js';

const SANS = '"Arial Narrow", "Roboto Condensed", "Liberation Sans Narrow", Arial, sans-serif';
const PANEL = 'rgba(9, 12, 18, 0.82)', YELLOW = '#ffe14a';
const ROW_H = 42, LIST_W = 400, X = 32;

const box = (g, x, y, w, h, color) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
function text(g, s, x, y, size, { color = '#fff', align = 'left', max } = {}) {
  g.font = `700 ${size}px ${SANS}`;
  g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  g.fillText(s, x, y, max);
}

/**
 * info: { title (track), subtitle (day) }; runs: from videoPlan; t: race seconds; leader: the followed run's index;
 * labels: [{ i, x, y }] screen positions of the cars in view.
 */
export function drawOverlay(g, W, { info, runs, t, leader, labels }) {
  // names over the cars, best placed first: one that would cover another is left out
  const taken = [];
  g.font = `700 20px ${SANS}`;
  for (const l of [...labels].sort((a, b) => a.i - b.i)) {
    const run = runs[l.i], w = g.measureText(run.name).width + 18, x = l.x - w / 2, y = l.y - 30;
    if (taken.some((o) => x < o.x + o.w && x + w > o.x && y < o.y + 28 && y + 28 > o.y)) continue;
    taken.push({ x, y, w });
    box(g, x, y, w, 26, PANEL);
    box(g, x, y + 23, w, 3, cssColor(run.color));
    text(g, run.name, l.x, y + 12, 20, { align: 'center' });
  }

  // title block, top left
  g.font = `700 38px ${SANS}`;
  const titleW = Math.min(760, Math.max(LIST_W, g.measureText(info.title).width + 40));
  box(g, X, 28, titleW, 54, PANEL);
  box(g, X, 28, 8, 54, YELLOW);
  text(g, info.title, X + 24, 56, 38, { max: titleW - 40 });
  box(g, X, 82, titleW, 34, YELLOW);
  text(g, info.subtitle, X + 24, 100, 22, { color: '#101218', max: titleW - 40 });

  // top runners
  box(g, X, 128, LIST_W, 36, PANEL);
  text(g, `TOP ${runs.length}  ·  FASTEST LAPS`, X + 14, 147, 19, { color: YELLOW });
  runs.forEach((r, i) => {
    const y = 166 + i * ROW_H, mid = y + ROW_H / 2;
    box(g, X, y, LIST_W, ROW_H - 2, i === leader ? 'rgba(52, 64, 92, 0.92)' : PANEL);
    box(g, X, y, 40, ROW_H - 2, i === leader ? YELLOW : '#e9edf3');
    text(g, String(r.rank), X + 20, mid, 24, { color: '#101218', align: 'center' });
    box(g, X + 48, y + 9, 6, ROW_H - 20, cssColor(r.color));
    text(g, r.name, X + 64, mid, 25, { max: 210 });
    text(g, r.label, X + LIST_W - 12, mid, 25, { align: 'right', color: t >= r.time ? YELLOW : '#fff' }); // yellow once across the line
  });

  // race clock and who the camera is on, top right
  box(g, W - X - 250, 28, 250, 62, PANEL);
  text(g, formatTime(Math.max(0, Math.min(t, runs[leader].time))), W - X - 125, 60, 40, { align: 'center' });
  box(g, W - X - 250, 90, 250, 34, PANEL);
  box(g, W - X - 250, 90, 6, 34, cssColor(runs[leader].color));
  text(g, `ON CAMERA  ·  P${runs[leader].rank}`, W - X - 125, 108, 20, { align: 'center' });
}
