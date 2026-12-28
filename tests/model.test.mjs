import {test} from 'node:test';import assert from 'node:assert/strict';import {eligible,estimate} from '../model.mjs';
const base={stay:'lake',checkIn:'2027-02-01',checkOut:'2027-02-04',guests:2};
test('guest filters honor every room capacity',()=>{assert.deepEqual(eligible(4).map(x=>x.id),['cabin']);assert.equal(eligible(3).length,2);assert.equal(eligible(2).length,3);assert.equal(eligible(5).length,0);});
test('date estimate is exact and clearly fictional',()=>{const a=estimate(base);assert.equal(a.estimate,555);assert.equal(a.nights,3);assert.equal(a.currency,'EUR');assert.equal(a.fictional,true);assert.equal(estimate({...base,checkIn:'2028-02-28',checkOut:'2028-03-01'}).nights,2);});
test('reject invalid dates, room and occupancy',()=>{for(const changes of [{checkIn:'2027-02-30'},{checkOut:'2027-01-01'},{checkOut:'2027-04-01'},{guests:3},{guests:0},{stay:'unknown'}])assert.throws(()=>estimate({...base,...changes}));});
