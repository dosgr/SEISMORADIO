// SPDX-License-Identifier: AGPL-3.0-only
import {createState,generateBar,VERSION} from './score.js';

const bankURL=new URL('../assets/bank/',import.meta.url);
const mix={
  piano:[.23,-.19,.47,.12],harp:[.19,.28,.65,.09],strings:[.095,.12,.58,.35],
  cello:[.20,-.26,.42,.19],violin:[.15,.35,.50,.13],horn:[.17,-.12,.51,.14],
  pizzicato:[.16,-.20,.29,.12],timpani:[.30,.06,.36,.25],drums:[.27,0,.13,.09],
  air:[.125,0,.67,1.30],orbit:[.12,0,.60,.92],bass:[.27,0,.10,.032],
  pluck:[.17,.08,.51,.014],echo:[.101,0,.62,.016],glass:[.14,.28,.65,.045],
};
const conf={
  ambient:['piano','harp','strings'],symphony:['horn','violin','strings','cello','pizzicato','timpani','harp'],
  space:['drums','harp','piano'],
};

export class EarthAudio {
  constructor(onChange) {
    this.onChange=onChange;
    this.rows=[];this.produced=[];this.activity=[];
    this.bank=new Map();this.layers=new Set();
    this.channel='ambient';this.volume=.7;this.muted=false;this.bufferSeconds=150;
    this.playing=false;this.token=0;this.initialSeed=crypto.getRandomValues(new Uint32Array(1))[0];
    this.quality='samples';this.savedWindow=48;
  }
  async prepare() {
    if(this.context) {await this.context.resume();return;}
    const Audio=window.AudioContext||window.webkitAudioContext;
    this.context=new Audio({latencyHint:'playback'});
    const context=this.context;
    this.input=context.createGain();this.input.gain.value=.86;
    this.volumeNode=context.createGain();
    this.analyzer=context.createAnalyser();
    this.analyzer.fftSize=256;this.analyzer.smoothingTimeConstant=.82;
    this.room=context.createConvolver();this.room.buffer=this.impulse();
    const wet=context.createGain();wet.gain.value=.42;
    this.room.connect(wet).connect(this.input);
    const high=context.createBiquadFilter();high.type='highpass';high.frequency.value=26;high.Q.value=.7;
    this.input.connect(high);
    this.volumeNode.connect(this.analyzer).connect(context.destination);
    this.setVolume(this.volume,this.muted);
    await context.resume();
    try {
      await context.audioWorklet.addModule(new URL('master-worklet.js',import.meta.url));
      const worklet=new AudioWorkletNode(context,'earth-master',{outputChannelCount:[2]});
      high.connect(worklet).connect(this.volumeNode);
      worklet.port.onmessage=()=>this.tick();
    } catch {
      const limiter=context.createDynamicsCompressor();
      limiter.threshold.value=-10;limiter.ratio.value=8;
      high.connect(limiter).connect(this.volumeNode);
    }
    this.timer=setInterval(()=>this.tick(),200);
  }
  impulse() {
    const c=this.context, len=Math.floor(c.sampleRate*2.7), buffer=c.createBuffer(2,len,c.sampleRate);
    for(let channel=0;channel<2;channel++) {
      const output=buffer.getChannelData(channel);
      let seed=38155+channel*121, low=0;
      for(let i=0;i<len;i++) {
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        low+=(seed/2147483648-1-low)*.40;
        const t=i/c.sampleRate;
        output[i]=low*Math.exp(-t*3)*Math.min(t/.11,1)*.025;
      }
      const offsets=channel?[.033,.056,.091,.143]:[.028,.049,.079,.114];
      offsets.forEach((time,i)=>output[Math.round(time*c.sampleRate)]+=.58/(i+1));
    }
    return buffer;
  }
  async loadBank(channel) {
    try {
      this.indexPromise??=fetch(new URL('index.json',bankURL)).then(response=>{
        if(!response.ok) throw Error('bank');
        return response.json();
      });
      const patches=await this.indexPromise;
      const queue=conf[channel].flatMap(instrument=>
        this.bank.has(instrument)?[]:patches[instrument].map(sample=>({instrument,sample})));
      const results=new Map();
      async function load(self) {
        while(queue.length) {
          const {sample,instrument}=queue.shift();
          const response=await fetch(new URL(sample.file,bankURL));
          if(!response.ok) throw Error(sample.file);
          const buffer=await self.context.decodeAudioData(await response.arrayBuffer());
          const list=results.get(instrument)||[];
          list.push({...sample,buffer});
          results.set(instrument,list);
        }
      }
      await Promise.all(Array.from({length:5},()=>load(this)));
      for(const [instrument,values] of results) this.bank.set(instrument,values.sort((a,b)=>a.root-b.root));
      this.quality='samples';
    } catch {
      this.indexPromise=null;this.quality='synthetic';
    }
  }
  setVolume(volume,muted) {
    this.volume=volume; this.muted=muted;
    if(this.context) this.volumeNode.gain.setTargetAtTime(muted?0:volume**1.5,this.context.currentTime,.065);
  }
  setChannel(channel) {
    if(this.channel===channel) return;
    this.channel=channel;
    if(this.playing) this.start(channel);
  }
  setRows(rows) {
    const signature=rows.map(row=>row.sha256).join(',');
    if(signature===this.signature) return;
    this.signature=signature;this.rows=rows;
    if(this.layer) {
      this.queue=[]; // The generated reserve is uncommitted. Keep audible notes and committed musical state.
      this.fill();
    }
  }
  async start(channel=this.channel) {
    const token=++this.token;
    this.channel=channel;
    this.playing=true;
    this.onChange('loadingAudio');
    await this.prepare();
    await this.loadBank(channel);
    if(token!==this.token||!this.playing) return;
    this.transition();
    this.onChange(this.rows.length?'playing':'waitingData');
    this.tick();
  }
  transition(fade=.95, preserve=true) {
    const now=this.context.currentTime;
    if(this.layer) this.release(this.layer,fade);
    const layer={dry:this.context.createGain(),wet:this.context.createGain(),nodes:new Set()};
    for(const [node,target] of [[layer.dry,this.input],[layer.wet,this.room]]) {
      node.gain.value=.001;node.gain.setTargetAtTime(1,now,.45);node.connect(target);
    }
    this.layer=layer;this.layers.add(layer);
    this.queue=[];this.next=now+.10;
    const seed=this.state?.seed??this.initialSeed;
    if(!preserve||this.state?.channel!==this.channel)this.state=createState(seed,this.channel);
  }
  release(layer,fade=.25) {
    const stop=this.context.currentTime+fade;
    for(const node of [layer.dry,layer.wet]) node.gain.setTargetAtTime(0,this.context.currentTime,fade*.18);
    for(const node of layer.nodes) {try{node.stop(stop+.05);}catch{}}
    setTimeout(()=>{
      layer.dry.disconnect();layer.wet.disconnect();this.layers.delete(layer);
    },Math.round((fade+.2)*1000));
  }
  clearForMode() {
    this.setRows([]);this.activity=[];
    if(this.layer&&this.playing) {this.transition(.28,false);this.onChange('waitingData');}
  }
  pause() {
    ++this.token;this.playing=false;
    if(this.layer){this.release(this.layer);this.layer=null;}
    this.activity=[];this.queue=[];this.onChange('paused');
  }
  fill() {
    if(!this.rows.length||!this.state||!this.layer) return;
    const queue=this.queue;
    let state=queue.at(-1)?.after||this.state;
    let time=queue.at(-1)?.end??this.next;
    while(time-this.next<this.bufferSeconds&&queue.length<130) {
      const inputs=this.rows.map(({id,normal,sha256})=>({id,normal,sha256}));
      const result=generateBar(state,inputs);
      const next=time+result.bar.duration;
      queue.push({before:state,after:result.state,bar:result.bar,inputs,start:time,end:next,records:this.rows});
      state=result.state;time=next;
    }
  }
  tick() {
    if(!this.layer||!this.playing||!this.rows.length) return;
    const now=this.context.currentTime;
    if(this.next<now-.06) {this.next=now+.08;this.queue=[];}
    this.fill();
    const horizon=document.hidden?24:4.7;
    while(this.queue.length&&this.queue[0].start<now+horizon) {
      const frame=this.queue.shift();
      for(const note of frame.bar.notes) this.note(note,frame.start,this.layer);
      this.produced.push(frame);
      if(this.produced.length>this.savedWindow) this.produced.shift();
      this.state=frame.after;this.next=frame.end;
    }
    this.fill();
    this.activity=this.activity.filter(item=>item.t>now-1.6);
  }
  note(note,start,layer) {
    const c=this.context,t=Math.max(c.currentTime+.002,start+note.time);
    const [gain,pan,send,attack]=mix[note.instrument];
    const end=t+note.duration;
    const voice=c.createGain(), position=c.createStereoPanner();
    const amount=gain*(note.velocity/100)**1.85;
    const release=['strings','cello','violin','horn','air','orbit'].includes(note.instrument)?1.35:.46;
    voice.gain.setValueAtTime(.0001,t);
    voice.gain.exponentialRampToValueAtTime(Math.max(.0002,amount),t+Math.min(attack,note.duration*.8));
    if(['pluck','echo','glass'].includes(note.instrument)) voice.gain.setTargetAtTime(amount*.27,t+.09,.19);
    voice.gain.setTargetAtTime(.0001,end,release*.21);
    position.pan.value=note.pan??pan;
    voice.connect(position).connect(layer.dry);
    const wet=c.createGain();wet.gain.value=send;
    position.connect(wet).connect(layer.wet);
    const roots=this.bank.get(note.instrument);
    const active=[];
    if(roots?.length) {
      const nearest=roots.reduce((a,b)=>Math.abs(a.root-note.pitch)<=Math.abs(b.root-note.pitch)?a:b);
      const source=c.createBufferSource();
      source.buffer=nearest.buffer;
      source.playbackRate.value=note.instrument==='drums'?1:2**((note.pitch-nearest.root)/12);
      if(nearest.loopStart) {source.loop=true;source.loopStart=nearest.loopStart;source.loopEnd=nearest.loopEnd;}
      source.connect(voice);active.push(source);
    } else {
      const frequency=440*2**((note.pitch-69)/12);
      const synth=['air','orbit','strings','cello','violin','horn'].includes(note.instrument);
      const components=synth?[[1,.64,-3],[1,.45,4],[2,.19,-1],[3,.08,2]]
        :note.instrument==='bass'?[[1,.78,0],[2,.23,0],[3,.09,0]]:[[1,.85,0],[2,.25,0],[4.01,.07,0]];
      for(const [ratio,amp,detune] of components) {
        const osc=c.createOscillator(), amplitude=c.createGain();
        osc.frequency.value=frequency*ratio;osc.detune.value=detune;amplitude.gain.value=amp;
        osc.connect(amplitude).connect(voice);active.push(osc);
      }
    }
    let count=active.length;
    for(const source of active) {
      source.onended=()=>{
        layer.nodes.delete(source);source.disconnect();
        if(--count===0){voice.disconnect();position.disconnect();wet.disconnect();}
      };
      layer.nodes.add(source);source.start(t);source.stop(end+release*1.1);
    }
    this.activity.push({id:note.station,t,velocity:note.velocity});
  }
  proof() {
    const sources=new Map();
    const frames=this.produced.map(frame=>{
      for(const item of frame.records) sources.set(item.sha256,item);
      return {before:frame.before,inputs:frame.inputs,bar:frame.bar};
    });
    return {format:'SEISMORADIO evidence v1',algorithm:VERSION,seed:this.initialSeed,
      generated:new Date().toISOString(),frames,sources:[...sources.values()]};
  }
}
