import test from 'node:test';import assert from 'node:assert/strict';import {streaks,completion,validDate} from './stats.js';
test('streak allows unfinished current day, ignores duplicates',()=>assert.deepEqual(streaks({created:'2026-12-01',frequency:'daily',dates:['2026-12-26','2026-12-27','2026-12-27','2026-12-28']},'2026-12-29'),{current:3,longest:3,total:3}));
test('weekdays bridge weekends',()=>assert.equal(streaks({created:'2026-12-01',frequency:'weekdays',dates:['2026-12-25','2026-12-28']},'2026-12-28').current,2));
test('missing day breaks streak',()=>assert.equal(streaks({created:'2026-12-01',frequency:'daily',dates:['2026-12-22','2026-12-23']},'2026-12-30').current,0));
test('date validation',()=>{assert.equal(validDate('2026-02-30'),false);assert.equal(validDate('2026-12-30'),true)});
test('completion rate',()=>assert.equal(completion([{created:'2026-12-01',frequency:'daily',dates:['2026-12-30']},{created:'2026-12-01',frequency:'daily',dates:[]}],'2026-12-30',1)[0].percent,50));
