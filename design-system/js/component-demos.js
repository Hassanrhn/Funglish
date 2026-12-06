// Catalog interactions. Product code can render the same component states with its own data.
const selectedOptions = (form) => [...form.querySelectorAll('[data-choice]:checked')];

function wireAnswerCheck(form, soundPlayer) {
  const submit = form.querySelector('[data-check-answer]');
  const reset = form.querySelector('[data-reset-answer]');
  const result = form.querySelector('[data-answer-result]');
  const note = form.querySelector('[data-answer-note]');
  const typed = form.querySelector('[data-typed-answer]');
  const selectionStatus = form.querySelector('[data-selection-status]');
  const bank = form.querySelector('.word-bank');
  const line = form.querySelector('.answer-lines');
  const options = [...form.querySelectorAll('[data-choice]')];
  let submitted = false;

  function normalizeAnswer(text) {
    return text.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’‘]/g, "'").replace(/[.!?]+$/, '');
  }

  function isReady() {
    if (typed) return typed.value.trim().length > 0;
    if (bank) return line.children.length > 0;
    return selectedOptions(form).length === Number(form.dataset.selectionCount || 1);
  }

  function clearFeedback() {
    submitted = false;
    submit.disabled = !isReady();
    result.textContent = '';
    result.classList.remove('is-correct', 'is-incorrect');
    note.hidden = true;
    for (const option of options) option.nextElementSibling.classList.remove('is-correct', 'is-incorrect');
    if (selectionStatus) {
      selectionStatus.hidden = selectedOptions(form).length <= Number(form.dataset.selectionCount);
    }
    typed?.removeAttribute('aria-invalid');
    typed?.closest('.field').classList.remove('is-error', 'is-correct');
  }

  form.addEventListener('input', clearFeedback);

  if (bank) {
    form.addEventListener('click', (event) => {
      const word = event.target.closest('button[data-word]');
      if (!word) return;
      const wordId = word.dataset.word;
      if (bank.contains(word)) {
        const answerWord = word.cloneNode(true);
        answerWord.setAttribute('aria-label', `Remove ${word.textContent.trim()}`);
        line.append(answerWord);
        const nextWord = [...bank.children].find((item) => !item.disabled && item !== word);
        (nextWord || answerWord).focus();
        word.disabled = true;
        word.classList.add('is-used');
      } else {
        const source = [...bank.children].find((item) => item.dataset.word === wordId);
        word.remove();
        source.disabled = false;
        source.classList.remove('is-used');
        source.focus();
      }
      clearFeedback();
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitted || !isReady()) return;
    let correct;
    if (typed || bank) {
      const answer = typed ? typed.value : [...line.children].map((word) => word.textContent.trim()).join(' ');
      correct = normalizeAnswer(answer) === normalizeAnswer(form.dataset.expected);
      typed?.setAttribute('aria-invalid', String(!correct));
      typed?.closest('.field').classList.add(correct ? 'is-correct' : 'is-error');
    } else {
      const picked = selectedOptions(form);
      correct = picked.every((option) => option.hasAttribute('data-correct'));
      for (const option of picked) {
        option.nextElementSibling.classList.add(option.hasAttribute('data-correct') ? 'is-correct' : 'is-incorrect');
      }
    }
    submitted = true;
    submit.disabled = true;
    result.textContent = correct ? 'آفرین، پاسخ درسته.' : 'این بار نشد. راهنما رو ببین و دوباره امتحان کن.';
    result.classList.add(correct ? 'is-correct' : 'is-incorrect');
    note.hidden = correct;
    soundPlayer.play(correct ? 'correct' : 'incorrect');
    reset.focus();
  });

  form.addEventListener('reset', (event) => {
    event.preventDefault();
    if (typed) typed.value = '';
    options.forEach((option) => { option.checked = false; });
    if (bank) {
      line.replaceChildren();
      for (const word of bank.children) {
        word.disabled = false;
        word.classList.remove('is-used');
      }
    }
    clearFeedback();
    (typed || options[0] || bank?.firstElementChild)?.focus();
  });
}

function wireMatching(demo, soundPlayer) {
  const tiles = [...demo.querySelectorAll('[data-pair]')];
  const status = demo.querySelector('[data-pair-status]');
  let picked = null;

  function clearPairStates() {
    for (const tile of tiles) {
      tile.classList.remove('is-selected', 'is-incorrect');
      if (!tile.disabled) tile.setAttribute('aria-pressed', 'false');
    }
    picked = null;
  }

  demo.addEventListener('click', (event) => {
    const tile = event.target.closest('button[data-pair]');
    if (!tile || tile.disabled) return;
    if (tile === picked) {
      clearPairStates();
      status.textContent = '';
      return;
    }
    if (!picked || picked.dataset.side === tile.dataset.side) {
      clearPairStates();
      picked = tile;
      tile.classList.add('is-selected');
      tile.setAttribute('aria-pressed', 'true');
      status.textContent = 'حالا همتای این واژه رو انتخاب کن.';
      return;
    }

    const first = picked;
    clearPairStates();
    const correct = first.dataset.pair === tile.dataset.pair;
    for (const item of [first, tile]) {
      item.classList.add(correct ? 'is-correct' : 'is-incorrect');
      item.disabled = correct;
    }
    const next = tiles.find((item) => !item.disabled);
    if (correct) (next || demo.querySelector('[data-reset-pairs]')).focus();
    status.textContent = correct
      ? (next ? 'این جفت درسته.' : 'همه‌ی واژه‌ها رو جفت کردی.')
      : 'این دو واژه همتا نیستند. دوباره امتحان کن.';
    soundPlayer.play(correct ? 'correct' : 'incorrect');
  });

  demo.querySelector('[data-reset-pairs]').addEventListener('click', () => {
    for (const tile of tiles) {
      tile.classList.remove('is-correct');
      tile.disabled = false;
    }
    clearPairStates();
    status.textContent = '';
    tiles[0].focus();
  });
}

