// Interface sounds, computed on the fly: no audio files. Shared by the UI pages and the offscreen document.
// Note: [Hz, start s, length s, level]. Notes come from one C major pentatonic scale, so any mix of them agrees.
const NOTES = {
  tap: [[1047, 0, .05, .3]],
  change: [[784, 0, .12, .6], [1175, .05, .22, .5]],
  on: [[659, 0, .12, .7], [988, .055, .26, .7]],
  off: [[988, 0, .1, .55], [659, .055, .22, .6]],
  copy: [[1175, 0, .1, .6], [1568, .06, .28, .6]],
  fill: [[1047, 0, .16, .45], [1568, .05, .26, .35]],
  ask: [[659, 0, .22, .6], [880, .12, .42, .6]],
  save: [[523, 0, .3, .8], [659, .06, .34, .7], [784, .12, .42, .75], [1047, .19, .8, .9], [2093, .25, .6, .18]],
  undo: [[784, 0, .16, .6], [659, .07, .2, .6], [523, .14, .4, .7]],
  remove: [[392, 0, .16, .7], [262, .08, .34, .8]],
  unlock: [[392, 0, .3, .6], [523, .08, .36, .7], [784, .16, .5, .7], [1047, .25, .95, .8]],
  lock: [[784, 0, .14, .6], [523, .08, .18, .7], [392, .16, .4, .7]],
  error: [[208, 0, .16, .9], [185, .12, .3, .9]],
};
const THOCK = { on: 210, off: 160, change: 200, save: 175, remove: 110, lock: 120, unlock: 150 }; // a soft wooden knock under the notes
const rooms = new WeakMap();

// Short, bright room: decaying noise.
function room(ctx) {
  let r = rooms.get(ctx);
  if (r) return r;
  const len = Math.round(ctx.sampleRate * .7), ir = new AudioBuffer({ numberOfChannels: 2, length: len, sampleRate: ctx.sampleRate });
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 4;
  }
  r = new GainNode(ctx, { gain: .22 });
  r.connect(new ConvolverNode(ctx, { buffer: ir })).connect(ctx.destination);
  rooms.set(ctx, r);
  return r;
}

export const has = name => Object.hasOwn(NOTES, name);

export function play(ctx, name) {
  const wet = room(ctx), now = ctx.currentTime + .008;
  const voice = (from, to, t, len, level, attack = .003) => {
    const osc = new OscillatorNode(ctx, { frequency: from });
    const amp = new GainNode(ctx, { gain: 0 });
    if (to !== from) osc.frequency.setValueAtTime(from, t).exponentialRampToValueAtTime(to, t + len);
    amp.gain.setValueAtTime(0, t).linearRampToValueAtTime(level, t + attack).exponentialRampToValueAtTime(.0001, t + len);
    osc.connect(amp).connect(ctx.destination);
    amp.connect(wet);
    osc.start(t);
    osc.stop(t + len + .02);
  };
  for (const [hz, at, len, level] of NOTES[name]) {
    const t = now + at, v = level * .13;
    voice(hz, hz, t, len, v);                                        // marimba bar: fundamental,
    voice(hz * 3.93, hz * 3.93, t, Math.min(len, .07), v * .28, .001); // the short click of its overtone
    voice(hz * 1.004, hz * 1.004, t, len * .8, v * .35);             // and a slightly detuned twin for warmth
  }
  if (THOCK[name]) voice(THOCK[name] * 1.8, THOCK[name], now, .075, .16, .001);
}
