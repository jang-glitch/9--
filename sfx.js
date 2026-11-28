// 효과음을 Web Audio API로 코드에서 만든다. 소리 파일은 쓰지 않는다.
const MASTER_VOLUME = 0.5;
const SILENT_GAIN = 0.0001;
const ATTACK_SECONDS = 0.005;

let context = null;
let master = null;
let paused = false;

function getContext() {
  if (!context) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = MASTER_VOLUME;
    master.connect(context.destination);
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function playTone({ type, from, to = from, start = 0, duration }) {
  if (paused) return;
  const ctx = getContext();
  if (!ctx) return;
  const startAt = ctx.currentTime + start;
  const endAt = startAt + duration;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, startAt);
  if (to !== from) oscillator.frequency.exponentialRampToValueAtTime(to, endAt);
  envelope.gain.setValueAtTime(SILENT_GAIN, startAt);
  envelope.gain.exponentialRampToValueAtTime(1, startAt + ATTACK_SECONDS);
  envelope.gain.exponentialRampToValueAtTime(SILENT_GAIN, endAt);
  oscillator.connect(envelope).connect(master);
  oscillator.start(startAt);
  oscillator.stop(endAt + 0.02);
}

// 재료 버튼: 0.1초 부드러운 클릭, 피치 고정
export function playClick() {
  playTone({ type: 'sine', from: 660, duration: 0.1 });
}

// 주문 성공: 0.3초 밝게 올라가는 두 음
export function playSuccess() {
  playTone({ type: 'triangle', from: 880, duration: 0.12 });
  playTone({ type: 'triangle', from: 1320, start: 0.1, duration: 0.2 });
}

// 순서 틀림: 0.3초 낮게 내려가며 꺼지는 소리
export function playMistake() {
  playTone({ type: 'triangle', from: 220, to: 90, duration: 0.3 });
}

// 원스토어 앱 pause·resume에 맞춰 효과음을 멈추고 다시 켠다.
export function setSfxPaused(value) {
  paused = value;
  if (!context) return;
  if (value) context.suspend();
  else context.resume();
}