function wireListening(player) {
  const clip = player.querySelector('audio');
  const controls = [...player.querySelectorAll('[data-rate]')];
  const status = player.querySelector('[data-playback-status]');
  let active;
  let request = 0;

  function syncPlayback() {
    for (const button of controls) {
      const playing = button === active && !clip.paused;
      button.setAttribute('aria-pressed', String(playing));
      button.classList.toggle('is-playing', playing);
    }
  }

  for (const button of controls) {
    button.addEventListener('click', async () => {
      const currentRequest = ++request;
      if (button === active && !clip.paused) {
        clip.pause();
        return;
      }
      active = button;
      clip.playbackRate = Number(button.dataset.rate);
      clip.currentTime = 0;
      status.textContent = '';
      try {
        await clip.play();
      } catch {
        if (currentRequest === request) status.textContent = 'صدا پخش نشد. متن جمله در دسترسه.';
      }
      syncPlayback();
    });
  }
  for (const event of ['play', 'pause', 'ended']) clip.addEventListener(event, syncPlayback);
  window.addEventListener('hashchange', () => {
    request++;
    clip.pause();
  });
}

function wireEmailExample(form) {
  const email = form.querySelector('input[type="email"]');
  const field = email.closest('.field');
  const status = form.querySelector('[data-email-status]');
  const suggestion = form.querySelector('[data-email-suggestion]');

  function update(isInvalid, message = '') {
    email.setAttribute('aria-invalid', String(isInvalid));
    field.classList.toggle('is-error', isInvalid);
    status.classList.toggle('is-incorrect', isInvalid);
    status.textContent = message;
  }

  email.addEventListener('input', () => {
    update(false);
    suggestion.hidden = true;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const hasExampleTypo = email.value.toLowerCase() === 'learner@example.c';
    const isInvalid = !email.validity.valid || hasExampleTypo;
    suggestion.hidden = !hasExampleTypo;
    update(isInvalid, isInvalid ? 'نشانی ایمیل رو بررسی کن.' : 'قالب ایمیل درسته.');
    if (isInvalid) email.focus();
  });
  suggestion.addEventListener('click', () => {
    email.value = suggestion.textContent.trim();
    update(false, 'پیشنهاد در فیلد قرار گرفت.');
    suggestion.hidden = true;
    email.focus();
  });
}

export function mountComponentDemos({ sounds, syncMute, toPersianDigits }) {
  for (const form of document.querySelectorAll('[data-answer-exercise]')) wireAnswerCheck(form, sounds);
  for (const demo of document.querySelectorAll('[data-match-pairs]')) wireMatching(demo, sounds);
  for (const player of document.querySelectorAll('[data-listening-player]')) wireListening(player);
  for (const form of document.querySelectorAll('[data-email-demo]')) wireEmailExample(form);

  const mobile = document.querySelector('.mobile-preview');
  if (mobile) {
    for (const trigger of mobile.querySelectorAll('[data-open-preview]')) {
      const dialog = document.getElementById(trigger.dataset.openPreview);
      trigger.addEventListener('click', () => dialog.showModal());
      for (const button of dialog.querySelectorAll('[data-close-preview]')) {
        button.addEventListener('click', () => dialog.close());
      }
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    }
    const notificationToggles = mobile.querySelectorAll('[data-preview-notifications]');
    for (const toggle of notificationToggles) {
      toggle.addEventListener('change', () => {
        for (const peer of notificationToggles) peer.checked = toggle.checked;
      });
    }

    const soundToggle = mobile.querySelector('[data-preview-sound]');
    const setPreviewSound = () => { soundToggle.checked = !sounds.muted; };
    soundToggle.addEventListener('change', () => {
      sounds.setMuted(!soundToggle.checked);
      syncMute();
    });
    document.querySelector('#mute-btn').addEventListener('click', setPreviewSound);
    setPreviewSound();

    const audioDemo = mobile.querySelector('.audio-option');
    audioDemo.setAttribute('aria-label', 'نمایش حالت پخش صدا');
    audioDemo.setAttribute('aria-pressed', 'false');
    audioDemo.addEventListener('click', () => {
      const playing = audioDemo.classList.toggle('is-playing');
      audioDemo.setAttribute('aria-pressed', String(playing));
    });
  }

  for (const button of document.querySelectorAll('.field__toggle:not(:disabled)')) {
    if (button.closest('.field.is-disabled')) continue;
    const password = button.closest('.field').querySelector('input[type="password"]');
    if (!password || password.disabled) continue;
    const icon = button.querySelector('img');
    const hiddenIcon = icon.getAttribute('src');
    const visibleIcon = document.querySelector('#icon-src').content.querySelector('[data-name="eye"]').getAttribute('src');
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const revealed = password.type === 'password';
      password.type = revealed ? 'text' : 'password';
      icon.setAttribute('src', revealed ? visibleIcon : hiddenIcon);
      button.setAttribute('aria-pressed', String(revealed));
      button.setAttribute('aria-label', revealed ? 'پنهان کردن رمز' : 'نمایش رمز');
    });
  }

  for (const field of document.querySelectorAll('.field--area')) {
    const counter = field.querySelector('.field__counter');
    const textarea = field.querySelector('textarea');
    if (!counter || !textarea || textarea.disabled) continue;
    textarea.maxLength = 500;
    textarea.addEventListener('input', () => {
      counter.textContent = toPersianDigits(`${textarea.value.length} / ${textarea.maxLength}`);
    });
  }
}
