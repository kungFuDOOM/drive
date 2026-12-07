// How the server judges a submitted path (drive.path_ok in 20261207000000_drive_launch_hardening.sql): the same rule
// and numbers, kept here so tests can hold the encoder to it. The game itself does not use this.
import { PATH_VERSION } from './runPath.js';

export const PATH_TOLERANCE = 0.25; // the header's lap time and count/hz must both be this close to the lap time
export const MIN_BYTES_PER_SAMPLE = 3; // x, z and heading are at least a byte each

export function pathPlausible(path, timeMs) {
  const b64 = String(path).slice(PATH_VERSION.length);
  if (!/^p1:[A-Za-z0-9+/]+={0,2}$/.test(path) || b64.length % 4) return false;
  const bytes = atob(b64);
  let at = 0;
  const read = () => {
    for (let n = 0, k = 0; k < 5 && at < bytes.length; k++) {
      const b = bytes.charCodeAt(at++);
      n += (b & 0x7f) * 128 ** k;
      if (b < 0x80) return n;
    }
    return NaN;
  };
  const hzMilli = read(), ms = read(), count = read();
  const near = (v) => Math.abs(v - timeMs) <= timeMs * PATH_TOLERANCE;
  return hzMilli > 0 && count >= 2 && near(ms) && near((count * 1e6) / hzMilli) && bytes.length - at >= count * MIN_BYTES_PER_SAMPLE;
}
