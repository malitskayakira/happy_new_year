import './style.css';

const pageTransition = typeof window === 'undefined' ? null : document.querySelector<HTMLElement>('[data-page-transition]');
const slidePageNames = new Set(['greeting.html', 'wishes.html', 'magic.html']);
const currentPageName = typeof window === 'undefined' ? '' : window.location.pathname.split('/').pop() ?? '';

if (typeof window !== 'undefined' && pageTransition && slidePageNames.has(currentPageName)) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heartPanels = Array.from(pageTransition.querySelectorAll<HTMLElement>('[data-transition-panel]'));
  let isTransitioning = false;
  let transitionType = '';
  const heartPalettes = [
    ['#ffe1e7', '#f27792', '#b72d51'],
    ['#ffd6eb', '#ee67a6', '#a92365'],
    ['#ffe1cf', '#f17b79', '#b83a48'],
    ['#f5d8ff', '#c678d5', '#713979'],
    ['#ffe3ef', '#ff9ebf', '#cd3b72'],
    ['#ffd7dc', '#d84761', '#8f2038'],
  ];
  const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

  try {
    transitionType = window.sessionStorage.getItem('snow-slide-transition') ?? '';
    window.sessionStorage.removeItem('snow-slide-transition');
  } catch {
    transitionType = '';
  }

  const populateTransitionHearts = () => {
    heartPanels.forEach((panel, panelIndex) => {
      const hearts = document.createElement('div');
      hearts.className = 'page-transition__hearts';

      const isMobileViewport = window.matchMedia('(max-width: 760px)').matches;
      const columns = isMobileViewport ? 4 : 6;
      const rows = isMobileViewport ? 6 : 12;

      for (let index = 0; index < columns * rows; index += 1) {
        const heart = document.createElement('span');
        const sizeScale = randomBetween(0.82, 1.52);
        const startRotation = randomBetween(-65, 65);
        const landingRotation = Math.random() < 0.62
          ? (Math.random() < 0.5 ? -1 : 1) * randomBetween(58, 112)
          : randomBetween(-28, 28);
        const midRotation = startRotation + randomBetween(-35, 35);
        const palette = heartPalettes[(index + Math.floor(Math.random() * heartPalettes.length) + panelIndex) % heartPalettes.length];
        const horizontalDrift = randomBetween(-14, 14);
        const animationDuration = randomBetween(0.95, 1.5);

        heart.className = 'page-transition__heart';
        heart.textContent = '♥';
        heart.style.setProperty('--heart-size', String(sizeScale));
        heart.style.setProperty('--heart-squash-x', String(sizeScale * 1.08));
        heart.style.setProperty('--heart-squash-y', String(sizeScale * 0.9));
        heart.style.setProperty('--heart-stretch-x', String(sizeScale * 0.94));
        heart.style.setProperty('--heart-stretch-y', String(sizeScale * 1.06));
        heart.style.setProperty('--heart-start-rotation', `${startRotation}deg`);
        heart.style.setProperty('--heart-mid-rotation', `${midRotation}deg`);
        heart.style.setProperty('--heart-rotation', `${landingRotation}deg`);
        heart.style.setProperty('--heart-bounce-rotation', `${landingRotation + randomBetween(-12, 12)}deg`);
        heart.style.setProperty('--heart-drift-x', `${horizontalDrift}vw`);
        heart.style.setProperty('--heart-mid-drift-x', `${horizontalDrift * 0.42}vw`);
        heart.style.setProperty('--heart-duration', `${animationDuration}s`);
        heart.style.setProperty('--heart-delay', `${randomBetween(0, 5.85)}s`);
        heart.style.setProperty('--heart-highlight', palette[0]);
        heart.style.setProperty('--heart-color', palette[1]);
        heart.style.setProperty('--heart-shadow', palette[2]);
        hearts.append(heart);
      }

      panel.append(hearts);
      const firstHeart = hearts.firstElementChild;
      if (!firstHeart) return;

      const fontSize = Number.parseFloat(window.getComputedStyle(firstHeart).fontSize);
      const maxHeartHalfSize = fontSize * 1.52 * 0.7;
      const horizontalInset = Math.min(49, (maxHeartHalfSize / panel.clientWidth) * 100);
      const verticalInset = Math.min(49, (maxHeartHalfSize / panel.clientHeight) * 100);
      const horizontalStart = panelIndex === 0 ? horizontalInset : 0;
      const horizontalEnd = panelIndex === 0 ? 100 : 100 - horizontalInset;
      const horizontalStep = (horizontalEnd - horizontalStart) / (columns - 1);
      const verticalStep = (100 - verticalInset * 2) / (rows - 1);

      for (let index = 0; index < columns * rows; index += 1) {
        const row = Math.floor(index / columns);
        const column = index % columns;
        const targetX = Math.min(horizontalEnd, Math.max(horizontalStart, horizontalStart + column * horizontalStep + randomBetween(-horizontalStep * 0.2, horizontalStep * 0.2)));
        const targetY = Math.min(100 - verticalInset, Math.max(verticalInset, 100 - verticalInset - row * verticalStep + randomBetween(-verticalStep * 0.2, verticalStep * 0.2)));
        const heart = hearts.children[index] as HTMLElement;
        heart.style.setProperty('--heart-x', `${targetX}%`);
        heart.style.setProperty('--heart-y', `${targetY}%`);
      }
    });
  };

  if (transitionType && !reducedMotion) {
    if (transitionType === 'hearts' && currentPageName === 'wishes.html' && heartPanels.length === 2) {
      populateTransitionHearts();
      pageTransition.classList.add('page-transition--hearts-entering');
      window.setTimeout(() => pageTransition.classList.remove('page-transition--hearts-entering'), 1450);
    } else if (transitionType === 'entering') {
      pageTransition.classList.add('page-snow-transition--entering');
    }
  }

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link || link.target && link.target !== '_self' || link.hasAttribute('download')) return;

    const destination = new URL(link.href, window.location.href);
    const destinationName = destination.pathname.split('/').pop() ?? '';
    if (destination.origin !== window.location.origin || !slidePageNames.has(destinationName) || destination.pathname === window.location.pathname) return;
    const useHeartTransition = currentPageName === 'greeting.html' && destinationName === 'wishes.html' && heartPanels.length === 2;

    event.preventDefault();
    if (isTransitioning) return;
    isTransitioning = true;

    try {
      window.sessionStorage.setItem('snow-slide-transition', useHeartTransition ? 'hearts' : 'entering');
    } catch {
      // Continue with the exit transition when session storage is unavailable.
    }

    if (reducedMotion) {
      window.location.assign(destination.href);
      return;
    }

    if (useHeartTransition) {
      populateTransitionHearts();
      pageTransition.classList.add('page-transition--hearts-leaving');
      window.setTimeout(() => window.location.assign(destination.href), 8000);
      return;
    }

    pageTransition.classList.add('page-snow-transition--leaving');
    window.setTimeout(() => window.location.assign(destination.href), 850);
  });
}

