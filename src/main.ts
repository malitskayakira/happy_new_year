import './style.css';

const pageTransition = typeof window === 'undefined' ? null : document.querySelector<HTMLElement>('[data-page-transition]');
const slidePageNames = new Set(['greeting.html', 'wishes.html', 'magic.html']);
const currentPageName = typeof window === 'undefined' ? '' : window.location.pathname.split('/').pop() ?? '';

if (typeof window !== 'undefined' && pageTransition && slidePageNames.has(currentPageName)) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const transitionPanels = Array.from(pageTransition.querySelectorAll<HTMLElement>('[data-transition-panel]'));
  let isTransitioning = false;
  let transitionType = '';
  const createChampagneScene = () => {
    const scene = document.createElement('div');
    scene.className = 'page-transition__scene';
    scene.innerHTML = `
      <svg class="champagne-scene" viewBox="0 0 800 700" role="img" aria-label="Два бокала шампанского чокаются на фоне мерцающих звёзд">
        <defs>
          <linearGradient id="champagne-glass" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#fff" stop-opacity=".58" />
            <stop offset=".48" stop-color="#f9f4e5" stop-opacity=".12" />
            <stop offset="1" stop-color="#b8833d" stop-opacity=".22" />
          </linearGradient>
          <linearGradient id="champagne-liquid" x1="0" x2=".8" y1="0" y2="1">
            <stop offset="0" stop-color="#ffeab0" stop-opacity=".83" />
            <stop offset=".48" stop-color="#e8b64e" stop-opacity=".88" />
            <stop offset="1" stop-color="#b87820" stop-opacity=".9" />
          </linearGradient>
          <linearGradient id="champagne-stem" x1="0" x2="1">
            <stop stop-color="#fff" stop-opacity=".78" />
            <stop offset=".5" stop-color="#d6bb8c" stop-opacity=".38" />
            <stop offset="1" stop-color="#fff" stop-opacity=".76" />
          </linearGradient>
          <radialGradient id="champagne-impact-glow">
            <stop stop-color="#fffdf0" stop-opacity=".98" />
            <stop offset=".24" stop-color="#ffe083" stop-opacity=".78" />
            <stop offset=".62" stop-color="#f3a448" stop-opacity=".28" />
            <stop offset="1" stop-color="#ef6874" stop-opacity="0" />
          </radialGradient>
          <clipPath id="champagne-left-clip"><path d="M82 124Q215 151 350 124C344 250 320 366 278 421Q252 456 216 460Q180 456 154 421C112 366 88 250 82 124Z" /></clipPath>
          <clipPath id="champagne-right-clip"><path d="M718 124Q585 151 450 124C456 250 480 366 522 421Q548 456 584 460Q620 456 646 421C688 366 712 250 718 124Z" /></clipPath>
        </defs>
        <g class="champagne-scene__impact" aria-hidden="true">
          <circle class="champagne-scene__impact-glow" cx="400" cy="127" r="112" />
          <circle class="champagne-scene__impact-ring" cx="400" cy="127" r="30" />
        </g>
        <g class="champagne-scene__background-sparkles" aria-hidden="true">
          <path class="champagne-scene__star champagne-scene__star--gold" d="M91 81Q97 97 113 103Q97 109 91 125Q85 109 69 103Q85 97 91 81Z" />
          <path class="champagne-scene__star champagne-scene__star--red" d="M694 70Q699 83 712 88Q699 93 694 106Q689 93 676 88Q689 83 694 70Z" />
          <path class="champagne-scene__star champagne-scene__star--gold" d="M382 195Q387 208 400 213Q387 218 382 231Q377 218 364 213Q377 208 382 195Z" />
          <path class="champagne-scene__star champagne-scene__star--red" d="M125 292Q129 302 139 306Q129 310 125 320Q121 310 111 306Q121 302 125 292Z" />
          <path class="champagne-scene__star champagne-scene__star--gold" d="M675 270Q680 283 693 288Q680 293 675 306Q670 293 657 288Q670 283 675 270Z" />
          <path class="champagne-scene__star champagne-scene__star--red" d="M398 349Q402 359 412 363Q402 367 398 377Q394 367 384 363Q394 359 398 349Z" />
          <path class="champagne-scene__star champagne-scene__star--gold" d="M82 449Q87 462 100 467Q87 472 82 485Q77 472 64 467Q77 462 82 449Z" />
          <path class="champagne-scene__star champagne-scene__star--red" d="M718 432Q722 442 732 446Q722 450 718 460Q714 450 704 446Q714 442 718 432Z" />
          <path class="champagne-scene__star champagne-scene__star--gold" d="M389 536Q393 546 403 550Q393 554 389 564Q385 554 375 550Q385 546 389 536Z" />
          <circle class="champagne-scene__star champagne-scene__star--gold" cx="161" cy="179" r="3" />
          <circle class="champagne-scene__star champagne-scene__star--red" cx="626" cy="177" r="3.5" />
          <circle class="champagne-scene__star champagne-scene__star--gold" cx="47" cy="365" r="3.5" />
          <circle class="champagne-scene__star champagne-scene__star--red" cx="754" cy="352" r="3" />
          <circle class="champagne-scene__star champagne-scene__star--gold" cx="299" cy="82" r="2.5" />
          <circle class="champagne-scene__star champagne-scene__star--red" cx="508" cy="91" r="2.5" />
          <circle class="champagne-scene__star champagne-scene__star--gold" cx="167" cy="563" r="3" />
          <circle class="champagne-scene__star champagne-scene__star--red" cx="641" cy="556" r="3" />
        </g>
        <g class="champagne-scene__glass champagne-scene__glass--left">
          <path class="champagne-scene__bowl" d="M82 124Q215 151 350 124C344 250 320 366 278 421Q252 456 216 460Q180 456 154 421C112 366 88 250 82 124Z" />
          <path class="champagne-scene__liquid" clip-path="url(#champagne-left-clip)" d="M78 246Q220 272 355 239L342 470H90Z" />
          <path class="champagne-scene__liquid-glint" d="M97 249Q210 270 337 245" />
          <g class="champagne-scene__bubbles" clip-path="url(#champagne-left-clip)">
            <circle class="champagne-scene__bubble" cx="155" cy="372" r="5" style="--bubble-delay:-.3s" />
            <circle class="champagne-scene__bubble" cx="238" cy="345" r="4" style="--bubble-delay:-1.1s" />
            <circle class="champagne-scene__bubble" cx="190" cy="302" r="3" style="--bubble-delay:-1.8s" />
            <circle class="champagne-scene__bubble" cx="276" cy="392" r="5" style="--bubble-delay:-.8s" />
            <circle class="champagne-scene__bubble" cx="295" cy="321" r="3" style="--bubble-delay:-1.5s" />
            <circle class="champagne-scene__bubble" cx="128" cy="325" r="3" style="--bubble-delay:-2.1s" />
          </g>
          <path class="champagne-scene__rim" d="M82 124Q215 151 350 124" />
          <path class="champagne-scene__outline" d="M82 124C88 250 112 366 154 421Q180 456 216 460Q252 456 278 421C320 366 344 250 350 124" />
          <path class="champagne-scene__shine" d="M105 150Q112 276 155 365M123 154Q132 236 140 266M324 155Q316 230 303 276" />
          <path class="champagne-scene__stem" d="M202 458Q216 464 230 458L238 594Q216 602 194 594Z" />
          <path class="champagne-scene__base" d="M194 592Q216 606 238 592Q263 598 289 615Q302 625 284 630Q216 645 148 630Q130 625 143 615Q169 598 194 592Z" />
          <path class="champagne-scene__shine" d="M208 469L211 587M159 620Q212 632 273 620" />
          <path class="champagne-scene__leaf" d="M190 510Q146 470 130 487Q145 516 190 520Q153 522 145 548Q172 548 198 519Q180 546 190 562Q210 544 207 516Z" />
          <path class="champagne-scene__leaf" d="M238 510Q279 467 295 486Q282 516 239 520Q278 522 285 548Q258 548 232 519Q250 546 240 562Q220 544 223 516Z" />
          <path class="champagne-scene__bow" d="M214 515C185 480 156 487 170 507Q184 519 214 515Q246 481 263 499Q276 518 218 520Q193 550 171 556" />
          <circle class="champagne-scene__berry" cx="165" cy="496" r="13" /><circle class="champagne-scene__berry" cx="259" cy="495" r="12" /><circle class="champagne-scene__berry" cx="214" cy="528" r="11" />
        </g>
        <g class="champagne-scene__glass champagne-scene__glass--right">
          <path class="champagne-scene__bowl" d="M718 124Q585 151 450 124C456 250 480 366 522 421Q548 456 584 460Q620 456 646 421C688 366 712 250 718 124Z" />
          <path class="champagne-scene__liquid" clip-path="url(#champagne-right-clip)" d="M445 239Q580 272 722 246L710 470H458Z" />
          <path class="champagne-scene__liquid-glint" d="M463 245Q590 270 703 249" />
          <g class="champagne-scene__bubbles" clip-path="url(#champagne-right-clip)">
            <circle class="champagne-scene__bubble" cx="644" cy="370" r="5" style="--bubble-delay:-.7s" />
            <circle class="champagne-scene__bubble" cx="561" cy="345" r="4" style="--bubble-delay:-1.4s" />
            <circle class="champagne-scene__bubble" cx="610" cy="303" r="3" style="--bubble-delay:-.4s" />
            <circle class="champagne-scene__bubble" cx="526" cy="391" r="5" style="--bubble-delay:-1.9s" />
            <circle class="champagne-scene__bubble" cx="505" cy="320" r="3" style="--bubble-delay:-1s" />
            <circle class="champagne-scene__bubble" cx="676" cy="326" r="3" style="--bubble-delay:-2.2s" />
          </g>
          <path class="champagne-scene__rim" d="M718 124Q585 151 450 124" />
          <path class="champagne-scene__outline" d="M718 124C712 250 688 366 646 421Q620 456 584 460Q548 456 522 421C480 366 456 250 450 124" />
          <path class="champagne-scene__shine" d="M695 150Q688 276 645 365M677 154Q668 236 660 266M476 155Q484 230 497 276" />
          <path class="champagne-scene__stem" d="M570 458Q584 464 598 458L606 594Q584 602 562 594Z" />
          <path class="champagne-scene__base" d="M562 592Q584 606 606 592Q631 598 657 615Q670 625 652 630Q584 645 516 630Q498 625 511 615Q537 598 562 592Z" />
          <path class="champagne-scene__shine" d="M576 469L579 587M527 620Q580 632 641 620" />
          <path class="champagne-scene__leaf" d="M558 510Q514 470 498 487Q513 516 558 520Q521 522 513 548Q540 548 566 519Q548 546 558 562Q578 544 575 516Z" />
          <path class="champagne-scene__leaf" d="M606 510Q647 467 663 486Q650 516 607 520Q646 522 653 548Q626 548 600 519Q618 546 608 562Q588 544 591 516Z" />
          <path class="champagne-scene__bow" d="M582 515C553 480 524 487 538 507Q552 519 582 515Q614 481 631 499Q644 518 586 520Q561 550 539 556" />
          <circle class="champagne-scene__berry" cx="533" cy="496" r="13" /><circle class="champagne-scene__berry" cx="627" cy="495" r="12" /><circle class="champagne-scene__berry" cx="582" cy="528" r="11" />
        </g>
        <g class="champagne-scene__splash champagne-scene__splash--left">
          <path d="M394 138Q371 107 346 111Q363 124 354 145Q341 126 320 132Q344 142 352 163Q368 146 394 138Z" />
          <circle cx="340" cy="101" r="7" /><circle cx="322" cy="119" r="4" /><circle cx="370" cy="91" r="5" /><circle cx="354" cy="78" r="3" />
        </g>
        <g class="champagne-scene__splash champagne-scene__splash--right">
          <path d="M406 138Q429 107 454 111Q437 124 446 145Q459 126 480 132Q456 142 448 163Q432 146 406 138Z" />
          <circle cx="460" cy="101" r="7" /><circle cx="478" cy="119" r="4" /><circle cx="430" cy="91" r="5" /><circle cx="446" cy="78" r="3" />
        </g>
        <g class="champagne-scene__sparkles">
          <path d="M400 102V127M388 114H412M392 106L408 122M408 106L392 122" />
          <path d="M354 111V129M345 120H363M446 111V129M437 120H455M377 159V173M370 166H384M423 159V173M416 166H430" />
          <circle cx="384" cy="144" r="3" /><circle cx="416" cy="144" r="3" />
          <circle cx="354" cy="143" r="3.5" /><circle cx="446" cy="143" r="3.5" />
        </g>
      </svg>`;
    pageTransition.append(scene);
  };

  const playChampagneChime = () => {
    try {
      const context = new window.AudioContext();
      const startAt = context.currentTime + 1.03;
      void context.resume().catch(() => undefined);

      [[1320, 0.12, 0.46], [1980, 0.075, 0.36], [2675, 0.05, 0.29], [3450, 0.032, 0.22], [4200, 0.02, 0.12]].forEach(([frequency, volume, decay]) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, startAt);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + decay);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + decay + 0.04);
      });

      window.setTimeout(() => void context.close(), 1650);
    } catch {
      // The visual toast animation still works when browser audio is unavailable.
    }
  };

  try {
    transitionType = window.sessionStorage.getItem('snow-slide-transition') ?? '';
    window.sessionStorage.removeItem('snow-slide-transition');
  } catch {
    transitionType = '';
  }

  if (transitionType && !reducedMotion) {
    if (transitionType === 'champagne' && currentPageName === 'wishes.html' && transitionPanels.length === 2) {
      pageTransition.classList.add('page-transition--champagne-entering');
      window.setTimeout(() => pageTransition.classList.remove('page-transition--champagne-entering'), 1050);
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
    const useChampagneTransition = currentPageName === 'greeting.html' && destinationName === 'wishes.html' && transitionPanels.length === 2;

    event.preventDefault();
    if (isTransitioning) return;
    isTransitioning = true;

    try {
      window.sessionStorage.setItem('snow-slide-transition', useChampagneTransition ? 'champagne' : 'entering');
    } catch {
      // Continue with the exit transition when session storage is unavailable.
    }

    if (reducedMotion) {
      window.location.assign(destination.href);
      return;
    }

    if (useChampagneTransition) {
      createChampagneScene();
      playChampagneChime();
      pageTransition.classList.add('page-transition--champagne-leaving');
      window.setTimeout(() => window.location.assign(destination.href), 4100);
      return;
    }

    pageTransition.classList.add('page-snow-transition--leaving');
    window.setTimeout(() => window.location.assign(destination.href), 1050);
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
const winterScrollTrigger = document.querySelector<HTMLButtonElement>('[data-winter-scroll]');

if (document.body.dataset.page === 'success' && winterCountdown && runningRabbit && winterMessage && winterMessageText && winterMessageSizer && winterContinueLink && winterScrollTrigger) {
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
  const reduceWinterMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finishMessage = () => {
    winterCountdown.classList.add('winter-countdown--message-complete');
    winterContinueLink.removeAttribute('aria-hidden');
    winterContinueLink.removeAttribute('tabindex');
  };
  const revealMessage = () => {
    winterCountdown.classList.add('winter-countdown--message-revealing');
    if (reduceWinterMotion) {
      finishMessage();
      return;
    }

    window.setTimeout(finishMessage, 2700);
  };

  winterScrollTrigger.addEventListener('click', () => {
    if (winterScrollTrigger.disabled || isLeaving) return;

    winterScrollTrigger.disabled = true;
    winterScrollTrigger.setAttribute('aria-expanded', 'true');
    winterScrollTrigger.setAttribute('aria-hidden', 'true');
    winterScrollTrigger.setAttribute('tabindex', '-1');
    winterMessageText.textContent = fullMessage;
    winterCountdown.classList.add('winter-countdown--letter-opening', 'winter-countdown--message-visible');
    winterMessage.setAttribute('aria-hidden', 'false');
    winterMessage.focus({ preventScroll: true });
    window.setTimeout(revealMessage, reduceWinterMotion ? 0 : 2050);
  });

  winterMessageText.textContent = '';
  winterCountdown.classList.add('winter-countdown--loading');
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--vortex'), 700);
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--rabbit-running'), 850);
  window.setTimeout(() => winterCountdown.classList.add('winter-countdown--finale'), 8000);
  window.setTimeout(() => {
    winterCountdown.classList.add('winter-countdown--scroll-visible');
    winterScrollTrigger.setAttribute('aria-hidden', 'false');
    winterScrollTrigger.removeAttribute('tabindex');
  }, 9200);
}

const yearWishGrid = document.querySelector<HTMLOListElement>('.year-wishes__grid');
const yearWishGridButtons = Array.from(yearWishGrid?.querySelectorAll<HTMLButtonElement>('[data-year-wish-open]') ?? []);

yearWishGridButtons.forEach((button, index) => {
  const wishNumber = index + 1;
  const formattedNumber = String(wishNumber).padStart(2, '0');

  button.setAttribute('data-year-wish-open', formattedNumber);
  button.setAttribute('aria-label', `Open wish ${wishNumber} for 2027`);
  const numberLabel = button.querySelector<HTMLElement>('.year-wishes__number');
  if (numberLabel) numberLabel.textContent = formattedNumber;
});

const yearWishButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-year-wish-open]'));
const yearWishDialog = document.querySelector<HTMLDialogElement>('[data-year-wish-dialog]');
const yearWishTitle = document.querySelector<HTMLElement>('[data-year-wish-title]');
const yearWishText = document.querySelector<HTMLElement>('[data-year-wish-text]');
const yearWishLetter = document.querySelector<HTMLElement>('.year-wishes__letter');
const yearWishClose = document.querySelector<HTMLButtonElement>('[data-year-wish-close]');
let yearWishScrollPosition = 0;
const yearWishMessages = [
  'People around you with whom you can be 100% yourself.',
  'Great new connections that will stay with you for a long time.',
  'Warm compliments that genuinely make you smile.',
  "Beautiful moments that you'll want to hold onto in your memory.",
  'For every feeling to bring you warmth, not stress.',
  'Purchases that fit you perfectly and make you happy for a long time.',
  "The feeling that your interests matter, even if people around you don't fully get them.",
  'Situations that make you even more experienced, sharper, and stronger.',
  'New places that become your favorites.',
  'Awesome trips, walks, and spontaneous hangouts.',
  'For your skin, hair, and overall well-being to be on point with minimal effort.',
  'Never settle for "good enough" when you can make it top-notch.',
  'A keen instinct  for people -- the ability to see at once with whom you are headed in the same direction, and with whom you are not',
  'Little pleasant surprises just because, for no reason at all.',
  'For your morning alarm to make you smile, not want to fly off to Mars.',
  'Finding a craft or skill you genuinely want to get really good at.',
  "Waking up thinking, \"Let's go, today's going to be a great day.\"",
  'At the end of 2027, looking back and saying, "I really grew and made it happen."',
  'For your dreams to turn into plans, and your plans into reality.',
  'Beautiful sunsets that you actually have time to stop and notice.',
];
const yearWishBorderColors = [
  '#bd5264', '#d17b52', '#bd963f', '#7f9b58', '#4c9a7c',
  '#4e9a9f', '#4d83b4', '#665fa8', '#8a65ae', '#b35e91',
  '#d05f6d', '#a28c48', '#658e67', '#4987a0', '#765a9a',
  '#c17a43', '#5f8c83', '#aa6d52', '#6277a8', '#a95370',
];

yearWishButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const wishNumber = button.getAttribute('data-year-wish-open');
    if (!yearWishDialog || !yearWishTitle || !yearWishText || !yearWishLetter || !wishNumber) return;

    yearWishTitle.textContent = `Wish ${Number(wishNumber)} for your 2027`;
    const wishMessage = yearWishMessages[Number(wishNumber) - 1];
    if (!wishMessage) return;

    yearWishText.textContent = wishMessage;
    yearWishLetter.style.setProperty('--year-wish-accent', yearWishBorderColors[Number(wishNumber) - 1]);
    yearWishScrollPosition = window.scrollY;
    yearWishDialog.showModal();
  });
});

