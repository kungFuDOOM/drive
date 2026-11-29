// The admin page's track tester: a solo run on any circuit that sends nothing and saves nothing. Pure.
import { DAILY_RULES } from './daily/rules.js';

export const TEST_KIND = 'test';
export const TEST_NOTICE = 'TEST SESSION · NOTHING IS SENT OR SAVED';

/** Race options: the daily's rules, with no `daily` map, so there is no official attempt to claim. */
export const testRaceOptions = ({ trackId, weather }) => ({ ...DAILY_RULES, track: trackId, weather, test: { trackId, weather } });

/** Whether a session of this kind may write records and ghosts or submit a lap. */
export const savesProgress = (sessionKind) => sessionKind !== TEST_KIND;