if (document.body.dataset.page === 'home') {
  window.history.scrollRestoration = 'manual';
  window.addEventListener('pageshow', () => {
    window.requestAnimationFrame(() => window.scrollTo(0, 0));
  });
}

const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;

document.querySelectorAll<HTMLElement>('[data-current-year]').forEach((element) => {
  element.textContent = String(currentYear);
});

document.querySelectorAll<HTMLElement>('[data-new-year-year]').forEach((element) => {
  element.textContent = String(nextYear);
});

const passwordForm = document.querySelector<HTMLFormElement>('[data-password-form]');
const passwordInput = document.querySelector<HTMLInputElement>('[data-password-input]');
const passwordError = document.querySelector<HTMLElement>('[data-password-error]');
const pinCells = Array.from(document.querySelectorAll<HTMLElement>('[data-pin-cell]'));
const passwordKeypad = document.querySelector<HTMLElement>('.password-form__keypad');

const renderPin = () => {
  pinCells.forEach((cell, index) => {
    const digit = passwordInput?.value[index] ?? '';
    cell.textContent = digit;
    cell.classList.toggle('password-form__pin-cell--filled', digit !== '');
  });
};

const checkPassword = () => {
  if (!passwordInput || !passwordError) return;

  if (passwordInput.value === '2709') {
    window.location.assign('success.html');
    return;
  }

  passwordError.textContent = 'Oops, incorrect((( Try again';
  passwordError.hidden = false;
  passwordInput.value = '';
  renderPin();
  passwordInput.focus();
};

passwordInput?.addEventListener('input', () => {
  passwordInput.value = passwordInput.value.replace(/\D/g, '').slice(0, 4);
  renderPin();
  if (passwordError) passwordError.hidden = true;
  if (passwordInput.value.length === 4) checkPassword();
});

passwordKeypad?.addEventListener('click', (event) => {
  if (!passwordInput) return;

  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-pin-digit], [data-pin-backspace], [data-pin-clear]');
  if (!button) return;

  if (button.hasAttribute('data-pin-digit') && passwordInput.value.length < 4) {
    passwordInput.value += button.dataset.pinDigit;
  } else if (button.hasAttribute('data-pin-backspace')) {
    passwordInput.value = passwordInput.value.slice(0, -1);
  } else if (button.hasAttribute('data-pin-clear')) {
    passwordInput.value = '';
  }

  passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
});

passwordForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  checkPassword();
});