yearWishClose?.addEventListener('click', () => yearWishDialog?.close());
yearWishDialog?.addEventListener('close', () => {
  window.requestAnimationFrame(() => window.scrollTo(0, yearWishScrollPosition));
});
yearWishDialog?.addEventListener('click', (event) => {
  if (event.target === yearWishDialog) yearWishDialog.close();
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
const giftTicketArrows = document.querySelector<HTMLElement>('[data-ticket-arrows]');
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
const giftOpeningSound = document.querySelector<HTMLAudioElement>('[data-gift-opening-sound]');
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
const kittenMeowSound = document.querySelector<HTMLAudioElement>('[data-kitten-meow-sound]');
let giftShakeTimer: number | undefined;
let giftContentTimer: number | undefined;
let giftFinaleTimer: number | undefined;
let gumDrawTimer: number | undefined;
let kittenMeowTimer: number | undefined;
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
  document.body.classList.toggle('gift__music-playing', isPlaying);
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
  if (musicStatus) musicStatus.textContent = 'Press the triangle to start playback.';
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
  window.clearTimeout(kittenMeowTimer);
  kittenMeowTimer = undefined;

  if (kittenPurrSound) {
    kittenPurrSound.pause();
    kittenPurrSound.currentTime = 0;
    kittenPurrSound.volume = 0;
  }
  if (kittenMeowSound) {
    kittenMeowSound.pause();
    kittenMeowSound.currentTime = 0;
    kittenMeowSound.volume = 0;
  }
};

const stopGiftOpeningSound = () => {
  if (!giftOpeningSound) return;

  giftOpeningSound.pause();
  giftOpeningSound.currentTime = 0;
};

const prepareKittenPurrSound = () => {
  if (kittenPurrSound) {
    kittenPurrSound.pause();
    kittenPurrSound.currentTime = 0;
    kittenPurrSound.volume = 0;
    void kittenPurrSound.play().catch(() => {});
  }
  if (kittenMeowSound) {
    kittenMeowSound.pause();
    kittenMeowSound.currentTime = 0;
    kittenMeowSound.volume = 0;
    void kittenMeowSound.play().catch(() => {});
  }
};

const startKittenPurrSound = () => {
  if (kittenPurrSound) {
    if (kittenPurrSound.paused) {
      kittenPurrSound.currentTime = 0;
      void kittenPurrSound.play().catch(() => {});
    }
    kittenPurrSound.volume = .4;
  }
  window.clearTimeout(kittenMeowTimer);
  if (!kittenMeowSound) return;

  kittenMeowTimer = window.setTimeout(() => {
    kittenMeowTimer = undefined;
    if (giftStage !== 1 || giftButton?.getAttribute('aria-expanded') !== 'true') return;

    kittenMeowSound.currentTime = 0;
    kittenMeowSound.volume = .4;
    if (kittenMeowSound.paused) void kittenMeowSound.play().catch(() => {});
  }, 3_000);
};

const resetGiftSurprise = () => {
  window.clearTimeout(giftContentTimer);
  window.clearTimeout(giftFinaleTimer);
  window.clearTimeout(gumDrawTimer);
  stopKittenPurrSound();
  stopGiftOpeningSound();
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
    giftLottery.classList.remove('gift__lottery--vanishing', 'gift__lottery--gum-revealed', 'gift__lottery--music-revealed');
  }
  if (giftTicketArrows) giftTicketArrows.hidden = true;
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
  }, stage === 1 ? 13_000 : stage === 2 ? 8_000 : 4_000);
};

