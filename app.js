// Demo videos in project cards: hover plays (mouse), click / Enter toggles (touch, keyboard).
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-video]').forEach((box) => {
  const video = box.querySelector('video');
  const play = () => video.play().catch(() => {});
  const toggle = () => (video.paused ? play() : video.pause());

  box.tabIndex = 0;
  box.setAttribute('role', 'button');
  box.setAttribute('aria-label', 'Play or pause demo video');

  box.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && !reduceMotion.matches) play();
  });
  box.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    video.pause();
    video.currentTime = 0;
  });
  box.addEventListener('click', toggle);
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
  video.addEventListener('play', () => box.classList.add('playing'));
  video.addEventListener('pause', () => box.classList.remove('playing'));
});
