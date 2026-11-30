const controls = document.querySelector('#measure-controls');
const slider = document.querySelector('#measure');
const value = document.querySelector('#measure-value');
const preview = document.querySelector('#measure-preview');

function updateMeasure() {
  value.value = slider.value + ' ch';
  slider.setAttribute('aria-valuetext', slider.value + ' character units');
  preview.style.maxInlineSize = slider.value + 'ch';
}

slider.addEventListener('input', updateMeasure);
updateMeasure();
controls.hidden = false;
