(() => {
  const script = document.currentScript;
  const root = new URL('../../', script.src);
  const endpoint = script.dataset.endpoint;
  if (document.querySelector('.meet-hind')) return;

  const topics = [
    ['skyconnect', /sky\s*connect|aviation|3d|animation/, 'SkyConnect brings together UX, 3D, and animation.', 'View SkyConnect', 'projects.html?board=skyconnect'],
    ['tech4ease', /tech\s*4\s*ease|assistive|accessibility/, 'Tech4Ease is a product design and assistive technology project.', 'View Tech4Ease', 'projects.html?board=tech4ease'],
    ['fundraiser', /fundrais|donat|profit|charity|lebanon|reach program|proceeds/, '100% of art profits are donated to Human Appeal’s REACH program through For Lebanon, With Love.', 'View the fundraiser', 'contact.html'],
    ['commission', /commission|custom paint/, 'You can request a custom painting using the commission form linked in the art shop.', 'Open the art shop', 'withLoveHanooode/shop.html'],
    ['shipping', /shipping|ship to|delivery|pickup|collect in person/, 'The shop offers shipping within Canada and pickup by arrangement. Check the shop for an estimate.', 'See shop details', 'withLoveHanooode/shop.html'],
    ['shop', /shop|artwork|available|stock|price|order|buy|reserve/, 'The art shop has the current catalogue, prices in CAD, and reservation details.', 'Browse the art shop', 'withLoveHanooode/shop.html'],
    ['contact', /contact|email|resume|résumé|hire|linkedin/, 'Hind’s public contact information and résumé are on the contact page.', 'View contact details', 'contact.html'],
    ['projects', /portfolio|project|experience|skills|designer/, 'Hind’s portfolio includes interaction and product design projects. The Projects page has the full collection.', 'Browse projects', 'projects.html'],
  ];
  const fallback = 'I can help with Hind’s portfolio, art shop, and fundraiser. I don’t have an answer for that question.';
  const widget = document.createElement('aside');
  widget.className = 'meet-hind';
  widget.setAttribute('aria-label', 'Meet Hind portfolio chat');
  widget.innerHTML = `
    <section class="meet-hind-panel" id="meet-hind-panel" aria-labelledby="meet-hind-heading" hidden>
      <header class="meet-hind-header">
        <strong id="meet-hind-heading">Meet Hind</strong>
        <button type="button" aria-label="Close chat">×</button>
      </header>
      <div class="meet-hind-log" role="log" aria-label="Chat messages">
        <p>Hi! Ask me about Hind’s projects, art shop, or fundraiser.</p>
      </div>
      <div class="meet-hind-suggestions">
        <button type="button">Show me a project</button>
        <button type="button">How can I commission art?</button>
        <button type="button">Where do profits go?</button>
      </div>
      <div class="meet-hind-status" role="status"></div>
      <form class="meet-hind-form">
        <input aria-label="Your question" placeholder="Ask a question…" maxlength="350" required>
        <button type="submit">Send</button>
      </form>
    </section>
    <button class="meet-hind-launcher" type="button" aria-controls="meet-hind-panel" aria-expanded="false">
      <span class="meet-hind-face" aria-hidden="true"></span>
      <strong>Ask Meet Hind</strong>
    </button>`;
  if (script.dataset.mascot) {
    const image = new Image();
    image.alt = '';
    image.addEventListener('load', () => widget.querySelector('.meet-hind-face').append(image), { once: true });
    image.src = new URL(script.dataset.mascot, root);
  }
  document.body.append(widget);

  const panel = widget.querySelector('.meet-hind-panel');
  const launcher = widget.querySelector('.meet-hind-launcher');
  const log = widget.querySelector('.meet-hind-log');
  const form = widget.querySelector('form');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const status = widget.querySelector('[role="status"]');
  let busy = false;

  function toggle(open) {
    panel.hidden = !open;
    widget.toggleAttribute('data-open', open);
    launcher.setAttribute('aria-expanded', String(open));
    (open ? input : launcher).focus();
  }

  function addMessage(message, visitor = false, topic) {
    const line = document.createElement('p');
    line.textContent = message;
    line.toggleAttribute('data-visitor', visitor);
    if (topic) {
      const link = document.createElement('a');
      link.href = new URL(topic[4], root);
      link.textContent = topic[3];
      line.append(document.createElement('br'), link);
    }
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }

  async function ask(question) {
    if (busy || !question.trim()) return;
    busy = true;
    send.disabled = true;
    status.textContent = "";
    addMessage(question, true);
    form.reset();
    const matches = topics.filter(([, pattern]) => pattern.test(question));
    let topic = matches[0];
    let answer = topic?.[2] ?? fallback;
    if (endpoint) {
      status.textContent = 'Typing…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question }),
          signal: AbortSignal.timeout(12000),
        });
        if (!response.ok) throw new Error('Chat request failed');
        const result = await response.json();
        const classifiedTopic = topics.find(([id]) => id === result.topic);
        if (!classifiedTopic && result.topic !== 'unknown') throw new Error('Invalid topic');
        topic = classifiedTopic;
        answer = topic?.[2] ?? fallback;
      } catch {
        status.textContent = 'Live chat is unavailable. Showing the portfolio guide.';
      }
    }
    addMessage(answer, false, topic);
    if (status.textContent === 'Typing…') status.textContent = '';
    busy = false;
    send.disabled = false;
  }

  launcher.addEventListener('click', () => toggle(panel.hidden));
  widget.querySelector('.meet-hind-header button').addEventListener('click', () => toggle(false));
  widget.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) toggle(false);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    ask(input.value.trim());
  });
  widget.querySelectorAll('.meet-hind-suggestions button').forEach((button) => {
    button.addEventListener('click', () => ask(button.textContent));
  });
})();
