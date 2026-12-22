import './style.css';

const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;

document.querySelectorAll<HTMLElement>('[data-current-year]').forEach((element) => {
  element.textContent = String(currentYear);
});

document.querySelectorAll<HTMLElement>('[data-new-year-year]').forEach((element) => {
  element.textContent = String(nextYear);
});

const wishes = [
  'Пусть в новом году рядом будут те, с кем можно быть собой.',
  'Пусть смелости хватает на мечты, а времени — на всё, что по-настоящему важно.',
  'Пусть каждый день приносит хотя бы одну маленькую радость.',
  'Пусть перемены ведут туда, где тебе станет ещё светлее.',
  'Пусть в доме будет уютно, на душе — спокойно, а впереди — интересно.',
  'Пусть всё хорошее, что ты отдаёшь миру, возвращается к тебе вдвойне.',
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
    bookButton.setAttribute('aria-label', 'Открой книгу «Посвящается тебе»');
    if (bookStatus) bookStatus.textContent = 'Книга закрыта. Нажми, чтобы прочитать её снова.';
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
      ? 'Закрыть книгу'
      : `Перевернуть на страницу ${currentBookPage + 2} из ${bookPages.length}`,
  );
  if (bookStatus) {
    bookStatus.textContent = `Страница ${currentBookPage + 1} из ${bookPages.length}: ${bookPages[currentBookPage].textContent?.trim()}`;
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
const chocolateButton = document.querySelector<HTMLButtonElement>('[data-chocolate]');
const chocolateStatus = document.querySelector<HTMLElement>('[data-chocolate-status]');
const chocolateSound = document.querySelector<HTMLAudioElement>('[data-chocolate-sound]');
const giftOpenSound = document.querySelector<HTMLAudioElement>('[data-gift-open-sound]');
let giftShakeTimer: number | undefined;
let giftContentTimer: number | undefined;
let giftFinaleTimer: number | undefined;
let giftStage = 0;
let chocolateBites = 0;

const playGiftOpenSound = (skipSilence = false) => {
  if (!giftOpenSound) return;

  giftOpenSound.pause();
  giftOpenSound.currentTime = skipSilence ? 1 : 0;
  void giftOpenSound.play().catch(() => {});
};

const cancelGiftOpenSound = () => {
  if (!giftOpenSound) return;

  giftOpenSound.pause();
  giftOpenSound.currentTime = 0;
};

const resetGiftSurprise = () => {
  window.clearTimeout(giftContentTimer);
  window.clearTimeout(giftFinaleTimer);
  giftContentTimer = undefined;
  giftFinaleTimer = undefined;
  giftStage = 0;
  gift?.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-letter');
  if (giftNextPrompt) giftNextPrompt.hidden = true;

  if (giftLetterButton) {
    giftLetterButton.hidden = true;
    giftLetterButton.setAttribute('aria-expanded', 'false');
    giftLetterButton.setAttribute('aria-label', 'Открыть письмо из подарка');
  }
  if (giftLottery) {
    giftLottery.hidden = true;
    giftLottery.classList.remove('gift__lottery--vanishing');
  }
  if (giftFinale) giftFinale.hidden = true;
  chocolateBites = 0;
  lotteryAttempts.forEach((attempt, index) => {
    attempt.disabled = false;
    attempt.textContent = `Открыть попытку ${index + 1}`;
    attempt.setAttribute('aria-pressed', 'false');
  });
  if (chocolateReward) chocolateReward.hidden = true;
  if (chocolateButton) {
    chocolateButton.hidden = false;
    for (let bite = 1; bite <= 3; bite += 1) {
      chocolateButton.classList.remove(`gift__chocolate--bite-${bite}`);
    }
    chocolateButton.setAttribute('aria-label', 'Съесть шоколад: осталось три укуса');
  }
  if (chocolateStatus) chocolateStatus.textContent = 'Нажми на плитку — всего три укуса';
};

const showGiftContent = (stage: number) => {
  if (!gift || !giftButton || !giftHint || !giftReveal) return;

  window.clearTimeout(giftContentTimer);
  giftContentTimer = undefined;
  giftStage = stage;
  gift.classList.remove('gift--show-kittens', 'gift--show-coffee', 'gift--show-letter');
  if (giftNextPrompt) giftNextPrompt.hidden = true;
  giftReveal.hidden = false;

  if (stage === 1) {
    gift.classList.add('gift--show-kittens');
    giftButton.setAttribute('aria-label', 'Пропустить котят и показать кофе');
    giftHint.textContent = 'Пушистые котята появились! Следующий сюрприз — по нажатию на «Жми Жми».';
  } else if (stage === 2) {
    gift.classList.add('gift--show-coffee');
    giftButton.setAttribute('aria-label', 'Пропустить кофе и показать письмо');
    giftHint.textContent = 'Ароматный кофе для тебя! Нажми на «Жми Жми», чтобы достать письмо.';
  } else {
    gift.classList.add('gift--show-letter');
    giftButton.setAttribute('aria-label', 'Закрыть подарок и начать заново');
    if (giftLetterButton) giftLetterButton.hidden = false;
    giftHint.textContent = 'Письмо уже здесь — нажми на него, чтобы открыть билет.';
    return;
  }

  giftContentTimer = window.setTimeout(() => {
    if (giftStage !== stage || giftButton.getAttribute('aria-expanded') !== 'true') return;
    gift.classList.remove(stage === 1 ? 'gift--show-kittens' : 'gift--show-coffee');
    giftContentTimer = undefined;
    if (giftNextPrompt) giftNextPrompt.hidden = false;
    giftButton.setAttribute('aria-label', stage === 1 ? 'Показать кофе' : 'Показать письмо');
    giftHint.textContent = stage === 1
      ? 'Котята спрятались. Нажми «Жми Жми» на коробке — появится кофе.'
      : 'Кофе исчезло. Нажми «Жми Жми» на коробке — появится письмо.';
  }, 4_000);
};

giftButton?.addEventListener('click', () => {
  if (!gift || !giftHint || !giftReveal) return;

  if (gift.classList.contains('gift--shaking')) {
    gift.classList.remove('gift--shaking');
    window.clearTimeout(giftShakeTimer);
    giftShakeTimer = undefined;
    cancelGiftOpenSound();
    giftButton.setAttribute('aria-label', 'Открыть подарок');
    giftHint.textContent = 'Нажми на коробочку, чтобы начать снова';
    return;
  }

  if (giftButton.getAttribute('aria-expanded') === 'true') {
    if (giftStage === 3) {
      giftButton.setAttribute('aria-expanded', 'false');
      giftButton.setAttribute('aria-label', 'Открыть подарок');
      gift.classList.remove('gift--open');
      giftReveal.hidden = true;
      resetGiftSurprise();
      giftHint.textContent = 'Подарок закрыт. Нажми на коробочку, чтобы начать заново';
      return;
    }

    showGiftContent(giftStage + 1);
    return;
  }

  const openGift = () => {
    resetGiftSurprise();
    gift.classList.remove('gift--shaking');
    gift.classList.add('gift--open');
    giftButton.setAttribute('aria-expanded', 'true');
    showGiftContent(1);
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    playGiftOpenSound(true);
    openGift();
    return;
  }

  playGiftOpenSound();
  gift.classList.add('gift--shaking');
  giftButton.setAttribute('aria-label', 'Отменить открытие подарка');
  giftHint.textContent = 'Подарок волнуется… Нажми ещё раз, чтобы отменить';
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
  giftHint && (giftHint.textContent = 'Выбери любую ячейку — и сразу получишь приз!');
});

lotteryAttempts.forEach((attempt, index) => {
  attempt.addEventListener('click', () => {
    if (attempt.disabled || !chocolateReward || !chocolateStatus) return;

    attempt.disabled = true;
    attempt.setAttribute('aria-pressed', 'true');
    attempt.textContent = `Попытка ${index + 1} — выигрыш!`;
    lotteryAttempts.forEach((otherAttempt) => { otherAttempt.disabled = true; });
    chocolateReward.hidden = false;
    chocolateStatus.textContent = 'Ты выиграл! Нажимай на шоколад — съедим его за три укуса.';
    giftHint && (giftHint.textContent = 'Ура, целая гора шоколада!');
  });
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
    chocolateStatus.textContent = 'Весь шоколад съеден за три укуса!';
    chocolateButton.setAttribute('aria-label', 'Шоколад съеден за три укуса');
    if (giftLottery) {
      giftLottery.classList.add('gift__lottery--vanishing');
      giftFinaleTimer = window.setTimeout(() => {
        giftLottery.hidden = true;
        giftLottery.classList.remove('gift__lottery--vanishing');
        giftFinaleTimer = undefined;
      }, 900);
    }
    if (giftFinale) giftFinale.hidden = false;
    giftHint && (giftHint.textContent = 'Тадам, быстрая энергия!!! А ты везунчик!');
    return;
  }

  const bitesLeft = 3 - chocolateBites;
  chocolateStatus.textContent = `Вкусно! Осталось ${bitesLeft} ${bitesLeft === 2 ? 'укуса' : 'укус'}.`;
  chocolateButton.setAttribute('aria-label', `Съесть шоколад: осталось ${bitesLeft} ${bitesLeft === 2 ? 'укуса' : 'укус'}`);
});

const surpriseButton = document.querySelector<HTMLButtonElement>('[data-surprise-button]');
const surpriseMessage = document.querySelector<HTMLElement>('[data-surprise-message]');

surpriseButton?.addEventListener('click', () => {
  if (!surpriseMessage) return;

  const isExpanded = surpriseButton.getAttribute('aria-expanded') === 'true';
  surpriseButton.setAttribute('aria-expanded', String(!isExpanded));
  surpriseMessage.hidden = isExpanded;
  surpriseButton.innerHTML = isExpanded
    ? 'Открыть сюрприз <span aria-hidden="true">↗</span>'
    : 'Спрятать сюрприз <span aria-hidden="true">↗</span>';
});