const winterCountdown = document.querySelector<HTMLElement>('.winter-countdown');
const runningRabbit = document.querySelector<SVGGElement>('.winter-countdown__rabbit');
const winterMessage = document.querySelector<HTMLElement>('.winter-countdown__message');
const winterMessageText = document.querySelector<HTMLElement>('[data-winter-message-text]');
const winterMessageSizer = document.querySelector<HTMLElement>('.winter-countdown__message-sizer');
const winterContinueLink = document.querySelector<HTMLAnchorElement>('[data-winter-continue]');

if (document.body.dataset.page === 'success' && winterCountdown && runningRabbit && winterMessage && winterMessageText && winterMessageSizer && winterContinueLink) {
  let hasNavigated = false;
  let isLeaving = false;
  const navigateToGreeting = () => {
    if (hasNavigated) return;

    hasNavigated = true;
    window.location.assign('greeting.html');
  };

  const continueToGreeting = (event: MouseEvent) => {
    event.preventDefault();
    if (isLeaving) return;

    isLeaving = true;
    winterContinueLink.setAttribute('aria-disabled', 'true');
    winterCountdown.classList.add('winter-countdown--snow-bury');
    const transitionDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2700;
    window.setTimeout(navigateToGreeting, transitionDelay);
  };

  winterContinueLink.addEventListener('click', continueToGreeting);

  const fullMessage = winterMessageSizer.textContent?.trim() ?? '';
  const typeMessage = (characterIndex = 0) => {
    winterMessageText.textContent = fullMessage.slice(0, characterIndex + 1);

    if (characterIndex + 1 < fullMessage.length) {
      window.setTimeout(() => typeMessage(characterIndex + 1), 22);
      return;
    }

    winterCountdown.classList.add('winter-countdown--message-complete');
    winterContinueLink.removeAttribute('aria-hidden');
    winterContinueLink.removeAttribute('tabindex');
  };

  winterMessageText.textContent = '';
  winterCountdown.classList.add('winter-countdown--loading');
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--vortex'), 700);
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--rabbit-running'), 850);
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--finale'), 8000);
  window.setTimeout(() => {
    winterCountdown.classList.add('winter-countdown--message-visible');
    winterMessage.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => typeMessage(), 650);
  }, 9200);
}

const wishes = [
  'May the new year bring you people you can be yourself with.',
  'May you have the courage to dream and time for everything that truly matters.',
  'May every day bring at least one little joy.',
  'May every change lead you somewhere brighter.',
  'May your home be cozy, your heart at peace, and the days ahead full of possibility.',
  'May all the good you give to the world come back to you twice over.',
];

const wishButton = document.querySelector<HTMLButtonElement>('[data-wish-button]');
const wishText = document.querySelector<HTMLElement>('[data-wish]');

wishButton?.addEventListener('click', () => {
  if (!wishText) return;

  const currentWish = wishText.textContent;
  const otherWishes = wishes.filter((wish) => wish !== currentWish);
  const nextWish = otherWishes[Math.floor(Math.random() * otherWishes.length)];
  wishText.classList.add('wish-card__text--changing');

  window.setTimeout(() => {
    wishText.textContent = nextWish;
    wishText.classList.remove('wish-card__text--changing');
  }, 160);
});

const book = document.querySelector<HTMLElement>('[data-book]');
const bookButton = document.querySelector<HTMLButtonElement>('[data-book-button]');
const bookSpread = document.querySelector<HTMLElement>('[data-book-spread]');
const bookPrompt = document.querySelector<HTMLElement>('[data-book-prompt]');
const bookStatus = document.querySelector<HTMLElement>('[data-book-status]');
const bookPages = Array.from(document.querySelectorAll<HTMLElement>('[data-book-page]'));
let currentBookPage = -1;

bookButton?.addEventListener('click', () => {
  if (!book || !bookSpread || bookPages.length === 0) return;

  const isOpen = bookButton.getAttribute('aria-expanded') === 'true';
  if (!isOpen) {
    currentBookPage = 0;
    book.classList.add('dedication-book--open');
    bookSpread.hidden = false;
    if (bookPrompt) bookPrompt.hidden = true;
  } else if (currentBookPage < bookPages.length - 1) {
    currentBookPage += 1;
  } else {
    currentBookPage = -1;
    book.classList.remove('dedication-book--open');
    bookSpread.hidden = true;
    bookPages.forEach((page) => {
      page.hidden = true;
      page.classList.remove('dedication-book__page--current');
    });
    if (bookPrompt) bookPrompt.hidden = false;
    bookButton.setAttribute('aria-expanded', 'false');
    bookButton.setAttribute('aria-label', 'Open the book dedicated to you');
    if (bookStatus) bookStatus.textContent = 'The book is closed. Tap to read it again.';
    return;
  }

  bookPages.forEach((page, index) => {
    const isCurrentPage = index === currentBookPage;
    page.hidden = !isCurrentPage;
    page.classList.toggle('dedication-book__page--current', isCurrentPage);
  });
  bookButton.setAttribute('aria-expanded', 'true');
  bookButton.setAttribute(
    'aria-label',
    currentBookPage === bookPages.length - 1
      ? 'Close the book'
      : `Turn to page ${currentBookPage + 2} of ${bookPages.length}`,
  );
  if (bookStatus) {
    bookStatus.textContent = `Page ${currentBookPage + 1} of ${bookPages.length}: ${bookPages[currentBookPage].textContent?.trim()}`;
  }
});

