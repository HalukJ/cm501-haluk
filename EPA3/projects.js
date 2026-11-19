const topic = new URLSearchParams(window.location.search).get('topic');
const field = document.querySelector('#topic');
const allowedTopics = Array.from(field.options, option => option.value);

if (topic && allowedTopics.includes(topic)) {
  field.value = topic;
  for (const item of document.querySelectorAll('[data-topic]')) {
    item.hidden = topic !== 'all' && item.dataset.topic !== topic;
  }
  document.querySelector('#filter-result').textContent =
    'Showing: ' + field.selectedOptions[0].textContent + '.';
}
