import './circle-progress.js';

const progress = document.querySelector('circle-progress');
const valueInput = document.querySelector('#value');
const animateInput = document.querySelector('#animate');
const hideInput = document.querySelector('#hide');

valueInput.addEventListener('input', () => {
  const text = valueInput.value.trim();

  if (/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(text)) {
    const number = Number(text.replace(',', '.'));

    if (Number.isFinite(number)) progress.value = number;
  }
});

valueInput.addEventListener('blur', () => {
  valueInput.value = String(progress.value);
});

valueInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing) valueInput.blur();
});

function syncSwitches() {
  progress.animated = animateInput.checked;
  progress.hidden = hideInput.checked;
}

animateInput.addEventListener('change', syncSwitches);
hideInput.addEventListener('change', syncSwitches);
syncSwitches();
