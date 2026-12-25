window.IRIS = window.IRIS || {};

(function () {
  class SteppeSoundscape {
    constructor() {
      this.audioCtx = null;
      this.isPlaying = false;
      this.masterGain = null;
      this.windGain = null;
      this.droneGain = null;
      this.osc1 = null;
      this.osc2 = null;
      this.noiseNode = null;
    }

    init() {
      if (this.audioCtx) return;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      this.audioCtx = new AudioContextClass();

      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      this.masterGain.connect(this.audioCtx.destination);
    }

    play() {
      this.init();
      if (!this.audioCtx || !this.masterGain) return;
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      if (this.isPlaying) return;

      const ctx = this.audioCtx;
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);

      this.windGain = ctx.createGain();
      this.windGain.gain.setValueAtTime(0.4, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      whiteNoise.start();
      this.noiseNode = whiteNoise;

      this.osc1 = ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc1.frequency.setValueAtTime(73.42, ctx.currentTime);

      this.osc2 = ctx.createOscillator();
      this.osc2.type = 'sine';
      this.osc2.frequency.setValueAtTime(146.83, ctx.currentTime);

      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'bandpass';
      droneFilter.frequency.setValueAtTime(220, ctx.currentTime);
      droneFilter.Q.setValueAtTime(3, ctx.currentTime);

      this.droneGain = ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.12, ctx.currentTime);

      this.osc1.connect(droneFilter);
      this.osc2.connect(droneFilter);
      droneFilter.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);

      this.osc1.start();
      this.osc2.start();

      this.isPlaying = true;
    }

    stop() {
      if (!this.isPlaying) return;
      try {
        if (this.noiseNode) this.noiseNode.stop();
        if (this.osc1) {
          this.osc1.stop();
          this.osc1.disconnect();
        }
        if (this.osc2) {
          this.osc2.stop();
          this.osc2.disconnect();
        }
        if (this.windGain) this.windGain.disconnect();
        if (this.droneGain) this.droneGain.disconnect();
      } catch (err) {
        // ignore already stopped
      }
      this.isPlaying = false;
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
        return false;
      }
      this.play();
      return true;
    }
  }

  window.IRIS.soundscape = new SteppeSoundscape();
})();
