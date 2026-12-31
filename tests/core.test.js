const test=require('node:test'),assert=require('node:assert/strict'),C=require('../core.js');
test('valid dates and leap years',()=>{assert.equal(C.dateValue('2025-02-29'),null);assert.notEqual(C.dateValue('2024-02-29'),null);assert.equal(C.dateValue('2026-12-32'),null);});
test('expiry boundaries and missing date',()=>{const now='2026-12-31';assert.deepEqual(C.status('2026-12-30',now),{label:'Expired',days:-1});assert.deepEqual(C.status(now,now),{label:'Due soon',days:0});assert.equal(C.status('2027-01-30',now).label,'Due soon');assert.equal(C.status('2027-01-31',now).label,'Valid');assert.equal(C.status('',now).label,'Missing');});
test('date offsets cross year boundaries',()=>assert.equal(C.offsetDate(1,'2026-12-31'),'2027-01-01'));
const row={id:'1',vehicle:' demo-1 ',city:'Test',owner:'A',type:'Insurance',expiry:'2027-01-31',notes:'a "quote"'};
test('validate and normalize',()=>{assert.equal(C.clean(row).vehicle,'DEMO-1');assert.throws(()=>C.clean({...row,expiry:'2027-02-31'}));assert.throws(()=>C.clean({...row,type:'Unknown'}));});
test('backup validates format and duplicate IDs',()=>{assert.equal(C.validateBackup({version:1,records:[row]}).length,1);assert.throws(()=>C.validateBackup({version:2,records:[row]}));assert.throws(()=>C.validateBackup({version:1,records:[row,row]}));});
test('CSV escaping and formula safety',()=>{const csv=C.toCSV([{...row,notes:'=SUM(1,2)'}],'2026-12-31');assert.ok(csv.includes("\"'=SUM(1,2)\""));assert.ok(C.toCSV([row]).includes('a ""quote""'));});
