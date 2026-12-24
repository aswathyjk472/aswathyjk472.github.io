const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lastGrainTime = 0;

document.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch' || reducedMotion.matches || event.timeStamp - lastGrainTime < 40) return;
  lastGrainTime = event.timeStamp;

  for (let i = 0; i < 3; i++) {
    const grain = document.createElement('span');
    grain.className = 'pointer-grain';
    grain.setAttribute('aria-hidden', 'true');
    grain.style.left = `${event.clientX + (Math.random() - 0.5) * 12}px`;
    grain.style.top = `${event.clientY + (Math.random() - 0.5) * 12}px`;
    grain.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 35}px`);
    grain.style.setProperty('--drift-y', `${15 + Math.random() * 30}px`);
    grain.addEventListener('animationend', () => grain.remove(), { once: true });
    document.body.append(grain);
  }
});
