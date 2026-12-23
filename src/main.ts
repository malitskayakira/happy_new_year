import './style.css';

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
const giftOpenSound = document.querySelector<HTMLAudioElement>('[data-gift-open-sound]');
const giftNextPrompt = document.querySelector<HTMLElement>('[data-gift-next-prompt]');
const giftReveal = document.querySelector<HTMLElement>('[data-gift-reveal]');
const giftLetterButton = document.querySelector<HTMLButtonElement>('[data-gift-letter]');
const giftLottery = document.querySelector<HTMLElement>('[data-lottery]');
const giftFinale = document.querySelector<HTMLElement>('[data-gift-finale]');
const lotteryAttempts = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lottery-attempt]'));
const chocolateReward = document.querySelector<HTMLElement>('[data-chocolate-reward]');
const chocolateButton = document.querySelector<HTMLButtonElement>('[data-chocolate]');
const chocolateStatus = document.querySelector<HTMLElement>('[data-chocolate-status]');
const chocolateSound = document.querySelector<HTMLAudioElement>('[data-chocolate-sound]');
const musicReward = document.querySelector<HTMLElement>('[data-music-reward]');
const musicPlayButton = document.querySelector<HTMLButtonElement>('[data-music-play]');
const musicVideo = document.querySelector<HTMLElement>('[data-music-video]');
const musicStatus = document.querySelector<HTMLElement>('[data-music-status]');
const kittenPurrSound = document.querySelector<HTMLAudioElement>('[data-kitten-purr-sound]');
let giftShakeTimer: number | undefined;
let giftContentTimer: number | undefined;
let giftFinaleTimer: number | undefined;
let giftStage = 0;
let chocolateBites = 0;

const playGiftOpenSound = () => {
  if (!giftOpenSound) return;

  cancelGiftOpenSound();
  giftOpenSound.currentTime = 0;
  void giftOpenSound.play().catch(() => {});
};

const cancelGiftOpenSound = () => {
  if (!giftOpenSound) return;

  giftOpenSound.pause();
  giftOpenSound.currentTime = 0;
};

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
  stopKittenPurrSound();
  giftContentTimer = undefined;
  giftFinaleTimer = undefined;
  giftStage = 0;
  gift?.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-letter');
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
    attempt.textContent = `Open slot ${index + 1}`;
    attempt.setAttribute('aria-pressed', 'false');
  });
  if (chocolateReward) chocolateReward.hidden = true;
  if (chocolateButton) {
    chocolateButton.hidden = false;
    for (let bite = 1; bite <= 3; bite += 1) {
      chocolateButton.classList.remove(`gift__chocolate--bite-${bite}`);
    }
    chocolateButton.setAttribute('aria-label', 'Eat the chocolate: three bites left');
  }
  if (chocolateStatus) chocolateStatus.textContent = 'Tap the chocolate — just three bites!';
  if (musicReward) musicReward.hidden = true;
  if (musicVideo) {
    musicVideo.replaceChildren();
    musicVideo.hidden = true;
  }
  if (musicPlayButton) musicPlayButton.hidden = false;
  if (musicStatus) musicStatus.textContent = 'Tap “Play” to start the song.';
};

const showGiftContent = (stage: number) => {
  if (!gift || !giftButton || !giftHint || !giftReveal) return;

  window.clearTimeout(giftContentTimer);
  giftContentTimer = undefined;
  if (stage !== 1) stopKittenPurrSound();
  giftStage = stage;
  gift.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-letter');
  if (giftNextPrompt) giftNextPrompt.hidden = true;
  giftReveal.hidden = false;

  if (stage === 1) {
    gift.classList.add('gift--show-kittens');
    startKittenPurrSound();
    giftButton.setAttribute('aria-label', 'Skip the kittens and show the coffee');
    giftHint.textContent = 'The fluffy kittens are here! Tap “Tap Tap” for the next surprise.';
  } else if (stage === 2) {
    gift.classList.add('gift--show-coffee');
    giftButton.setAttribute('aria-label', 'Skip the coffee and show the letter');
    giftHint.textContent = 'A fragrant coffee just for you! Tap “Tap Tap” to reveal the letter.';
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
    gift.classList.remove(stage === 1 ? 'gift--show-kittens' : 'gift--show-coffee');
    giftContentTimer = undefined;
    if (giftNextPrompt) giftNextPrompt.hidden = false;
    giftButton.setAttribute('aria-label', stage === 1 ? 'Show the coffee' : 'Show the letter');
    giftHint.textContent = stage === 1
      ? 'The kittens have disappeared. Tap “Tap Tap” on the box to reveal the coffee.'
      : 'The coffee has disappeared. Tap “Tap Tap” on the box to reveal the letter.';
  }, 4_000);
};

