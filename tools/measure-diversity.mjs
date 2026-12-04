// SPDX-License-Identifier: AGPL-3.0-only
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {createHash} from 'node:crypto';
import {archiveAt,corpus,seed} from './measurement-corpus.mjs';
import * as old from '../src/phrase-score-2.0.1.mjs';
import * as current from '../src/phrase-score.mjs';
import {scales,modalBends,brightModes,channelVoices} from '../src/music-forms.mjs';

const snapshots=await corpus();
function fingerprint(frame,tonic){
  // Ignore timestamps between pieces, dynamics, global transposition, and tiny humanization offsets.
  let start=0;
  let index=0;
  const normalized=frame.notes.map(note=>{
    while(index<frame.plan.length-1&&note.time>=start+frame.plan[index].duration-1e-4){
      start+=frame.plan[index].duration;
      index++;
    }
    const bar=frame.plan[index];
    return [note.instrument,note.pitch-tonic,index,Math.round((note.time-start)/bar.duration*20),
      Math.round(note.duration/bar.duration*12)];
  });
  return JSON.stringify(normalized);
}
const digest=items=>createHash('sha256').update(items.join('/')).digest('hex');

function run(engine,channel,hours) {
  let state=engine.createState(seed,channel),time=0,active,previousEnd=0,maxScoreGap=0,forms=0;
  let min=Infinity,max=0,minRepeat=null,full24=null,major=0,bright=0,peakMemory=0;
  const styleSet=new Set(),modes=new Set(),tonics=new Set(),meters=new Set(),moods=new Set();
  const structures=new Map(), rendered=new Set(), previousRecipe=new Map();
  const findings={modeCounts:{},styleCounts:{}};
  const started=performance.now(), cpu=process.cpuUsage();
  const summary=()=>({forms,verifiedDistinctCombinations:structures.size,scoreFingerprints:rendered.size,
    styles:[...styleSet].sort(),modes:[...modes].sort(),tonics:[...tonics].sort((a,b)=>a-b),meters:[...meters].sort(),moods:[...moods].sort(),
    majorPct:forms?+(100*major/forms).toFixed(2):0,brightPct:forms?+(100*bright/forms).toFixed(2):0,
    shortestSeconds:+min.toFixed(2),longestSeconds:+max.toFixed(2),minRepeatSeconds:minRepeat==null?null:+minRepeat.toFixed(2),
    maximumScoreGapMs:+(1000*maxScoreGap).toFixed(2),peakMemory});
  function complete() {
    forms++;
    min=Math.min(min,time-active.start);max=Math.max(max,time-active.start);
    styleSet.add(active.style);modes.add(active.mode);tonics.add(active.tonic);meters.add(active.meter);
    if(active.mood)moods.add(active.mood);
    findings.modeCounts[active.mode]=(findings.modeCounts[active.mode]??0)+1;
    findings.styleCounts[active.style]=(findings.styleCounts[active.style]??0)+1;
    major+=Number(active.mode==='major');bright+=Number(brightModes.has(active.mode));
    const key=active.repeatKey;
    if(previousRecipe.has(key)){
      const gap=active.start-previousRecipe.get(key);
      minRepeat=minRepeat===null?gap:Math.min(minRepeat,gap);
    }
    previousRecipe.set(key,active.start);
    const signature=digest([active.first,active.development??active.first,active.last]);
    // Credit a combination only if both its audible structure and its transposition-independent score are new.
    if(!structures.has(active.structure)&&!rendered.has(signature))structures.set(active.structure,signature);
    rendered.add(signature);
  }
  while(time<hours*3600){
    const rows=archiveAt(snapshots,time).rows;
    const generation=engine.generatePhrase(state,rows);
    state=generation.state;
    const phrase=generation.phrase;
    const newEngine=engine===current;
    const form=state.form;
    const tonic=phrase.tonic??channelVoices[channel].tonic;
    const meter=phrase.plan[0].beatGroups.join('+');
    if(!active||phrase.transitions.length){
      if(time>86400&&!full24)full24=summary();
      if(active)complete();
      const style=phrase.style??phrase.stage;
      const rhythm=phrase.rhythm??meter;
      const first=fingerprint(phrase,tonic);
      const palette=[scales[phrase.mode],modalBends[phrase.mode]??null];
      const structure=JSON.stringify([style,palette,rhythm,form.progression,form.cadence,form.texture,form.lead,form.color]);
      active={start:time,style,mood:phrase.mood,mode:phrase.mode,tonic,meter,first,structure,
        repeatKey:[style,phrase.mode,rhythm].join('|'),last:first};
    }
    if(newEngine&&state.bar===Math.ceil(form.bars/8)*4)active.development=fingerprint(phrase,tonic);
    if(state.bar===form.bars)active.last=fingerprint(phrase,tonic);
    const gaps=phrase.notes;
    for(const note of gaps){
      const offset=time+note.time;
      maxScoreGap=Math.max(maxScoreGap,offset-previousEnd);
      previousEnd=Math.max(previousEnd,offset+note.duration);
    }
    peakMemory=Math.max(peakMemory,state.memory?.length??0);
    time+=phrase.duration;
  }
  if(active&&state.bar===state.form.bars&&time<=hours*3600)complete();
  const cpuTime=process.cpuUsage(cpu);
  return {...summary(),first24h:full24??summary(),wallMs:Math.round(performance.now()-started),
    cpuMs:Math.round((cpuTime.user+cpuTime.system)/1000),...findings};
}

const channels={};
for(const channel of current.channels){
  const before=run(old,channel,24);
  const after=run(current,channel,12*24);
  channels[channel]={before,after};
  console.log(channel,'24h',before.verifiedDistinctCombinations,after.first24h.verifiedDistinctCombinations,
    '12d',after.verifiedDistinctCombinations,'min repeat',after.minRepeatSeconds,'major',after.majorPct,'CPU',after.cpuMs);
}
await writeFile(new URL('../docs/DIVERSITY-2.0.2.json',import.meta.url),JSON.stringify({
  source:'Verified archived miniSEED, including quiet and elevated Samos observations',
  testClock:'accelerated musical time',seed,peakRSSKiB:process.resourceUsage().maxRSS,channels,
},null,2)+'\n');
for(const [channel,{before,after}] of Object.entries(channels)){
  assert.ok(after.verifiedDistinctCombinations>=1000,channel+' emitted too few distinct combinations');
  assert.ok(after.first24h.verifiedDistinctCombinations>before.verifiedDistinctCombinations,channel);
  assert.ok(after.shortestSeconds>=180&&after.longestSeconds<=300,channel);
  assert.ok(after.minRepeatSeconds===null||after.minRepeatSeconds>=7200-.01,channel);
  assert.ok(after.majorPct<25&&after.peakMemory<=41,channel);
}
