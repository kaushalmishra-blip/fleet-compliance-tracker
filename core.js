(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FleetCore=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const types=['Insurance','Fitness certificate','Permit','Road tax','PUC','GPS service','Other'];
const DAY=86400000;
function dateValue(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const n=Date.parse(s+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s?n:null;}
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function status(expiry,now=today(),window=30){const a=dateValue(expiry),b=dateValue(now);if(a===null||b===null)return {label:'Missing',days:null};const days=(a-b)/DAY;return {label:days<0?'Expired':days<=window?'Due soon':'Valid',days};}
function offsetDate(days,now=today()){return new Date(dateValue(now)+days*DAY).toISOString().slice(0,10);}
function clean(row){if(!row||typeof row!=='object')throw Error('Invalid record');const out={};for(const k of ['id','vehicle','city','owner','type','expiry','notes']){const v=row[k]??'';if(typeof v!=='string')throw Error('Invalid '+k);out[k]=v.trim().slice(0,k==='notes'?1000:150);}out.vehicle=out.vehicle.toUpperCase();if(!out.id||!out.vehicle||!types.includes(out.type)||dateValue(out.expiry)===null)throw Error('Vehicle, document type and valid expiry date are required');return out;}
function validateBackup(data){if(!data||data.version!==1||!Array.isArray(data.records)||data.records.length>10000)throw Error('Invalid backup format');const seen=new Set();return data.records.map(r=>{const c=clean(r);if(seen.has(c.id))throw Error('Duplicate record ID');seen.add(c.id);return c;});}
function csvCell(v){let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function toCSV(records,now=today()){return [['Vehicle','City','Responsible person','Document','Expiry','Status','Days remaining','Notes'],...records.map(r=>{const s=status(r.expiry,now);return [r.vehicle,r.city,r.owner,r.type,r.expiry,s.label,s.days,r.notes];})].map(row=>row.map(csvCell).join(',')).join('\r\n');}
return {types,dateValue,today,status,offsetDate,clean,validateBackup,toCSV};
});