const gift = document.querySelector<HTMLElement>('[data-gift]');
const giftButton = document.querySelector<HTMLButtonElement>('[data-gift-button]');
const giftHint = document.querySelector<HTMLElement>('[data-gift-hint]');
const giftNextPrompt = document.querySelector<HTMLElement>('[data-gift-next-prompt]');
const giftReveal = document.querySelector<HTMLElement>('[data-gift-reveal]');
const giftLetterButton = document.querySelector<HTMLButtonElement>('[data-gift-letter]');
const giftLottery = document.querySelector<HTMLElement>('[data-lottery]');
const giftFinale = document.querySelector<HTMLElement>('[data-gift-finale]');
const lotteryAttempts = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lottery-attempt]'));
const chocolateReward = document.querySelector<HTMLElement>('[data-chocolate-reward]');
const gumDrawPanel = document.querySelector<HTMLElement>('[data-gum-draw-panel]');
const gumDrawButton = document.querySelector<HTMLButtonElement>('[data-gum-draw]');
const gumReward = document.querySelector<HTMLElement>('[data-gum-reward]');
const gumResults = Array.from(document.querySelectorAll<HTMLElement>('[data-gum-result]'));
const chocolateButton = document.querySelector<HTMLButtonElement>('[data-chocolate]');
const chocolateStatus = document.querySelector<HTMLElement>('[data-chocolate-status]');
const chocolateSound = document.querySelector<HTMLAudioElement>('[data-chocolate-sound]');
const musicReward = document.querySelector<HTMLElement>('[data-music-reward]');
const musicTrackButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-music-track]'));
const musicTrackTitle = document.querySelector<HTMLElement>('[data-music-track-title]');
const musicStatus = document.querySelector<HTMLElement>('[data-music-status]');
const musicAudio = document.querySelector<HTMLAudioElement>('[data-music-audio]');
const musicPlayButton = document.querySelector<HTMLButtonElement>('[data-music-play]');
const musicPlayIcon = document.querySelector<SVGElement>('[data-music-play-icon]');
const musicPauseIcon = document.querySelector<SVGElement>('[data-music-pause-icon]');
const musicProgress = document.querySelector<HTMLInputElement>('[data-music-progress]');
const musicTime = document.querySelector<HTMLElement>('[data-music-time]');
const recordShelf = document.querySelector<HTMLElement>('[data-record-shelf]');
const turntable = document.querySelector<HTMLElement>('[data-turntable-drop]');
const turntableSlot = document.querySelector<HTMLElement>('[data-turntable-slot]');
const kittenPurrSound = document.querySelector<HTMLAudioElement>('[data-kitten-purr-sound]');
let giftShakeTimer: number | undefined;
let giftContentTimer: number | undefined;
let giftFinaleTimer: number | undefined;
let gumDrawTimer: number | undefined;
let giftStage = 0;
let chocolateBites = 0;
let activeMusicTrackSrc: string | undefined;

interface RecordDrag {
  button: HTMLButtonElement;
  card: HTMLElement;
  pointerId: number;
  startX: number;
  startY: number;
  moved: boolean;
}

let recordDrag: RecordDrag | undefined;
let ignoredRecordClick: HTMLButtonElement | undefined;

const setRecordPlaying = (isPlaying: boolean) => {
  turntable?.classList.toggle('gift__turntable--playing', isPlaying);
  turntableSlot?.querySelector<HTMLButtonElement>('.gift__record')?.classList.toggle('gift__record--spinning', isPlaying);
  musicPlayIcon?.toggleAttribute('hidden', isPlaying);
  musicPauseIcon?.toggleAttribute('hidden', !isPlaying);
  musicPlayButton?.setAttribute('aria-label', isPlaying ? 'Pause composition' : 'Play selected composition');
};

const formatMusicTime = (seconds: number) => {
  const totalSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
};

const updateMusicProgress = () => {
  if (!musicAudio || !musicProgress) return;
  const duration = musicAudio.duration;
  const hasDuration = Number.isFinite(duration) && duration > 0;
  musicProgress.max = hasDuration ? String(duration) : '0';
  musicProgress.value = String(Number.isFinite(musicAudio.currentTime) ? musicAudio.currentTime : 0);
  musicProgress.disabled = !activeMusicTrackSrc || !hasDuration;
  if (musicTime) musicTime.textContent = `${formatMusicTime(musicAudio.currentTime)} / ${formatMusicTime(duration)}`;
};

