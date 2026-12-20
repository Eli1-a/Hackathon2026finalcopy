(() => {
  const widget = document.querySelector('.guide-widget');
  if (!widget) return;
  const oldForm = widget.querySelector('.guide-form');
  const form = oldForm.cloneNode(true);
  oldForm.replaceWith(form);
  const log = widget.querySelector('.guide-log');
  const input = form.querySelector('input');
  const guideResponses = { fr: 'Voici les informations pertinentes.', es: 'Aquí tienes la información pertinente.', 'zh-hant': '以下是相關資訊。', 'zh-hans': '以下是相关信息。', ar: 'إليك المعلومات ذات الصلة.' };
  const targets = {
    garage: ['.product-card:nth-child(2)', 'Here are the Garage Doors details.'],
    entry: ['.product-card:nth-child(1)', 'Here are the Entry Doors details.'],
    door: ['#recommended .product-grid', 'Here are the Entry Doors and Garage Doors details.'],
    window: ['.product-card:nth-child(3)', 'Here are the Windows details.'],
    energy: ['.energy-pills', 'Here are the energy-efficiency options.'],
    review: ['#reviews .review-grid', 'Here are the customer reviews.'],
    about: ['#about .feature-copy', 'Here is the company information.'],
    quote: ['#estimate', 'Here is where you can start your quote.']
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    log.insertAdjacentHTML('beforeend', `<div class="guide-bubble user">${question}</div>`);
    const lower = question.toLowerCase();
    const isFinding = /where|find|located|section|page|location|look|see|read|information|info/.test(lower);
    if (!isFinding) { log.insertAdjacentHTML('beforeend', '<div class="guide-bubble">Ask me where to find information on this page, such as “Where can I find windows?”</div>'); input.value = ''; log.scrollTop = log.scrollHeight; return; }
    const key = Object.keys(targets).find((name) => lower.includes(name));
    const [selector, reply] = targets[key || 'quote'];
    const target = document.querySelector(selector);
    document.querySelectorAll('.guide-highlight').forEach((node) => node.classList.remove('guide-highlight'));
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); target.classList.add('guide-highlight'); setTimeout(() => target.classList.remove('guide-highlight'), 4200); }
    log.insertAdjacentHTML('beforeend', `<div class="guide-bubble">${guideResponses[document.documentElement.lang] || reply}</div>`);
    input.value = ''; log.scrollTop = log.scrollHeight;
  });
})();
