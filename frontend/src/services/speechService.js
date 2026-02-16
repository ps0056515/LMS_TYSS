class SpeechService {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.voice = null;
    this.initVoices();
  }

  initVoices() {
    const loadVoices = () => {
      const voices = this.synthesis.getVoices();
      this.voice =
        voices.find((v) => v.name.includes('Google US English')) ||
        voices.find((v) => v.lang === 'en-US') ||
        voices[0];
    };

    loadVoices();
    this.synthesis.onvoiceschanged = loadVoices;
  }

  speak(text, options = {}) {
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = this.voice;
    utterance.rate = options.rate ?? 0.95;
    utterance.pitch = options.pitch ?? 1.0;
    utterance.volume = options.volume ?? 1.0;

    if (options.onStart) utterance.onstart = options.onStart;
    if (options.onEnd) utterance.onend = options.onEnd;
    if (options.onError) utterance.onerror = options.onError;

    this.synthesis.speak(utterance);
  }

  stop() {
    this.synthesis.cancel();
  }

  isSpeaking() {
    return this.synthesis.speaking;
  }
}

export default new SpeechService();
