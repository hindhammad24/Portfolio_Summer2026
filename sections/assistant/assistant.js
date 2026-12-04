(() => {
  const script = document.currentScript;
  const root = new URL('../../', script.src);
  const shopPath = 'withLoveHanooode/shop.html';
  const shopCategories = [
    ['all', 'All', /^(?:all(?: artwork)?|everything)$/, null, /^(?:all(?: artwork)?|everything)$/],
    ['canvases', 'Canvases', /\bcanvas(?:es)?\b/, 'Canvas', /^canvas(?:es)?$/],
    ['cards', 'Cards', /\b(?:greeting )?cards?\b/, 'Greeting Cards', /^(?:greeting )?cards?$/],
    ['pots', 'Pots', /\b(?:pots?|planters?)\b/, 'Pot', /^(?:pots?|planters?)$/],
    ['ornaments', 'Ornaments', /\bornaments?\b/, 'Ornament', /^ornaments?$/],
    ['frames', 'Frames', /\bframe(?:s|d)?\b/, 'Frame', /^(?:frames?|framed art)$/],
    ['tech-art', 'Tech Art', /\btech art\b/, 'Tech Art', /^tech art$/],
  ];
  const categoryPath = (id) => shopPath + '#category-' + id;
  const categoryTopics = shopCategories.map(([id, label, pattern]) => [
    'category-' + id, pattern, 'You can browse ' + (id === 'all' ? 'all artwork' : label.toLowerCase()) + ' in the shop.',
    'Browse ' + (id === 'all' ? 'all artwork' : label.toLowerCase()), categoryPath(id),
  ]);
  let configuredEndpoint;

  async function chatEndpoint() {
    if (script.dataset.endpoint) return new URL(script.dataset.endpoint, root);
    if (configuredEndpoint) return configuredEndpoint;
    const response = await fetch(new URL('chat-config.json', script.src), {
      cache: 'no-cache',
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) throw new Error('Chat configuration unavailable');
    const { endpoint } = await response.json();
    configuredEndpoint = endpoint ? new URL(endpoint, root) : null;
    return configuredEndpoint;
  }
  const artworkTags = {
  "HHH58": "ski skiing skier winter snowboard snow mountain night moon shooting stars lilac blue texture",
  "HHH59": "ski skiing skis winter snow textured night stars moon mountain",
  "HHH56": "ski skiing skiers sunny yellow blue daylight mountain",
  "HHH55": "ski skiing skier moon night pink snow mountain",
  "HHH70": "ornament car hanging snowflake winter",
  "HHH69": "ornament car hanging skier skiing winter",
  "HHH68": "ornament car hanging sardine fish pink green blue",
  "HHH67": "ornament car hanging sardine fish pink green blue",
  "HHH66": "ornament car hanging sardine fish pink green blue",
  "HHH65": "ornament car hanging penguin",
  "HHH64": "ornament car hanging ocean whale tail sun",
  "HHH63": "ornament car hanging heart blue",
  "HHH62": "ornament car hanging candy cane pink red green",
  "HHH61": "ornament car hanging mountain texture",
  "HHH60": "pot palm tree decoration storage",
  "HHH2": "dried flowers gold leaf black frame floral",
  "HHH9": "mountain skiing skier snow winter",
  "HHH8": "lemons houses lemon citrus",
  "HHH17": "sunset water color colour",
  "HHH11": "cactus cacti green",
  "HHH1": "dried flowers leaves floral",
  "HHH48": "pot cactus",
  "HHH51": "pot seashore ocean beach",
  "HHH52": "pot sunrise",
  "HHH53": "pot valley",
  "HHH15": "sheep birds mountain landscape",
  "HHH22": "vancouver mountains mountain lakes lake water",
  "HHH12": "ocean sun seascape",
  "HHH24": "ornament winter snow",
  "HHH44": "ornament winter scarf",
  "HHH43": "ornament winter seashore",
  "HHH40": "ornament winter",
  "HHH38": "ornament winter",
  "HHH37": "card christmas winter snow angels",
  "HHH36": "card christmas winter balcony",
  "HHH35": "card christmas winter skate skater",
  "HHH7": "palestine al aqsa pomegranates jerusalem",
  "HHH46": "palestine al aqsa pomegranate figs dome rock jerusalem",
  "HHH3": "kaaba mecca at peace"
};
  if (document.querySelector('.meet-hind')) return;

  const topics = [
    ['skyconnect', /sky\s*connect|skytrain/, 'SkyConnect brings together UX, 3D, and animation.', 'View SkyConnect', 'projects.html?board=skyconnect'],
    ['tech4ease', /tech\s*4\s*ease|assistive bag/, 'Tech4Ease is a product design and assistive technology project.', 'View Tech4Ease', 'projects.html?board=tech4ease'],
    ['global-kitchen', /global kitchen|cooking game/, 'Global Kitchen Rush is a hand-drawn cooking game Hind designed and programmed from scratch.', 'View Global Kitchen Rush', 'projects.html?board=global-kitchen'],
    ['asa', /arab student association|\basa\b/, 'Hind developed the Arab Student Association’s visual identity through event graphics, illustration, and social media design.', 'View Arab Student Association', 'projects.html?board=asa'],
    ['automata', /automata|cams|linkages/, 'Automata Box Machine is a mechanical scene Hind designed and modelled using linkages and cams to drive movement.', 'View Automata Box Machine', 'projects.html?board=automata'],
    ['5corner', /(?:5|five) corners?|daycare/, 'Hind designed and developed a website and custom visual identity for 5 Corners Daycare.', 'View 5 Corners Daycare', 'projects.html?board=5corner'],
    ['flower', /flower installation|arduino|iat\s*806|currently working|blooming/, 'Hind is building an interactive flower installation for IAT 806 using Arduino, code, and a motor-driven petal mechanism. It is in progress and does not have a project page yet.'],
    ['artist', /artist background|art style|brushstrokes|who is hind|why.*(?:started|start)|withlovehanooode|inspir/, 'Hind works across painting, mixed media, design, and coding. She especially enjoys textured landscapes and visible brushstrokes. Her shop name comes from how she signed messages growing up.'],
    ['education', /master|siat|education|graduat/, 'Hind is on SFU’s SIAT accelerated master’s pathway. Her interests include art installations that move, light up, or respond through projection.'],
    ['order', /checkout|pay for|order request|how do i (?:order|pay)|why.*(?:email|order|pay)/, 'Send an order request first so Hind can confirm availability and shipping. She sends the final total before you pay by e-transfer.', 'Open your bag', 'withLoveHanooode/shop.html#bag'],
    ['fundraiser', /fundrais|donat|profit|charity|lebanon|reach program|proceeds/, '100% of art profits are donated to Human Appeal’s REACH program through For Lebanon, With Love.', 'View the fundraiser', 'contact.html'],
    ['commission', /commission|custom paint/, 'You can request a custom painting using the commission form linked in the art shop.', 'Open the art shop', 'withLoveHanooode/shop.html'],
    ['shipping', /shipping|ship to|delivery|pickup|collect in person/, 'The shop offers shipping within Canada and pickup by arrangement. Check the shop for an estimate.', 'See shop details', 'withLoveHanooode/shop.html'],
    ['shop', /shop|artwork|available|stock|price|order|buy|reserve/, 'The art shop has the current catalogue, prices in CAD, and reservation details.', 'Browse the art shop', 'withLoveHanooode/shop.html'],
    ['contact', /contact|email|resume|résumé|hire|linkedin/, 'Hind’s public contact information and résumé are on the contact page.', 'View contact details', 'contact.html'],
    ['projects', /portfolio|project|experience|skills|designer/, 'You can ask me about SkyConnect, Global Kitchen Rush, Tech4Ease, Arab Student Association, Automata Box Machine, or 5 Corners Daycare.', 'Browse projects', 'projects.html'],
  ];
  const fallback = 'I can help with Hind’s portfolio, art shop, and fundraiser. I don’t have an answer for that question.';
  const pages = Object.assign(Object.create(null), {
    home: 'index.html',
    projects: 'projects.html',
    contact: 'contact.html',
    shop: 'withLoveHanooode/shop.html',
  });
  const projectTopics = topics.filter((topic) => topic[4]?.startsWith('projects.html?board='));
  const storageKey = 'meet-hind:' + root.pathname;
  let state = { open: false, messages: [] };
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.messages)) state = saved;
  } catch {}

  function save() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch {}
  }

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
      <nav class="meet-hind-pages" aria-label="Portfolio pages"></nav>
      <details class="meet-hind-categories">
        <summary>Shop categories</summary>
        <nav class="meet-hind-pages" aria-label="Shop categories"></nav>
      </details>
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
  const pageNav = widget.querySelector('.meet-hind-pages');
  for (const [label, path] of Object.entries(pages)) {
    const link = document.createElement('a');
    link.href = new URL(path, root);
    link.textContent = label[0].toUpperCase() + label.slice(1);
    pageNav.append(link);
  }
  const page = Object.keys(pages).find((id) => location.pathname === new URL(pages[id], root).pathname) || 'home';
  const cartPath = shopPath + '#bag';
  const categoryNav = widget.querySelector('.meet-hind-categories nav');
  for (const [id, label] of shopCategories) {
    const link = document.createElement('a');
    link.href = new URL(categoryPath(id), root);
    link.textContent = label;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      goTo(categoryPath(id));
    });
    categoryNav.append(link);
  }

  function followShopLink() {
    if (page !== 'shop' || document.documentElement.dataset.shopInitialised !== 'true') return;
    if (location.hash === '#bag') {
      if (!document.getElementById('cart-dialog')?.open) document.getElementById('open-cart')?.click();
      return;
    }
    const category = shopCategories.find(([id]) => location.hash === '#category-' + id);
    if (category) {
      const button = Array.from(document.querySelectorAll('#filters button'))
        .find((filter) => filter.textContent.trim() === category[1]);
      if (!button) return;
      const series = document.getElementById('series-filter');
      if (series) series.value = 'all';
      button.click();
      button.focus({ preventScroll: true });
      button.scrollIntoView({ block: 'center' });
      return;
    }
    const id = location.hash.match(/^#artwork-(HHH\d+)$/i)?.[1]?.toUpperCase();
    if (!id) return;
    const findCard = () => Array.from(document.querySelectorAll('.product-id'))
      .find((label) => label.textContent.trim() === 'Artwork ID: ' + id)?.closest('.product-card');
    let card = findCard();
    if (!card) {
      const series = document.getElementById('series-filter');
      const availableOnly = document.getElementById('available-only');
      if (series) series.value = 'all';
      if (availableOnly) availableOnly.checked = false;
      Array.from(document.querySelectorAll('#filters button'))
        .find((button) => button.textContent.trim() === 'All')?.click();
      card = findCard();
    }
    if (card) {
      card.tabIndex = -1;
      card.focus({ preventScroll: true });
      card.scrollIntoView({ block: 'center' });
    }
  }

  function goTo(path) {
    const target = new URL(path, root);
    if (target.href === location.href) followShopLink();
    else location.assign(target);
  }

  if (page === 'shop') {
    const shopReady = new MutationObserver(() => {
      if (document.documentElement.dataset.shopInitialised !== 'true') return;
      shopReady.disconnect();
      followShopLink();
    });
    if (document.documentElement.dataset.shopInitialised === 'true') followShopLink();
    else shopReady.observe(document.documentElement, { attributes: true, attributeFilter: ['data-shop-initialised'] });
    window.addEventListener('hashchange', followShopLink);
  }
  if (page === 'shop') {
    const suggestions = widget.querySelectorAll('.meet-hind-suggestions button');
    suggestions[0].textContent = 'What skiing artwork is available?';
    suggestions[1].textContent = 'How do I order?';
    suggestions[2].textContent = 'What inspires Hind’s art?';
  }
  if (page === 'projects') {
    widget.querySelector('.meet-hind-suggestions button').textContent = 'What projects can I ask about?';
  }

  function toggle(open, focus = true) {
    state.open = open;
    save();
    panel.hidden = !open;
    widget.toggleAttribute('data-open', open);
    launcher.setAttribute('aria-expanded', String(open));
    if (focus) (open ? input : launcher).focus();
  }

  function addMessage(message, visitor = false, topic, remember = true, artworkLinks = [], ai = false) {
    if (remember) {
      state.messages.push({ message, visitor, topicId: topic?.[0], artworkLinks, ai });
      state.messages = state.messages.slice(-24);
      save();
    }
    const line = document.createElement('p');
    line.textContent = message;
    line.toggleAttribute('data-visitor', visitor);
    if (ai) {
      const source = document.createElement('small');
      source.className = 'meet-hind-source';
      source.textContent = 'AI reply';
      line.prepend(source);
    }
    if (topic?.[4]) {
      const link = document.createElement('a');
      link.href = new URL(topic[4], root);
      link.textContent = topic[3];
      line.append(document.createElement('br'), link);
    }
    for (const { id, title } of artworkLinks) {
      if (!/^HHH\d+$/.test(id)) continue;
      const link = document.createElement('a');
      link.href = new URL(shopPath + '#artwork-' + id, root);
      link.textContent = 'View ' + title;
      line.append(document.createElement('br'), link);
    }
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }

  for (const { message, visitor, topicId, artworkLinks, ai } of state.messages) {
    const topic = (topicId?.startsWith('category-') ? categoryTopics : topics).find(([id]) => id === topicId);
    addMessage(message, visitor, topic, false, artworkLinks, ai);
  }
  toggle(Boolean(state.open), false);

  async function findArt(question, category) {
    const descriptions = {
      HHH58: 'Three skiers descend a textured snowy slope under shooting stars and a moon, with pale lilac and blue highlights.',
      HHH59: 'Two pairs of skis stand in textured snow under a starry night sky and moon.',
      HHH56: 'Two skiers descend a sunny mountain with blue and yellow reflections.',
      HHH55: 'A lone skier descends a slope with soft pink highlights on the snow.',
      HHH2: 'Dried flowers are arranged against a black background with gold leaf.',
      HHH7: 'Pomegranates appear with a view of Al-Aqsa Mosque.',
      HHH46: 'The piece depicts Al-Aqsa Mosque and the Dome of the Rock with pomegranates and figs.',
      HHH3: 'The piece depicts the Kaaba.',
    };
    const words = question.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    const terms = words.filter((word) => Object.values(artworkTags).some((tags) => tags.split(' ').includes(word)));
    const specificQuery = /\b(?:available|stock|for sale|artwork|painting|piece|portfolio)\b/.test(question);
    if (!category && !terms.length && !specificQuery && page !== 'shop' && !/^(?:open|show|take)/.test(question)) return null;
    const url = new URL('withLoveHanooode/catalogue.json', root);
    const response = await fetch(url, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
    if (!response.ok) throw new Error('Catalogue unavailable');
    const { artworks } = await response.json();
    const known = artworks.filter((item) => item.status !== 'hidden' && (!category || item.category === category));
    const exact = known.filter((item) => {
      const title = (item.title || item.name || '').toLowerCase();
      return title.length > 5 && question.includes(title);
    });
    if (!category && !terms.length && !exact.length) return null;
    const strongTerms = terms.filter((term) => ['palestine', 'aqsa', 'kaaba', 'jerusalem', 'mecca'].includes(term));
    const matchTerms = strongTerms.length ? strongTerms : terms;
    const categoryPattern = shopCategories.find((entry) => entry[3] === category)?.[2];
    const subjectTerms = matchTerms.filter((term) => !categoryPattern?.test(term));
    const matches = exact.length ? exact : known.filter((item) =>
      (category && !subjectTerms.length) ||
      subjectTerms.some((term) => artworkTags[item.id]?.split(' ').includes(term))
    );
    const available = matches.filter((item) => item.status === 'available' && item.quantity !== 0);
    const names = (items) => items.slice(0, 4).map((item) => item.title || item.name).join(', ');
    if (available.length) {
      const detail = available.length === 1 ? descriptions[available[0].id] : '';
      return {
        text: 'Available in the shop: ' + names(available) + '.' + (detail ? ' ' + detail : ''),
        links: available.slice(0, 4).map(({id, title, name}) => ({id, title: title || name})),
      };
    }
    const sold = matches.filter((item) => item.status === 'sold');
    if (sold.length) return 'Past work on that theme includes ' + names(sold) + '. Those pieces are sold. You can ask about a custom piece.';
    return category ? 'I couldn’t find a matching available item in this category.'
      : 'I couldn’t find an available piece for that theme. You can browse the shop or ask about a commission.';
  }

  async function ask(question) {
    if (busy || !question.trim()) return;
    busy = true;
    send.disabled = true;
    status.textContent = "";
    const history = state.messages.slice(-6).map(({ message, visitor }) => ({
      role: visitor ? 'user' : 'assistant',
      content: message.slice(0, visitor ? 350 : 1200),
    }));
    addMessage(question, true);
    form.reset();
    const normalized = question.toLowerCase().trim();
    const command = normalized.match(/^(?:please )?(?:can you |could you )?(?:take me to|go to|open|bring me to|navigate to)\s+(?:the )?(.+?)[.!?]*$/);
    const destination = command?.[1]?.replace(/ page$/, '');
    const browse = destination ?? normalized.match(/^(?:please )?(?:(?:can|could) (?:i|you) )?(?:show(?: me)?|browse|see|view)\s+(?:me\s+)?(?:the\s+)?(.+?)[.!?]*$/)?.[1] ?? normalized.replace(/[.!?]+$/, '');
    const categoryName = browse.replace(/^(?:the |your |shop )/, '').replace(/ category$/, '');
    const categoryCommand = shopCategories.find((entry) => entry[4].test(categoryName));
    if (categoryCommand) {
      const [id, label] = categoryCommand;
      addMessage('Opening ' + (id === 'all' ? 'all artwork' : label.toLowerCase()) + '…', false, categoryTopics.find(([topicId]) => topicId === 'category-' + id));
      busy = false;
      send.disabled = false;
      goTo(categoryPath(id));
      return;
    }
    if (destination && /^(?:my |shopping )?(?:cart|bag|checkout)$/.test(destination)) {
      addMessage('Opening your bag…');
      busy = false;
      send.disabled = false;
      goTo(cartPath);
      return;
    }
    if (destination) {
      const project = projectTopics.find(([, pattern]) => pattern.test(destination));
      const path = project?.[4] ?? pages[destination === 'art shop' ? 'shop' : destination === 'homepage' ? 'home' : destination];
      if (typeof path === 'string') {
        addMessage(project ? project[2] : 'Opening ' + destination + '…', false, project);
        const url = new URL(path, root);
        busy = false;
        send.disabled = false;
        if (url.href !== location.href) location.assign(url);
        return;
      }
    }

    const activeBoard = new URLSearchParams(location.search).get('board')
      || document.querySelector('.gallery-exhibit.active[data-board]')?.dataset.board;
    const currentProject = /\b(this|that|current) project\b/.test(normalized)
      ? projectTopics.find(([id]) => id === activeBoard) : undefined;
    const namedProject = projectTopics.find(([, pattern]) => pattern.test(normalized));
    let topic = currentProject ?? namedProject ?? topics.find(([, pattern]) => pattern.test(normalized));
    const shopCategory = !currentProject && !namedProject && shopCategories.slice(1)
      .find((entry) => entry[2].test(normalized));
    const categoryTopic = shopCategory && categoryTopics.find(([id]) => id === 'category-' + shopCategory[0]);
    const wantsStock = /\b(?:available|in stock|for sale|sold|reserved|have|buy|left)\b/.test(normalized);
    if (categoryTopic && (!topic || topic[0] === 'shop')) topic = categoryTopic;
    let answer = topic?.[2] ?? fallback;
    let artworkAnswer;
    let artworkLinks = [];
    if (!currentProject && !namedProject &&
        (destination || wantsStock || (page === 'shop' && !topic) || /\b(?:artwork|artworks|painting|paintings|piece|pieces)\b/.test(normalized))
        && !['order', 'commission', 'shipping', 'artist', 'fundraiser'].includes(topic?.[0])) {
      try {
        const category = wantsStock ? shopCategory?.[3] : undefined;
        artworkAnswer = await findArt(normalized, category);
      } catch {
        artworkAnswer = 'I can’t check availability right now. Please check the shop gallery for current stock.';
      }
      if (artworkAnswer) {
        answer = artworkAnswer.text || artworkAnswer;
        artworkLinks = artworkAnswer.links || [];
        if (categoryTopic || !artworkLinks.length) topic = categoryTopic || topics.find(([id]) => id === 'shop');
        else topic = undefined;
      }
    }
    let ai = false;
    if (!artworkAnswer && topic?.[0] !== 'order') {
      status.textContent = 'Typing…';
      try {
        const endpoint = await chatEndpoint();
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question, page, board: activeBoard, history }),
            signal: AbortSignal.timeout(16000),
          });
          if (!response.ok) throw new Error('Chat request failed');
          const result = await response.json();
          if (typeof result.answer !== 'string' || !result.answer.trim() || result.answer.length > 1200) {
            throw new Error('Invalid answer');
          }
          answer = result.answer;
          ai = result.source === 'ai';
        } else {
          status.textContent = 'Using the portfolio guide.';
        }
      } catch {
        status.textContent = 'Live chat is unavailable. Showing the portfolio guide.';
      }
    }
    addMessage(answer, false, topic, true, artworkLinks, ai);
    if (status.textContent === 'Typing…') status.textContent = '';
    busy = false;
    send.disabled = false;
    if (destination && artworkLinks.length === 1) {
      goTo(shopPath + '#artwork-' + artworkLinks[0].id);
    }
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
