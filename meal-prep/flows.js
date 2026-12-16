const theme = document.querySelector('#theme');
const days = document.querySelector('#days');
const params = new URLSearchParams(location.search);

function restore(select, value) {
  if (Array.from(select.options).some(option => option.value === value)) select.value = value;
}

function updateLinks() {
  document.querySelectorAll('[data-flow]').forEach(link => {
    const flow = link.dataset.flow;
    const needsMoreDays = flow === 'repeat' && days.value === '1';
    const count = needsMoreDays ? '3' : days.value;
    if (flow === 'repeat') link.textContent = needsMoreDays ? 'Repeat meals · 3 days' : 'Repeat meals';
    link.href = `${theme.value}.html?flow=${flow}&days=${count}`;
  });
}

function rememberSelection() {
  updateLinks();
  history.replaceState(null, '', `?theme=${theme.value}&days=${days.value}`);
}

restore(theme, params.get('theme'));
restore(days, params.get('days'));
theme.onchange = days.onchange = rememberSelection;
updateLinks();
theme.disabled = days.disabled = false;
window.addEventListener('pageshow', updateLinks);
