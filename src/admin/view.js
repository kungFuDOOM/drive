// The admin page's tables. Pure: data in, HTML out (every server string escaped).
import { esc } from '../html.js';
import { formatTime } from '../timing.js';
import { formatDay } from '../daily/date.js';
import { testHref, replayHref } from '../daily/adminSession.js';

const time = (ms) => formatTime(ms / 1000);
const clock = (iso) => new Date(iso).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const table = (heads, rows, empty) => rows.length
  ? `<div class="scroll"><table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`
  : `<p class="note">${empty}</p>`;
const link = (href, text) => `<a class="btn" href="${esc(href)}" target="_blank">${text}</a>`;

export function tracksHtml(tracks) {
  return `<p class="note">Test sessions open in a new tab. They send nothing to the leaderboards and save nothing.</p>${table(
    ['Track', 'Id', 'Kind', 'Next daily', 'Test'],
    tracks.map((t) => `<tr><td><strong>${esc(t.name)}</strong></td><td>${esc(t.id)}</td><td>${t.dailyOnly ? 'daily only' : 'main game'}</td>
      <td>${t.next ? esc(formatDay(t.next)) : 'not scheduled'}</td><td class="acts">${link(testHref(t.id, 'dry'), 'Dry')} ${link(testHref(t.id, 'rain'), 'Rain')}</td></tr>`),
    'No tracks.')}`;
}

/** stats: drive_admin_stats; ahead: schedule rows; names: id -> track name. */
export function statsHtml(stats, ahead, names) {
  const name = (id) => esc(names.get(id) ?? id);
  // one record per player per day: `runs` counts those records (each player's best), not attempts
  const nums = (r) => `<td class="num">${r.runs}</td><td class="num">${r.racers}</td><td class="num">${time(r.best_ms)}</td><td class="num">${time(r.avg_ms)}</td>`;
  const heads = ['Day bests', 'Racers', 'Best', 'Average'];
  return `<h2>Schedule ahead</h2>${table(['Day', 'Track', 'Twist'], ahead.map((m, i) => `<tr><td>${esc(formatDay(m.dayId))}${i ? '' : ' (today)'}</td><td>${name(m.trackId)}</td><td>${esc(m.twist)}</td></tr>`), 'Nothing scheduled.')}
    <h2>Recent days</h2>${table(['Day', 'Track', 'Twist', ...heads], stats.days.map((r) => `<tr><td>${esc(r.day_id)}</td><td>${name(r.track_id)}</td><td>${esc(r.twist)}</td>${nums(r)}</tr>`), 'No runs in this period.')}
    <h2>Per track (all time)</h2>${table(['Track', 'Days', ...heads], stats.tracks.map((r) => `<tr><td>${name(r.track_id)}</td><td class="num">${r.days}</td>${nums(r)}</tr>`), 'No runs yet.')}`;
}

/** rows: drive_admin_runs, fastest first. */
export function runsHtml(dayId, rows, names) {
  const shown = rows.filter((r) => !r.hidden).length;
  return `<p>${rows.length} run${rows.length === 1 ? '' : 's'}${rows.length > shown ? ` (${rows.length - shown} hidden)` : ''} ${shown ? link(replayHref(dayId), 'Replay the day') : ''}
    <button class="btn rec" data-video="${esc(dayId)}"${shown ? '' : ' disabled title="No visible runs to record"'}>● Record video</button></p>${table(
    ['Name', 'Player', 'Time', 'Track', 'Twist', 'Board', 'Best set (Pacific)', ''],
    rows.map((r) => `<tr class="${r.hidden ? 'hidden-run' : ''}"><td><strong>${esc(r.name)}</strong></td><td><small>${esc(r.player)}</small></td><td class="num">${time(r.time_ms)}</td>
      <td>${esc(names.get(r.track_id) ?? r.track_id)}</td><td>${esc(r.twist)}</td><td>${r.hidden ? 'HIDDEN' : 'on board'}</td><td>${esc(clock(r.created_at))}</td>
      <td class="acts">${r.hidden ? '' : link(replayHref(dayId, r.id), 'Replay')}
        <button class="btn" data-act="${r.hidden ? 'restore' : 'hide'}" data-run="${Number(r.id)}" data-name="${esc(r.name)}">${r.hidden ? 'Restore' : 'Hide'}</button>
        <button class="btn" data-act="name" data-run="${Number(r.id)}" data-name="${esc(r.name)}">Reset name</button></td></tr>`),
    'No runs for this day.')}`;
}

/** ca: the current coin contract address, or null when none is set (the home screen line is then hidden). */
export const siteHtml = (ca) => `<h2>Community coin</h2>
  <p>Current CA: ${ca ? `<code>${esc(ca)}</code>` : '<em>not set (hidden on the home screen)</em>'}</p>
  <p><label>Contract address (Solana) <input data-ca size="48" maxlength="64" autocomplete="off" spellcheck="false" value="${esc(ca ?? '')}"></label>
  <button class="btn" data-site="save">Save</button> <button class="btn" data-site="clear"${ca ? '' : ' disabled'}>Clear</button></p>
  <p class="note" data-site-msg role="status">The home screen shows this line only while an address is set. Changes are live immediately.</p>`;

export const logHtml = (rows) => table(['When (Pacific)', 'By', 'Did', 'Day', 'Run', 'Detail'],
  rows.map((l) => `<tr><td>${esc(clock(l.at))}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td><td>${esc(l.day_id ?? '')}</td><td>${esc(l.run_id ?? '')}</td><td>${esc(l.detail ?? '')}</td></tr>`),
  'No admin actions yet.');
