const MAX_DURATION = 1.0; // seconds

function createSound(src) {
  const audio = new Audio(src);
  audio.preload = 'auto';
  return audio;
}

function createSoundPool(src, size = 3) {
  const pool = Array.from({ length: size }, () => createSound(src));
  let index = 0;
  return {
    play() {
      const audio = pool[index];
      audio.currentTime = 0;
      audio.play().catch(() => {});
      // Cut off after MAX_DURATION
      setTimeout(() => {
        if (!audio.paused) {
          audio.pause();
          audio.currentTime = 0;
        }
      }, MAX_DURATION * 1000);
      index = (index + 1) % pool.length;
    }
  };
}

const sounds = {
  digit:    createSoundPool('assets/sounds/pikachu-pika.mp3', 4),
  operator: createSoundPool('assets/sounds/pika-pika.mp3', 2),
  equals:   createSoundPool('assets/sounds/pikachu-thunderbolt.mp3'),
  clear:    createSoundPool('assets/sounds/pikachu-cry.mp3'),
  error:    createSoundPool('assets/sounds/pikachu-laugh.mp3'),
};

export function playSound(type) {
  const sound = sounds[type];
  if (sound) sound.play();
}