const loadMusicRecord = (button: HTMLButtonElement) => {
  const title = button.dataset.trackTitle;
  const audioSrc = button.dataset.trackSrc;
  const card = button.closest<HTMLElement>('.gift__record-card');
  if (!title || !audioSrc || !card || !recordShelf || !turntableSlot || !turntable || !musicAudio || !musicPlayButton) return;

  const oldCard = turntableSlot.querySelector<HTMLElement>('.gift__record-card');
  if (oldCard && oldCard !== card) {
    oldCard.classList.remove('gift__record-card--on-player');
    oldCard.querySelector<HTMLButtonElement>('.gift__record')?.setAttribute('aria-pressed', 'false');
    recordShelf.append(oldCard);
  }

  card.classList.add('gift__record-card--on-player');
  button.setAttribute('aria-pressed', 'true');
  turntableSlot.append(card);
  turntable.classList.add('gift__turntable--loaded');
  if (activeMusicTrackSrc !== audioSrc) {
    musicAudio.pause();
    activeMusicTrackSrc = audioSrc;
    musicAudio.src = audioSrc;
    musicAudio.load();
    setRecordPlaying(false);
  }
  musicPlayButton.disabled = false;
  if (musicTrackTitle) musicTrackTitle.textContent = title;
  if (musicStatus) musicStatus.textContent = 'Record placed on the turntable. Press play to listen.';
  updateMusicProgress();
};

musicPlayButton?.addEventListener('click', () => {
  if (!musicAudio || !activeMusicTrackSrc) return;
  if (musicAudio.paused) {
    void musicAudio.play().catch(() => {
      setRecordPlaying(false);
      if (musicStatus) musicStatus.textContent = 'Audio playback could not start. Please try again.';
    });
  } else {
    musicAudio.pause();
    if (musicStatus) musicStatus.textContent = 'Playback paused.';
  }
});

musicAudio?.addEventListener('play', () => {
  setRecordPlaying(true);
  if (musicStatus) musicStatus.textContent = 'Now playing.';
});
musicAudio?.addEventListener('pause', () => setRecordPlaying(false));
musicAudio?.addEventListener('ended', () => {
  setRecordPlaying(false);
  if (musicStatus) musicStatus.textContent = 'Playback finished.';
});
musicAudio?.addEventListener('loadedmetadata', updateMusicProgress);
musicAudio?.addEventListener('timeupdate', updateMusicProgress);
musicAudio?.addEventListener('error', () => {
  setRecordPlaying(false);
  if (musicStatus) musicStatus.textContent = 'This recording could not be loaded.';
});
musicProgress?.addEventListener('input', () => {
  if (musicAudio && Number.isFinite(musicAudio.duration)) musicAudio.currentTime = Number(musicProgress.value);
});
window.addEventListener('pagehide', () => musicAudio?.pause());

const clearRecordDragStyles = (card: HTMLElement) => {
  card.classList.remove('gift__record-card--dragging');
  card.style.removeProperty('position');
  card.style.removeProperty('left');
  card.style.removeProperty('top');
  card.style.removeProperty('width');
  card.style.removeProperty('z-index');
  card.style.removeProperty('pointer-events');
  card.style.removeProperty('transform');
};

musicTrackButtons.forEach((button) => {
  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !recordShelf?.contains(button)) return;
    const card = button.closest<HTMLElement>('.gift__record-card');
    if (!card) return;
    recordDrag = {
      button,
      card,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    button.setPointerCapture(event.pointerId);
  });

  button.addEventListener('click', (event) => {
    if (ignoredRecordClick === button) {
      ignoredRecordClick = undefined;
      event.preventDefault();
      return;
    }
    if (!button.closest('[data-turntable-slot]')) loadMusicRecord(button);
  });
});