giftButton?.addEventListener('click', () => {
  if (!gift || !giftHint || !giftReveal) return;

  if (gift.classList.contains('gift--shaking')) {
    gift.classList.remove('gift--shaking');
    window.clearTimeout(giftShakeTimer);
    giftShakeTimer = undefined;
    cancelGiftOpenSound();
    stopKittenPurrSound();
    giftButton.setAttribute('aria-label', 'Open the gift');
    giftHint.textContent = 'Tap the box to start again.';
    return;
  }

  if (giftButton.getAttribute('aria-expanded') === 'true') {
    if (giftStage === 3) {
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
    playGiftOpenSound();
    openGift();
    return;
  }

  playGiftOpenSound();
  gift.classList.add('gift--shaking');
  giftButton.setAttribute('aria-label', 'Cancel opening the gift');
  giftHint.textContent = 'The gift is getting excited… Tap again to cancel.';
  giftShakeTimer = window.setTimeout(() => {
    giftShakeTimer = undefined;
    if (gift.classList.contains('gift--shaking')) openGift();
  }, 1_000);
});

giftLetterButton?.addEventListener('click', () => {
  if (!giftLottery || giftStage !== 3 || giftButton?.getAttribute('aria-expanded') !== 'true') return;

  giftLetterButton.hidden = true;
  giftLetterButton.setAttribute('aria-expanded', 'true');
  giftLottery.hidden = false;
  giftHint && (giftHint.textContent = 'Choose any slot to reveal your prize!');
});

lotteryAttempts.forEach((attempt, index) => {
  attempt.addEventListener('click', () => {
    if (attempt.disabled || !chocolateReward || !chocolateStatus) return;

    attempt.disabled = true;
    attempt.setAttribute('aria-pressed', 'true');
    const isMusicPrize = index === 1;
    attempt.textContent = isMusicPrize ? 'Slot 2 — music prize!' : `Slot ${index + 1} — winner!`;
    lotteryAttempts.forEach((otherAttempt) => { otherAttempt.disabled = true; });
    if (isMusicPrize && musicReward) {
      musicReward.hidden = false;
      chocolateReward.hidden = true;
      musicStatus && (musicStatus.textContent = 'Tap “Play” to start the song.');
      giftHint && (giftHint.textContent = 'You won a musical gift from Queen!');
    } else {
      chocolateReward.hidden = false;
      if (musicReward) musicReward.hidden = true;
      chocolateStatus.textContent = 'You won! Tap the chocolate — let’s eat it in three bites.';
      giftHint && (giftHint.textContent = 'Hooray, a whole mountain of chocolate!');
    }
  });
});

musicPlayButton?.addEventListener('click', () => {
  if (!musicVideo || musicPlayButton.hidden || musicVideo.firstElementChild) return;

  const player = document.createElement('iframe');
  player.src = 'https://www.youtube-nocookie.com/embed/qw2TD91Nytg?autoplay=1&controls=1&playsinline=1&rel=0';
  player.title = 'Queen — Thank God It’s Christmas (Official Lyric Video)';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.addEventListener('load', () => {
    if (musicStatus && musicReward && !musicReward.hidden) {
      musicStatus.textContent = 'If the song does not start automatically, press ▶ in the player.';
    }
  });
  musicVideo.append(player);
  musicVideo.hidden = false;
  musicPlayButton.hidden = true;
  if (musicStatus) musicStatus.textContent = 'Loading Queen’s official lyric video…';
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

const surpriseButton = document.querySelector<HTMLButtonElement>('[data-surprise-button]');
const surpriseMessage = document.querySelector<HTMLElement>('[data-surprise-message]');
const surpriseLabel = document.querySelector<HTMLElement>('[data-surprise-label]');

surpriseButton?.addEventListener('click', () => {
  if (!surpriseMessage) return;

  const isExpanded = surpriseButton.getAttribute('aria-expanded') === 'true';
  surpriseButton.setAttribute('aria-expanded', String(!isExpanded));
  surpriseMessage.hidden = isExpanded;
  surpriseButton.closest<HTMLElement>('.surprise')?.classList.toggle('surprise--open', !isExpanded);
  if (surpriseLabel) surpriseLabel.textContent = isExpanded ? 'Tap to open your wish' : 'Your wish is open — tap to close';
});