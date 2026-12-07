// DOM for the Profile screen. Sign-in lives in account.js; the car editor and screen changes stay in main.js.
import { esc } from '../html.js';
import { hexStr, PATTERNS } from '../livery.js';
import { DEFAULT_NAME, NAME_BAD_CHARS, publicName } from '../daily/identity.js';
import { profileView } from './profileView.js';
import { TURNSTILE_KEY, mountCaptcha } from '../captcha.js';

/** getTeam(): the player's current race team. onName(): the name was changed here. today(): today's day id. */
export function createProfileUi({ $, account, player, getSave, getTeam, today, onName, onCar, captchaKey = TURNSTILE_KEY, mount = mountCaptcha }) {
  let history = null, ask = 0, captcha = null;

  function render() {
    const { discord, x, email, sentTo, sending, verifying, user, ready, error } = account.state;
    $('profileWho').textContent = user ? `Signed in${user.email ? ` as ${user.email}` : ''}` : 'Playing as a guest. Saved on this device.';
    $('profileMsg').textContent = error;
    $('profileDiscord').classList.toggle('hidden', !discord || !!user);
    $('profileX').classList.toggle('hidden', !x || !!user);
    $('profileEmailForm').classList.toggle('hidden', !email || !!sentTo || !!user);
    $('profileSend').disabled = sending;
    // the bot check's script is fetched the first time the email form is on screen, never with the game
    if (captchaKey && !captcha && email && !sentTo && !user) captcha = mount($('profileCaptcha'), captchaKey, () => { captcha = null; });
    $('profileSent').classList.toggle('hidden', !sentTo || !!user);
    $('profileSentText').textContent = sentTo ? `Check your email. Enter the code from the email, or open the link in this browser. Sent to ${sentTo}.` : '';
    $('profileVerify').disabled = verifying;
    if (!sentTo) $('profileCode').value = '';
    $('profileSignOut').classList.toggle('hidden', !user);
    $('profileHint').classList.toggle('hidden', !(discord || x || email) || !!user);

    if (document.activeElement !== $('profileName')) $('profileName').value = player.name;
    $('profileNameNote').textContent = player.name && publicName(player.name) !== player.name
      ? `That name isn't allowed. You will show as ${DEFAULT_NAME}.` : 'Shown on the daily leaderboard.';

    const team = getTeam();
    [team.c1, team.c2, team.livery.c3].forEach((c, i) => { $(`profileChip${i + 1}`).style.background = hexStr(c); });
    $('profileCarText').textContent = `#${team.livery.number}  ·  ${PATTERNS.find((p) => p.id === team.livery.pattern)?.name ?? ''}`;

    const mine = ready ? history : null;
    const v = profileView({ save: getSave(), history: mine, todayId: today() });
    $('profileToday').textContent = v.todayBest ?? '—';
    $('profileStreak').textContent = String(v.streak.current);
    $('profileLongest').textContent = String(v.streak.longest);
    $('profileSource').textContent = mine ? 'Your account’s best lap of each day.' : ready ? 'Account history unavailable: showing this device.' : 'Best laps saved on this device.';
    $('profileHistory').innerHTML = v.rows.map((r) => `<li><span class="p-date">${esc(r.date)}</span><span class="p-track">${esc(r.track)}</span><span class="p-pb">${r.trackBest ? 'TRACK BEST' : ''}</span><span class="p-time">${r.time}</span></li>`).join('')
      || '<li class="p-none">No daily laps yet.</li>';
  }

  /** Draw now, then again once the account's history has arrived. */
  async function refresh() {
    const mine = ++ask;
    render();
    account.checkProvider(); // redraws through onChange if it turns up
    if (account.state.user && !account.state.ready) await account.load();
    const rows = await account.history();
    if (mine !== ask) return;
    history = rows;
    render();
  }

  $('profileName').addEventListener('input', (e) => {
    const typed = e.target.value.replace(NAME_BAD_CHARS, '');
    if (typed !== e.target.value) e.target.value = typed;
    player.setName(typed);
  });
  $('profileName').addEventListener('change', () => { onName(); render(); });
  $('profileName').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === 'Escape') e.target.blur(); });
  $('profileCar').addEventListener('click', onCar);
  $('profileDiscord').addEventListener('click', () => account.signIn('discord'));
  $('profileX').addEventListener('click', () => account.signIn('x'));
  $('profileEmailForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = captchaKey ? captcha?.() ?? '' : null;
    await account.sendLink($('profileEmail').value, token);
    if (token) captcha?.reset(); // single use
  });
  $('profileSent').addEventListener('submit', (e) => { e.preventDefault(); account.verifyCode($('profileCode').value); });
  $('profileCode').addEventListener('keydown', (e) => { if (e.key === 'Escape') e.target.blur(); });
  $('profileEmail').addEventListener('keydown', (e) => { if (e.key === 'Escape') e.target.blur(); });
  $('profileResend').addEventListener('click', () => account.changeEmail());
  $('profileSignOut').addEventListener('click', async () => { await account.signOut(); history = null; render(); });
  return { render, refresh, clear() { history = null; ask++; } };
}