document.addEventListener('pointermove', (event) => {
  if (!recordDrag || event.pointerId !== recordDrag.pointerId) return;
  const deltaX = event.clientX - recordDrag.startX;
  const deltaY = event.clientY - recordDrag.startY;
  if (!recordDrag.moved && Math.hypot(deltaX, deltaY) > 5) {
    recordDrag.moved = true;
    const bounds = recordDrag.card.getBoundingClientRect();
    recordDrag.card.classList.add('gift__record-card--dragging');
    recordDrag.card.style.position = 'fixed';
    recordDrag.card.style.left = `${bounds.left}px`;
    recordDrag.card.style.top = `${bounds.top}px`;
    recordDrag.card.style.width = `${bounds.width}px`;
    recordDrag.card.style.zIndex = '10';
    recordDrag.card.style.pointerEvents = 'none';
  }
  if (recordDrag.moved) recordDrag.card.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(1.06)`;
});

document.addEventListener('pointerup', (event) => {
  if (!recordDrag || event.pointerId !== recordDrag.pointerId) return;
  const drag = recordDrag;
  recordDrag = undefined;
  if (!drag.moved) return;

  const droppedOnTurntable = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-turntable-drop]');
  clearRecordDragStyles(drag.card);
  ignoredRecordClick = drag.button;
  window.setTimeout(() => {
    if (ignoredRecordClick === drag.button) ignoredRecordClick = undefined;
  }, 50);
  if (droppedOnTurntable) {
    loadMusicRecord(drag.button);
  } else if (musicStatus) {
    musicStatus.textContent = 'Drop the record onto the turntable to select it.';
  }
});

document.addEventListener('pointercancel', (event) => {
  if (!recordDrag || event.pointerId !== recordDrag.pointerId) return;
  clearRecordDragStyles(recordDrag.card);
  recordDrag = undefined;
  if (musicStatus) musicStatus.textContent = 'The move was canceled. Try placing the record again.';
});

const stopKittenPurrSound = () => {
  if (!kittenPurrSound) return;

  kittenPurrSound.pause();
  kittenPurrSound.currentTime = 0;
  kittenPurrSound.volume = 0;
};

const prepareKittenPurrSound = () => {
  if (!kittenPurrSound) return;

  kittenPurrSound.pause();
  kittenPurrSound.currentTime = 0;
  kittenPurrSound.volume = 0;
  void kittenPurrSound.play().catch(() => {});
};

const startKittenPurrSound = () => {
  if (!kittenPurrSound) return;

  if (kittenPurrSound.paused) {
    kittenPurrSound.currentTime = 0;
    void kittenPurrSound.play().catch(() => {});
  }
  kittenPurrSound.volume = .4;
};

const resetGiftSurprise = () => {
  window.clearTimeout(giftContentTimer);
  window.clearTimeout(giftFinaleTimer);
  window.clearTimeout(gumDrawTimer);
  stopKittenPurrSound();
  giftContentTimer = undefined;
  giftFinaleTimer = undefined;
  gumDrawTimer = undefined;
  giftStage = 0;
  musicAudio?.pause();
  musicAudio?.removeAttribute('src');
  musicAudio?.load();
  activeMusicTrackSrc = undefined;
  setRecordPlaying(false);
  if (musicPlayButton) musicPlayButton.disabled = true;
  if (musicProgress) {
    musicProgress.value = '0';
    musicProgress.max = '0';
    musicProgress.disabled = true;
  }
  if (musicTime) musicTime.textContent = '0:00 / 0:00';
  gift?.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-stockings', 'gift--show-letter');
  if (giftNextPrompt) giftNextPrompt.hidden = true;

  if (giftLetterButton) {
    giftLetterButton.hidden = true;
    giftLetterButton.setAttribute('aria-expanded', 'false');
    giftLetterButton.setAttribute('aria-label', 'Open the letter from the gift');
  }
  if (giftLottery) {
    giftLottery.hidden = true;
    giftLottery.classList.remove('gift__lottery--vanishing');
  }
  if (giftFinale) giftFinale.hidden = true;
  chocolateBites = 0;
  lotteryAttempts.forEach((attempt, index) => {
    attempt.disabled = false;
    attempt.classList.remove('gift__lottery-attempt--drawing');
    const label = attempt.querySelector<HTMLElement>('[data-lottery-attempt-label]');
    if (label) label.textContent = `Open slot ${index + 1}`;
    attempt.setAttribute('aria-label', index === 2 ? 'Open slot 3 for a random Love Is gum' : `Open slot ${index + 1}`);
    attempt.setAttribute('aria-pressed', 'false');
  });
  if (gumDrawPanel) gumDrawPanel.hidden = true;
  if (gumDrawButton) {
    gumDrawButton.disabled = false;
    gumDrawButton.classList.remove('gift__gum-draw-bag--drawing');
    gumDrawButton.setAttribute('aria-label', 'Tap the glowing bag to draw one random Love Is gum');
  }
  if (chocolateReward) chocolateReward.hidden = true;
  if (gumReward) gumReward.hidden = true;
  gumResults.forEach((result) => { result.hidden = true; });
  if (chocolateButton) {
    chocolateButton.hidden = false;
    for (let bite = 1; bite <= 3; bite += 1) {
      chocolateButton.classList.remove(`gift__chocolate--bite-${bite}`);
    }
    chocolateButton.setAttribute('aria-label', 'Eat the chocolate: three bites left');
  }
  if (chocolateStatus) chocolateStatus.textContent = 'Tap the chocolate — just three bites!';
  if (musicReward) musicReward.hidden = true;
  const loadedRecord = turntableSlot?.querySelector<HTMLElement>('.gift__record-card');
  if (loadedRecord) {
    loadedRecord.classList.remove('gift__record-card--on-player');
    const loadedRecordButton = loadedRecord.querySelector<HTMLButtonElement>('.gift__record');
    loadedRecordButton?.setAttribute('aria-pressed', 'false');
    recordShelf?.append(loadedRecord);
  }
  turntable?.classList.remove('gift__turntable--loaded');
  musicTrackButtons.forEach((button) => {
    button.setAttribute('aria-pressed', 'false');
  });
  if (musicTrackTitle) musicTrackTitle.textContent = 'Choose a record to begin';
  if (musicStatus) musicStatus.textContent = 'Place a record on the turntable, then press play.';
};

const showGiftContent = (stage: number) => {
  if (!gift || !giftButton || !giftHint || !giftReveal) return;

  window.clearTimeout(giftContentTimer);
  giftContentTimer = undefined;
  if (stage !== 1) stopKittenPurrSound();
  giftStage = stage;
  gift.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-stockings', 'gift--show-letter');
  if (giftNextPrompt) giftNextPrompt.hidden = true;
  giftReveal.hidden = false;

  if (stage === 1) {
    gift.classList.add('gift--show-kittens');
    startKittenPurrSound();
    giftButton.setAttribute('aria-label', 'Skip the kittens and show the coffee');
    giftHint.textContent = 'The fluffy kittens are here! Tap “Tap Tap” for the next surprise.';
  } else if (stage === 2) {
    gift.classList.add('gift--show-coffee');
    giftButton.setAttribute('aria-label', 'Skip the coffee and show the Christmas stockings');
    giftHint.textContent = 'A fragrant coffee just for you! Tap “Tap Tap” for another surprise.';
  } else if (stage === 3) {
    gift.classList.add('gift--show-stockings');
    giftButton.setAttribute('aria-label', 'Skip the stockings and show the letter');
    giftHint.textContent = 'A pair of Christmas stockings flew out of the box! Tap “Tap Tap” for your letter.';
  } else {
    gift.classList.add('gift--show-letter');
    giftButton.setAttribute('aria-label', 'Close the gift and start over');
    if (giftLetterButton) giftLetterButton.hidden = false;
    giftHint.textContent = 'The letter is here — tap it to reveal your ticket.';
    return;
  }

  giftContentTimer = window.setTimeout(() => {
    if (giftStage !== stage || giftButton.getAttribute('aria-expanded') !== 'true') return;
    if (stage === 1) stopKittenPurrSound();
    gift.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-stockings');
    giftContentTimer = undefined;
    if (giftNextPrompt) giftNextPrompt.hidden = false;
    giftButton.setAttribute('aria-label', stage === 1 ? 'Show the coffee' : stage === 2 ? 'Show the Christmas stockings' : 'Show the letter');
    giftHint.textContent = stage === 1
      ? 'The kittens have disappeared. Tap “Tap Tap” on the box to reveal the coffee.'
      : stage === 2
        ? 'The coffee has disappeared. Tap “Tap Tap” on the box to reveal a pair of Christmas stockings.'
        : 'The stockings have landed. Tap “Tap Tap” on the box to reveal your letter.';
  }, stage === 1 ? 13_000 : 4_000);
};

giftButton?.addEventListener('click', () => {
  if (!gift || !giftHint || !giftReveal) return;

  if (gift.classList.contains('gift--shaking')) {
    gift.classList.remove('gift--shaking');
    window.clearTimeout(giftShakeTimer);
    giftShakeTimer = undefined;
    stopKittenPurrSound();
    giftButton.setAttribute('aria-label', 'Open the gift');
    giftHint.textContent = 'Tap the box to start again.';
    return;
  }

  if (giftButton.getAttribute('aria-expanded') === 'true') {
    if (giftStage === 4) {
      giftButton.setAttribute('aria-expanded', 'false');
      giftButton.setAttribute('aria-label', 'Open the gift');
      gift.classList.remove('gift--open');
      giftReveal.hidden = true;
      resetGiftSurprise();
      giftHint.textContent = 'The gift is closed. Tap the box to start again.';
      return;
    }

    showGiftContent(giftStage + 1);
    return;
  }

  const openGift = () => {
    gift.classList.remove('gift--shaking');
    gift.classList.add('gift--open');
    giftButton.setAttribute('aria-expanded', 'true');
    showGiftContent(1);
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resetGiftSurprise();
  prepareKittenPurrSound();
  if (reduceMotion) {
    openGift();
    return;
  }

  gift.classList.add('gift--shaking');
  giftButton.setAttribute('aria-label', 'Cancel opening the gift');
  giftHint.textContent = 'The gift is getting excited… Tap again to cancel.';
  giftShakeTimer = window.setTimeout(() => {
    giftShakeTimer = undefined;
    if (gift.classList.contains('gift--shaking')) openGift();
  }, 1_000);
});

giftLetterButton?.addEventListener('click', () => {
  if (!giftLottery || giftStage !== 4 || giftButton?.getAttribute('aria-expanded') !== 'true') return;

  giftLetterButton.hidden = true;
  giftLetterButton.setAttribute('aria-expanded', 'true');
  giftLottery.hidden = false;
  giftHint && (giftHint.textContent = 'Choose one of the three buttons to reveal your prize!');
});

lotteryAttempts.forEach((attempt, index) => {
  attempt.addEventListener('click', () => {
    if (attempt.disabled || !chocolateReward || !chocolateStatus) return;

    attempt.disabled = true;
    attempt.setAttribute('aria-pressed', 'true');
    const label = attempt.querySelector<HTMLElement>('[data-lottery-attempt-label]');
    const isMusicPrize = index === 1;
    const isGumPrize = index === 2;
    if (label) label.textContent = isGumPrize ? 'Bag revealed!' : isMusicPrize ? 'Music!' : 'You won!';
    attempt.setAttribute('aria-label', isGumPrize ? 'Love Is gum bag revealed; tap it to draw a random gum' : isMusicPrize ? 'Music prize selected' : 'Chocolate prize selected');
    lotteryAttempts.forEach((otherAttempt) => { otherAttempt.disabled = true; });
    if (isGumPrize && gumReward && gumDrawPanel && gumDrawButton) {
      gumResults.forEach((result) => { result.hidden = true; });
      gumReward.hidden = true;
      gumDrawPanel.hidden = false;
      gumDrawButton.disabled = false;
      chocolateReward.hidden = true;
      if (musicReward) musicReward.hidden = true;
      giftHint && (giftHint.textContent = 'A glowing bag of gums appeared! Tap it to draw one at random.');
      return;
    }
    if (isMusicPrize && musicReward) {
      musicReward.hidden = false;
      chocolateReward.hidden = true;
      if (gumReward) gumReward.hidden = true;
      musicStatus && (musicStatus.textContent = 'Place a record on the turntable to load its audio player.');
      giftHint && (giftHint.textContent = 'You won a Nutcracker mini-album performed by Sir Simon Rattle and the Berliner Philharmoniker!');
    } else {
      chocolateReward.hidden = false;
      if (musicReward) musicReward.hidden = true;
      if (gumReward) gumReward.hidden = true;
      chocolateStatus.textContent = 'You won! Tap the chocolate — let’s eat it in three bites.';
      giftHint && (giftHint.textContent = 'Hooray, a whole mountain of chocolate!');
    }
  });
});

gumDrawButton?.addEventListener('click', () => {
  if (gumDrawButton.disabled || !gumReward || gumResults.length === 0) return;

  const selectedGum = gumResults[Math.floor(Math.random() * gumResults.length)];
  if (!selectedGum) return;

  gumDrawButton.disabled = true;
  gumDrawButton.classList.add('gift__gum-draw-bag--drawing');
  gumDrawButton.setAttribute('aria-label', 'Shaking the Love Is gum bag');
  giftHint && (giftHint.textContent = 'The little gums are tumbling around…');
  gumDrawTimer = window.setTimeout(() => {
    gumDrawTimer = undefined;
    gumDrawButton.classList.remove('gift__gum-draw-bag--drawing');
    gumResults.forEach((result) => { result.hidden = result !== selectedGum; });
    gumReward.hidden = false;
    gumDrawButton.setAttribute('aria-label', `You drew the ${selectedGum.dataset.gumName} Love Is gum`);
    giftHint && (giftHint.textContent = `You drew the ${selectedGum.dataset.gumName} Love Is gum and its matching insert!`);
  }, 700);
});

chocolateButton?.addEventListener('click', () => {
  if (!chocolateStatus || chocolateButton.hidden || chocolateBites >= 3) return;

  if (chocolateSound) {
    chocolateSound.currentTime = 0;
    void chocolateSound.play().catch(() => {});
  }
  chocolateBites += 1;
  chocolateButton.classList.add(`gift__chocolate--bite-${chocolateBites}`);

  if (chocolateBites === 3) {
    chocolateButton.hidden = true;
    chocolateStatus.textContent = 'All the chocolate is gone in three bites!';
    chocolateButton.setAttribute('aria-label', 'The chocolate has been eaten in three bites');
    if (giftLottery) {
      giftLottery.classList.add('gift__lottery--vanishing');
      giftFinaleTimer = window.setTimeout(() => {
        giftLottery.hidden = true;
        giftLottery.classList.remove('gift__lottery--vanishing');
        giftFinaleTimer = undefined;
      }, 900);
    }
    if (giftFinale) giftFinale.hidden = false;
    giftHint && (giftHint.textContent = 'Ta-da, instant energy! You’re so lucky!');
    return;
  }

  const bitesLeft = 3 - chocolateBites;
  chocolateStatus.textContent = `Yum! ${bitesLeft} ${bitesLeft === 1 ? 'bite' : 'bites'} left.`;
  chocolateButton.setAttribute('aria-label', `Eat the chocolate: ${bitesLeft} ${bitesLeft === 1 ? 'bite' : 'bites'} left`);
});
