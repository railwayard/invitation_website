const gate = document.querySelector('#gate');
const video = document.querySelector('#opening');
const openButton = document.querySelector('#open');
const invitation = document.querySelector('#invitation');
const firstCard = invitation.querySelector('.first .art');
const scenery = document.querySelector('.scenery');
const flowers = document.querySelector('.falling');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let opened = false;
let opening = false;
let handingOff = false;
let playbackTimeout;
let handoffAnimations = [];
const shineTimeouts = new WeakMap();

document.documentElement.classList.add('locked');
invitation.inert = true;
gate.hidden = false;
history.scrollRestoration = 'manual';
window.scrollTo({ top: 0, behavior: 'instant' });

const firstFrameReady = Promise.allSettled([firstCard.decode(), scenery.decode()]);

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

  for (const card of document.querySelectorAll('.family, .location')) {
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

function finishOpening() {
  if (opened) return;
  opened = true;
  gate.remove();
  for (const animation of handoffAnimations) animation.cancel();
  invitation.inert = false;
  document.documentElement.classList.remove('locked');
  window.scrollTo({ top: 0, behavior: 'instant' });
  observeInvitation();
  if (!motion.matches) createFlowers();
  invitation.focus({ preventScroll: true });
}

async function showInvitation(completeFlip = false) {
  if (!opening || handingOff) return;
  handingOff = true;
  clearTimeout(playbackTimeout);
  video.pause();

  // Keep the last presented frame covering the page until the underlay is decoded.
  // Bound the wait so a failed or stalled image cannot trap visitors at the gate.
  let decodeTimeout;
  const timedOut = new Promise(resolve => {
    decodeTimeout = setTimeout(() => resolve(false), 4000);
  });
  const decoded = await Promise.race([
    firstFrameReady.then(results => results.every(result => result.status === 'fulfilled')),
    timedOut,
  ]);
  clearTimeout(decodeTimeout);
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (!decoded || motion.matches) {
    finishOpening();
    return;
  }

  const fadeDuration = 180;
  if (completeFlip) {
    const card = firstCard.getBoundingClientRect();
    const plate = video.getBoundingClientRect();
    const widthScale = plate.width / video.videoWidth;
    const heightScale = plate.height / video.videoHeight;
    const fit = getComputedStyle(video).objectFit;
    const filmHeight = video.videoHeight * (fit === 'cover'
      ? Math.max(widthScale, heightScale)
      : Math.min(widthScale, heightScale));
    const scale = filmHeight / card.height;
    const perspective = filmHeight * 2;
    const x = plate.left + plate.width / 2 - card.left - card.width / 2;
    const y = plate.top + plate.height / 2 - card.top - card.height / 2;
    const filmWidth = filmHeight * video.videoWidth / video.videoHeight;

    // Feather the portrait edges as the wider site comes into view.
    if (filmWidth < plate.width - 1) {
      video.style.maskImage = 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)';
      video.style.maskPosition = 'center';
      video.style.maskRepeat = 'no-repeat';
      handoffAnimations.push(video.animate(
        { maskSize: [`${filmWidth / .7}px 100%`, `${filmWidth}px 100%`] },
        { duration: fadeDuration, easing: 'ease-out', fill: 'forwards' },
      ));
    }

    // The last frame is edge-on. Start the live card on that axis and end
    // at its normal layout, using the same element throughout the reveal.
    handoffAnimations.push(firstCard.animate([
      {
        transform: `translate(${x}px, ${y}px) perspective(${perspective}px) scale(${scale}) rotateY(-89.5deg)`,
        offset: 0,
        easing: 'ease-in',
      },
      {
        transform: `translate(${x}px, ${y}px) perspective(${perspective}px) scale(${scale}) rotateY(-80deg)`,
        offset: .25,
        easing: 'cubic-bezier(.2, .7, .3, 1)',
      },
      { transform: 'none' },
    ], { duration: 620 }));
  }

  handoffAnimations.push(gate.animate({ opacity: [1, 0] }, {
    duration: fadeDuration,
    easing: 'ease-in-out',
    fill: 'forwards',
  }));
  await Promise.allSettled(handoffAnimations.map(animation => animation.finished));
  finishOpening();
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

video.addEventListener('ended', () => showInvitation(true));
video.addEventListener('error', () => showInvitation());
motion.addEventListener('change', () => {
  if (motion.matches) {
    flowers.replaceChildren();
    if (handoffAnimations.length) finishOpening();
    else showInvitation();
  } else if (opened) {
    createFlowers();
  }
});
