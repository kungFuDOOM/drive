// The admin page's "Record video" window: progress, the picture being recorded, then the download.
import { recordingSupport, videoExtension, videoFileName } from './videoModel.js';

/** loadRows(): the day's drive_admin_day_paths rows, through the signed-in client. */
export function openVideoDialog(dayId, loadRows) {
  const dialog = document.createElement('dialog');
  dialog.className = 'video';
  dialog.innerHTML = `<h2>Video of ${dayId}</h2><p data-status role="status"></p><progress data-bar max="1" hidden></progress>
    <canvas data-stage width="1280" height="720" hidden></canvas>
    <p class="acts"><a class="btn" data-save hidden>Download again</a> <button class="btn" type="button" data-close>Cancel</button></p>`;
  document.body.append(dialog);
  const el = (name) => dialog.querySelector(`[data-${name}]`);
  const say = (text, state) => { el('status').textContent = text; dialog.dataset.state = state; };
  const abort = new AbortController();
  let url = null;
  dialog.addEventListener('close', () => { // the button and Esc both end here
    abort.abort();
    dialog.remove();
    if (url) URL.revokeObjectURL(url);
  });
  el('close').addEventListener('click', () => dialog.close());
  dialog.showModal();

  (async () => {
    const support = recordingSupport();
    if (support.error) throw new Error(support.error);
    say('Loading laps…', 'loading');
    const [rows, recorder] = await Promise.all([loadRows(), import('./videoRecorder.js')]);
    abort.signal.throwIfAborted();
    say('Building the track…', 'loading');
    await new Promise((done) => setTimeout(done, 50)); // let that line show: building blocks the page for a moment
    const blob = await recorder.recordDayVideo({
      canvas: el('stage'), dayId, rows, type: support.type, signal: abort.signal,
      onTime(t, duration, paused) {
        el('stage').hidden = el('bar').hidden = false;
        el('bar').value = t / duration;
        say(paused ? 'Paused while this tab is hidden. Come back to it to carry on.'
          : `● Recording ${Math.floor(t)} / ${Math.ceil(duration)} s (${videoExtension(support.type).toUpperCase()}). Keep this tab visible.`, 'recording');
      },
    });
    const name = videoFileName(dayId, blob.type || support.type), save = el('save');
    url = URL.createObjectURL(blob);
    save.href = url; save.download = name; save.hidden = false;
    save.click();
    el('bar').hidden = true;
    el('close').textContent = 'Close';
    say(`Done: ${name} (${(blob.size / 1e6).toFixed(1)} MB). If no download started, press "Download again".`, 'done');
  })().catch((e) => {
    if (abort.signal.aborted) return;
    el('bar').hidden = true;
    el('close').textContent = 'Close';
    say(`Couldn't record: ${e.message}`, 'error');
  });
}
