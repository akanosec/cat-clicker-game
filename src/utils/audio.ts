// --- Spin music ---------------------------------------------------------------
// click.m4a is exactly one 57.6 s cycle of the song, so it can repeat forever.
// It's played through the Web Audio API because, unlike <audio loop>, it loops
// with no gap.
//
// Browsers block sound until the player first clicks or presses a key, so the
// AudioContext is created on that first interaction. If music was requested
// before then (e.g. Auto Petter spinning the cat on page load), it starts as
// soon as the player interacts.

const MUSIC_URL = '/assets/sounds/click.m4a';
/** Exact length of one song cycle. Safari decodes a few ms of padding onto the
 *  end of the file, so loop at this point rather than at the end of the buffer. */
const MUSIC_LOOP_SECONDS = 57.6;

let context: AudioContext | null = null;
let musicBuffer: AudioBuffer | null = null;
let musicSource: AudioBufferSourceNode | null = null;
let musicWanted = false;

// Download now so it's ready by the first click; decoding needs the AudioContext.
const musicData: Promise<ArrayBuffer> = fetch(MUSIC_URL).then((r) => r.arrayBuffer());

function startMusicSource() {
  if (!context || !musicBuffer || musicSource) return;
  musicSource = context.createBufferSource();
  musicSource.buffer = musicBuffer;
  musicSource.loop = true;
  musicSource.loopEnd = Math.min(MUSIC_LOOP_SECONDS, musicBuffer.duration);
  musicSource.connect(context.destination);
  musicSource.start();
}

function unlockAudio() {
  if (context) return;
  context = new AudioContext();
  window.removeEventListener('pointerdown', unlockAudio);
  window.removeEventListener('keydown', unlockAudio);

  musicData
    .then((data) => context!.decodeAudioData(data))
    .then((buffer) => {
      musicBuffer = buffer;
      if (musicWanted) startMusicSource();
    })
    .catch((e) => console.warn('Could not load music:', e));
}
window.addEventListener('pointerdown', unlockAudio);
window.addEventListener('keydown', unlockAudio);

/** Starts the spin music from the beginning, unless it's already playing. */
export function startClickLoop() {
  musicWanted = true;
  startMusicSource();
}

export function stopClickLoop() {
  musicWanted = false;
  musicSource?.stop();
  musicSource?.disconnect();
  musicSource = null;
}

// --- Purr (one-shot sound on buying an upgrade) ------------------------------

const purrSound = new Audio('/assets/sounds/purr.mp3');

export function playPurr() {
  purrSound.currentTime = 0;
  purrSound.play().catch((e) => console.warn('Could not play purr:', e));
}