giftButton?.addEventListener('click', () => {
  if (!gift || !giftHint || !giftReveal) return;

  if (gift.classList.contains('gift--shaking')) {
    gift.classList.remove('gift--shaking');
    window.clearTimeout(giftShakeTimer);
    giftShakeTimer = undefined;
    stopKittenPurrSound();
    stopGiftOpeningSound();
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
  if (giftOpeningSound) {
    giftOpeningSound.currentTime = 0;
    void giftOpeningSound.play().catch(() => {});
  }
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
  if (giftTicketArrows) giftTicketArrows.hidden = false;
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
    giftLottery?.classList.toggle('gift__lottery--gum-revealed', isGumPrize);
    giftLottery?.classList.toggle('gift__lottery--music-revealed', isMusicPrize);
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
      if (musicTrackButtons[0]) loadMusicRecord(musicTrackButtons[0]);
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

const treeCanvas = document.querySelector<HTMLButtonElement>('[data-tree-canvas]');
const treeDecorationLayer = document.querySelector<SVGGElement>('[data-tree-decoration-layer]');
const treeDecorationOptions = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-tree-decoration]'));
const treeDecorationStatus = document.querySelector<HTMLElement>('[data-tree-status]');
const treeClearButton = document.querySelector<HTMLButtonElement>('[data-tree-clear]');
const treeGarlandPaths = [
  'M174 151Q240 191 306 151',
  'M147 222Q240 269 333 222',
  'M123 294Q240 344 357 294',
  'M103 358Q240 407 377 358',
  'M98 366Q240 414 382 366',
];
const treeRainbowColors = ['#f3c75e', '#e65d64', '#82cde0', '#a8d58d', '#ef9cb3'];
const keyboardTreePositions = [
  { x: 215, y: 145 },
  { x: 265, y: 185 },
  { x: 201, y: 235 },
  { x: 280, y: 285 },
  { x: 190, y: 330 },
];
const treeSvgNamespace = 'http://www.w3.org/2000/svg';
let selectedTreeDecoration: HTMLButtonElement | undefined;
let treeGarlandCount = 0;
let keyboardTreePositionIndex = 0;

const createTreeSvgElement = (tagName: string) => document.createElementNS(treeSvgNamespace, tagName);

const selectTreeDecoration = (option: HTMLButtonElement) => {
  selectedTreeDecoration = option;
  treeDecorationOptions.forEach((decoration) => {
    decoration.setAttribute('aria-pressed', String(decoration === option));
  });
};

const addTreeStar = (color: string) => {
  if (!treeDecorationLayer) return;
  treeDecorationLayer.querySelector('.tree-studio__placed-star')?.remove();
  const star = createTreeSvgElement('path');
  star.classList.add('tree-studio__placed-star');
  star.setAttribute('d', 'M240 23 247 40 265 41 251 52 256 70 240 60 224 70 229 52 215 41 233 40Z');
  star.setAttribute('fill', color);
  treeDecorationLayer.append(star);
};

const addTreeGarland = (color: string, isRainbow: boolean) => {
  if (!treeDecorationLayer || treeGarlandCount >= treeGarlandPaths.length) return false;
  const garland = createTreeSvgElement('g');
  garland.classList.add('tree-studio__placed-garland');
  const wire = createTreeSvgElement('path');
  wire.classList.add('tree-studio__garland-wire');
  wire.setAttribute('d', treeGarlandPaths[treeGarlandCount] ?? '');
  wire.setAttribute('stroke', color);
  garland.append(wire);

  const firstX = [185, 164, 144, 126, 98][treeGarlandCount] ?? 144;
  const lastX = [295, 316, 336, 354, 382][treeGarlandCount] ?? 336;
  const startY = [157, 229, 301, 365, 366][treeGarlandCount] ?? 301;
  for (let lightIndex = 0; lightIndex < 7; lightIndex += 1) {
    const progress = (lightIndex + 1) / 8;
    const x = firstX + (lastX - firstX) * progress;
    const curveDepth = [34, 41, 44, 49, 48][treeGarlandCount] ?? 44;
    const y = startY + curveDepth * 4 * progress * (1 - progress);
    const light = createTreeSvgElement('circle');
    light.classList.add('tree-studio__garland-light');
    light.setAttribute('cx', String(x));
    light.setAttribute('cy', String(y));
    light.setAttribute('r', '3.2');
    light.setAttribute('fill', isRainbow ? treeRainbowColors[lightIndex % treeRainbowColors.length] ?? color : color);
    light.style.setProperty('--light-delay', `${lightIndex * -.19}s`);
    garland.append(light);
  }

  treeDecorationLayer.append(garland);
  treeGarlandCount += 1;
  return true;
};

const addTreeOrnament = (type: string, color: string, x: number, y: number) => {
  if (!treeDecorationLayer) return;
  const ornament = createTreeSvgElement('g');
  ornament.classList.add('tree-studio__placed-ornament');
  ornament.setAttribute('transform', `translate(${x} ${y})`);

  if (type === 'bauble') {
    const cap = createTreeSvgElement('path');
    cap.setAttribute('d', 'M-4 -9v-4h8v4');
    cap.setAttribute('fill', 'none');
    cap.setAttribute('stroke', '#e8dcae');
    cap.setAttribute('stroke-width', '2');
    const ball = createTreeSvgElement('circle');
    ball.setAttribute('r', '9');
    ball.setAttribute('fill', color);
    ball.setAttribute('stroke', '#fff4d8');
    ball.setAttribute('stroke-opacity', '.78');
    ball.setAttribute('stroke-width', '1.2');
    const shine = createTreeSvgElement('ellipse');
    shine.setAttribute('cx', '-3');
    shine.setAttribute('cy', '-3');
    shine.setAttribute('rx', '2');
    shine.setAttribute('ry', '3');
    shine.setAttribute('fill', '#fff');
    shine.setAttribute('opacity', '.78');
    ornament.append(cap, ball, shine);
  } else if (type === 'snowflake') {
    const snowflake = createTreeSvgElement('g');
    snowflake.setAttribute('fill', 'none');
    snowflake.setAttribute('stroke', color);
    snowflake.setAttribute('stroke-width', '1.8');
    snowflake.setAttribute('stroke-linecap', 'round');
    for (let arm = 0; arm < 3; arm += 1) {
      const branch = createTreeSvgElement('path');
      branch.setAttribute('d', 'M0 -12V12M0 -7l-3 -3M0 -7l3 -3M0 7l-3 3M0 7l3 3');
      branch.setAttribute('transform', `rotate(${arm * 60})`);
      snowflake.append(branch);
    }
    const center = createTreeSvgElement('circle');
    center.setAttribute('r', '1.5');
    center.setAttribute('fill', color);
    center.setAttribute('stroke', 'none');
    snowflake.append(center);
    ornament.append(snowflake);
  } else if (type === 'bell') {
    const bellLoop = createTreeSvgElement('path');
    bellLoop.setAttribute('d', 'M-3 -11V-14a3 3 0 0 1 6 0v3');
    bellLoop.setAttribute('fill', 'none');
    bellLoop.setAttribute('stroke', '#fff0c8');
    bellLoop.setAttribute('stroke-width', '2');
    const bell = createTreeSvgElement('path');
    bell.setAttribute('d', 'M-7 -10C-7 -6 -9 -2 -9 3Q-9 5 -12 8Q-13 10 -10 10H10Q13 10 12 8Q9 5 9 3C9 -2 7 -6 7 -10Z');
    bell.setAttribute('fill', color);
    bell.setAttribute('stroke', '#fff0c8');
    bell.setAttribute('stroke-width', '1.3');
    bell.setAttribute('stroke-linejoin', 'round');
    const bellHighlight = createTreeSvgElement('path');
    bellHighlight.setAttribute('d', 'M-4 -7C-5 -4 -5 0 -5 2');
    bellHighlight.setAttribute('fill', 'none');
    bellHighlight.setAttribute('stroke', '#fff8df');
    bellHighlight.setAttribute('stroke-opacity', '.8');
    bellHighlight.setAttribute('stroke-linecap', 'round');
    bellHighlight.setAttribute('stroke-width', '1.5');
    const bellBand = createTreeSvgElement('path');
    bellBand.setAttribute('d', 'M-11 7Q0 10 11 7');
    bellBand.setAttribute('fill', 'none');
    bellBand.setAttribute('stroke', '#fff0c8');
    bellBand.setAttribute('stroke-width', '1.2');
    const clapper = createTreeSvgElement('circle');
    clapper.setAttribute('cx', '0');
    clapper.setAttribute('cy', '12');
    clapper.setAttribute('r', '2.5');
    clapper.setAttribute('fill', '#fff0c8');
    ornament.append(bellLoop, bell, bellHighlight, bellBand, clapper);
  } else if (type === 'candy') {
    const canePath = 'M-7 11V-3A7 7 0 0 1 7 -3V-5';
    const caneBase = createTreeSvgElement('path');
    caneBase.setAttribute('d', canePath);
    caneBase.setAttribute('fill', 'none');
    caneBase.setAttribute('stroke', '#fff6e8');
    caneBase.setAttribute('stroke-width', '10');
    caneBase.setAttribute('stroke-linecap', 'round');
    const caneStripe = createTreeSvgElement('path');
    caneStripe.setAttribute('d', canePath);
    caneStripe.setAttribute('fill', 'none');
    caneStripe.setAttribute('stroke', color);
    caneStripe.setAttribute('stroke-width', '10');
    caneStripe.setAttribute('stroke-linecap', 'round');
    caneStripe.setAttribute('stroke-dasharray', '4 8');
    ornament.append(caneBase, caneStripe);
  } else if (type === 'bow') {
    const loops = createTreeSvgElement('path');
    loops.setAttribute('d', 'M-2 0C-12 -12 -24 -8 -21 0Q-16 9 -2 3Q12 -12 24 -8Q29 0 2 4Z');
    loops.setAttribute('fill', color);
    loops.setAttribute('stroke', '#fff0d6');
    loops.setAttribute('stroke-width', '1.1');
    const tails = createTreeSvgElement('path');
    tails.setAttribute('d', 'M-4 3-10 15-2 12 1 5 5 14 12 16 5 3Z');
    tails.setAttribute('fill', color);
    tails.setAttribute('stroke', '#fff0d6');
    tails.setAttribute('stroke-width', '1');
    const knot = createTreeSvgElement('circle');
    knot.setAttribute('r', '4');
    knot.setAttribute('fill', '#fff0d6');
    ornament.append(tails, loops, knot);
  }

  treeDecorationLayer.append(ornament);
};

treeDecorationOptions.forEach((option) => {
  const color = option.dataset.decorationColor ?? '#f5c55b';
  option.style.setProperty('--decoration-color', color);
  option.addEventListener('click', () => {
    selectTreeDecoration(option);
    const type = option.dataset.decorationType;
    const name = option.dataset.decorationName ?? 'Decoration';

    if (type === 'star') {
      addTreeStar(color);
      if (treeDecorationStatus) treeDecorationStatus.textContent = 'A golden star is glowing at the top of your tree.';
    } else if (type === 'garland') {
      const added = addTreeGarland(color, option.dataset.decorationMulticolor === 'true');
      if (treeDecorationStatus) {
        treeDecorationStatus.textContent = added
          ? `${name} added — the lights are twinkling!`
          : 'All five garlands are on the tree. Choose another decoration or start over.';
      }
    } else if (treeDecorationStatus) {
      treeDecorationStatus.textContent = `${name} selected. Tap a branch to place it.`;
    }
  });
});

treeCanvas?.addEventListener('click', (event) => {
  if (!selectedTreeDecoration || !treeDecorationLayer) {
    if (treeDecorationStatus) treeDecorationStatus.textContent = 'Choose an ornament below, then tap a branch to place it.';
    return;
  }

  const type = selectedTreeDecoration.dataset.decorationType;
  if (type === 'star' || type === 'garland') return;

  let x: number;
  let y: number;
  if (event.detail === 0) {
    const position = keyboardTreePositions[keyboardTreePositionIndex % keyboardTreePositions.length] ?? keyboardTreePositions[0];
    if (!position) return;
    x = position.x;
    y = position.y;
    keyboardTreePositionIndex += 1;
  } else {
    const bounds = treeCanvas.getBoundingClientRect();
    x = ((event.clientX - bounds.left) / bounds.width) * 480;
    y = ((event.clientY - bounds.top) / bounds.height) * 520;
  }

  const branchHalfWidth = 13 + (y - 65) * .54;
  if (y < 76 || y > 405 || Math.abs(x - 240) > branchHalfWidth) {
    if (treeDecorationStatus) treeDecorationStatus.textContent = 'Tap one of the green branches to place your decoration.';
    return;
  }

  const color = selectedTreeDecoration.dataset.decorationColor ?? '#f5c55b';
  const name = selectedTreeDecoration.dataset.decorationName ?? 'Decoration';
  addTreeOrnament(type ?? 'bauble', color, x, y);
  if (treeDecorationStatus) treeDecorationStatus.textContent = `${name} placed. Keep tapping to add more, or choose another decoration.`;
});

treeClearButton?.addEventListener('click', () => {
  treeDecorationLayer?.replaceChildren();
  treeGarlandCount = 0;
  keyboardTreePositionIndex = 0;
  selectedTreeDecoration = undefined;
  treeDecorationOptions.forEach((option) => option.setAttribute('aria-pressed', 'false'));
  if (treeDecorationStatus) treeDecorationStatus.textContent = 'Your tree is ready for a fresh look. Choose an ornament below.';
});
