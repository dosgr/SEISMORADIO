// SPDX-License-Identifier: AGPL-3.0-only
import {analyze,decode,encode,sha} from './seismic.js';
import {generateBar,VERSION} from './score.js';

export function encodeProof(proof) {
  return {...proof,sources:proof.sources.map(row=>({...row,bytes:encode(row.bytes)}))};
}
export async function verifyProof(proof) {
  const formats=['SEISMORADIO evidence v1',['EARTH','FM','evidence','v1'].join(' ')];
  if(!formats.includes(proof?.format)||proof.algorithm!==VERSION||
     !Array.isArray(proof.sources)||!Array.isArray(proof.frames)||proof.frames.length>60||
     proof.sources.length>280||!proof.frames.length) throw Error('format');
  const records=new Map();
  for(const entry of proof.sources) {
    if(typeof entry.bytes!=='string'||entry.bytes.length>340000||!Array.isArray(entry.baseline)||
       entry.baseline.length>20) throw Error('size');
    const bytes=decode(entry.bytes);
    if(await sha(bytes)!==entry.sha256) throw Error('SHA-256');
    const actual=await analyze(bytes,entry.row,entry.windowStart,entry.baseline,entry);
    if(JSON.stringify(actual.normal)!==JSON.stringify(entry.normal)) throw Error('features');
    records.set(entry.sha256,actual);
  }
  for(const frame of proof.frames) {
    const actual=frame.inputs.map(item=>{
      const record=records.get(item.sha256);
      if(!record||record.id!==item.id||JSON.stringify(record.normal)!==JSON.stringify(item.normal))
        throw Error('input');
      return {id:record.id,normal:record.normal,sha256:record.sha256};
    });
    const output=generateBar(frame.before,actual);
    if(JSON.stringify(output.bar)!==JSON.stringify(frame.bar)) throw Error('score');
  }
  return proof.frames.length;
}
