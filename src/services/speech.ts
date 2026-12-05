/**
 * Speech synthesis helper for Mandarin Chinese (zh-CN).
 * Supports normal (0.95x) and slow learner speed (0.65x), plus optional custom audio URLs.
 */
let activeAudio: HTMLAudioElement | null = null;

export function speakChinese(text: string, options?: { slow?: boolean; audioUrl?: string }): void {
  if (typeof window === 'undefined') return;

  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }

  if (options?.audioUrl) {
    const audio = new Audio(options.audioUrl);
    audio.playbackRate = options.slow ? 0.72 : 1.0;
    activeAudio = audio;
    audio.play().catch(() => {
      speakWithWebSpeech(text, options.slow);
    });
    return;
  }

  speakWithWebSpeech(text, options?.slow);
}

function speakWithWebSpeech(text: string, slow?: boolean): void {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = slow ? 0.62 : 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const zhVoice =
      voices.find((v) => v.lang === 'zh-CN' && /Tingting|Meijia|Google|Microsoft/i.test(v.name)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op if speech synthesis is blocked
  }
}
