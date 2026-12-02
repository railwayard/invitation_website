const gate = document.querySelector('#gate');
const video = document.querySelector('#opening');
const openButton = document.querySelector('#open');
const invitation = document.querySelector('#invitation');
const flowers = document.querySelector('.falling');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let opened = false;
let opening = false;
let playbackTimeout;
const shineTimeouts = new WeakMap();

document.documentElement.classList.add('locked');
invitation.inert = true;
gate.hidden = false;

function createFlowers() {
  const petals = document.createDocumentFragment();

  for (let i = 0; i < 36; i += 1) {
    const petal = new Image();
    const duration = 15 + Math.random() * 17;
    const drift = 12 + Math.random() * 34;
    const angle = Math.random() * 360;

    petal.src = `assets/flower-${i % 8}.png`;
    petal.alt = '';
    petal.style.setProperty('--size', `${8 + Math.random() * 14}px`);
    petal.style.setProperty('--left', `${(i + Math.random()) * 100 / 36}%`);
    petal.style.setProperty('--drift', `${i < 18 ? drift : -drift}px`);
    petal.style.setProperty('--duration', `${duration}s`);
    petal.style.setProperty('--delay', `${-Math.random() * duration}s`);
    petal.style.setProperty('--start-angle', `${angle}deg`);
    petal.style.setProperty('--end-angle', `${angle + (i % 2 ? 1 : -1) * (100 + Math.random() * 230)}deg`);
    petals.append(petal);
  }

  flowers.append(petals);
}

function shine(card) {
  clearTimeout(shineTimeouts.get(card));
  card.classList.add('lit');
  shineTimeouts.set(card, setTimeout(() => card.classList.remove('lit'), 1050));
}

function observeInvitation() {
  const familyCards = document.querySelectorAll('.family');

  for (const card of familyCards) {
    card.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'touch') shine(card);
    }, { passive: true });
  }

  if (!('IntersectionObserver' in window)) return;

  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .06 });

  for (const section of document.querySelectorAll('[data-reveal]')) {
    // Keep anything already visible at opening visible through the crossfade.
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      section.classList.add('waiting');
      reveal.observe(section);
    }
  }

  const familyEntry = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) shine(entry.target);
    }
  }, { threshold: .3 });

  for (const card of familyCards) familyEntry.observe(card);
}

function showInvitation() {
  if (!opening || opened) return;

  opened = true;
  clearTimeout(playbackTimeout);
  video.pause();
  invitation.inert = false;
  document.documentElement.classList.remove('locked');
  window.scrollTo({ top: 0, behavior: 'instant' });
  observeInvitation();
  if (!motion.matches) createFlowers();
  invitation.focus({ preventScroll: true });

  gate.inert = true;
  gate.classList.add('leaving');
  if (motion.matches) {
    gate.remove();
  } else {
    setTimeout(() => gate.remove(), 700);
  }
}

openButton.addEventListener('click', async () => {
  if (opening) return;

  opening = true;
  openButton.hidden = true;
  if (motion.matches || video.error) {
    showInvitation();
    return;
  }

  playbackTimeout = setTimeout(showInvitation, 12000);
  video.muted = true;

  try {
    await video.play();
  } catch {
    showInvitation();
  }
});

video.addEventListener('ended', showInvitation);
video.addEventListener('error', showInvitation);
motion.addEventListener('change', () => {
  if (motion.matches) {
    flowers.replaceChildren();
    showInvitation();
  } else if (opened) {
    createFlowers();
  }
});
