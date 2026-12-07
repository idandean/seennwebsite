/* Noa, the order-intake agent page, English (/order-intake-agent.html).

   English twin of js/order-intake-demo.js (the Hebrew page). The two files
   share the same structure, DOM contract and behaviour; only the data, the
   parser's language rules and the strings differ. When you change behaviour,
   change it in both files.

   Four pieces, all in the browser:
   1. the hero's looping "order inbox" animation,
   2. the try-it simulator: a small English order parser over a SAMPLE catalog
      of a coffee-shop supplier. Nothing typed into it leaves the page; it is
      a demonstration of the flow, not the production agent,
   3. the hours-of-typing calculator,
   4. the demo-request form (Web3Forms, same lead plumbing as every other
      form on the site: SeennLeads / SeennLeadSource from js/script.js).

   Respects prefers-reduced-motion: the hero stays on its first scenario and
   the simulator skips its pauses. */
(function () {
  'use strict';

  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SVGNS = 'http://www.w3.org/2000/svg';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(id, cls) {
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('class', 'oi-ico' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS(SVGNS, 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  }
  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, REDUCE ? Math.min(ms, 40) : ms); });
  }
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    try { window.gtag('event', name, params || {}); } catch (e) { /* analytics never breaks the page */ }
  }
  function plural(n, one, many) { return n === 1 ? one : many; }

  /* =====================================================================
     1. Hero animation
     ===================================================================== */
  var HERO = [
    {
      ch: 'whatsapp', icon: 'ic-wa', label: 'WhatsApp', who: "Rosie's Café", time: '5:42 AM',
      text: 'Morning! 24 milk, 10 oat and cups as usual',
      lines: [['Whole milk, half gallon', 'carton', 24, 'ok'], ['Oat milk, 32 oz', 'carton', 10, 'ok'], ['Paper cup, 12 oz', 'same as last order', 10, 'ok']],
      erp: 'In the ERP · order SO-24817', warn: false
    },
    {
      ch: 'phone', icon: 'ic-phone', label: 'Phone call', who: 'Harbor Bistro', time: '7:15 AM',
      text: '“Put me down for six espresso beans and two cases of butter croissants”',
      lines: [['Espresso beans, 2 lb', 'bag', 6, 'ok'], ['Butter croissant, frozen', 'case of 48', 2, 'ok']],
      erp: 'In the ERP · order SO-24818', warn: false
    },
    {
      ch: 'email', icon: 'ic-mail', label: 'Email', who: 'Valley Catering', time: '10:08 PM',
      text: 'Vanilla syrup x4, lids x8, straws x3. Delivery by Thursday.',
      lines: [['Vanilla syrup, 750 ml', 'bottle', 4, 'ok'], ['Lid for 8/12 oz cups', 'sleeve of 100', 8, 'ok'], ['“straws”', 'not in catalog', 3, 'team']],
      erp: '2 lines in · 1 line waiting for the team', warn: true
    }
  ];

  function chip(status) {
    var map = {
      ok: ['oi-chip--ok', 'ic-check', 'Certain'],
      ask: ['oi-chip--ask', 'ic-question', 'Question'],
      team: ['oi-chip--team', 'ic-alert', 'Team']
    };
    var m = map[status];
    var c = el('span', 'oi-chip ' + m[0]);
    c.appendChild(icon(m[1]));
    c.appendChild(document.createTextNode(m[2]));
    return c;
  }

  function initHero() {
    var root = $('#oih');
    if (!root) return;
    var msg = $('.oih-msg', root), chIco = $('.oih-ch', root), meta = $('.oih-meta', root),
      text = $('.oih-text', root), arrow = $('.oih-arrow', root), list = $('.oih-lines', root),
      erp = $('.oih-erp', root), erpText = $('.oih-erp-text', root), erpIco = $('.oih-erp use', root);
    if (REDUCE) return; // first scenario is already rendered, fully visible, in the HTML

    var idx = 0, visible = true, running = false;

    function render(s) {
      chIco.className = 'oih-ch oih-ch--' + s.ch;
      chIco.innerHTML = '';
      chIco.appendChild(icon(s.icon));
      meta.textContent = s.label + ' · ' + s.who + ' · ' + s.time;
      text.textContent = s.text;
      list.innerHTML = '';
      s.lines.forEach(function (l) {
        var li = el('li');
        var name = el('span', 'oih-name', l[0]);
        name.appendChild(el('small', null, l[1]));
        li.appendChild(name);
        li.appendChild(el('span', 'oih-qty', '×' + l[2]));
        li.appendChild(chip(l[3]));
        list.appendChild(li);
      });
      erpText.textContent = s.erp;
      erp.classList.toggle('is-warn', !!s.warn);
      if (erpIco) erpIco.setAttribute('href', s.warn ? '#ic-alert' : '#ic-check-circle');
    }

    function hideAll() {
      [msg, arrow, erp].forEach(function (n) { n.classList.remove('is-in'); });
      $all('li', list).forEach(function (n) { n.classList.remove('is-in'); });
    }

    async function cycle() {
      if (running) return;
      running = true;
      await wait(3600);
      while (true) {
        if (!visible || document.hidden) { await wait(500); continue; }
        hideAll();
        await wait(380);
        idx = (idx + 1) % HERO.length;
        render(HERO[idx]);
        msg.classList.add('is-in');
        await wait(800);
        arrow.classList.add('is-in');
        var items = $all('li', list);
        for (var i = 0; i < items.length; i++) {
          await wait(330);
          items[i].classList.add('is-in');
        }
        await wait(420);
        erp.classList.add('is-in');
        await wait(3400);
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(root);
    }
    cycle();
  }

  /* =====================================================================
     2. Simulator
     ===================================================================== */

  // Sample catalog of a coffee-shop supplier. Keys are words a customer
  // might write, with weights. A key also matches its plural ("cup" ->
  // "cups") and, for longer words, a one-letter typo ("syurp" -> "syrup").
  // '@8oz' style keys are size hints pulled out of the text before tokenising.
  var CATALOG = [
    { sku: 'CF-1001', name: 'Espresso beans, 2 lb', unit: 'bag', keys: { 'coffee': 2, 'espresso': 3, 'bean': 3, 'whole': 1 } },
    { sku: 'CF-1002', name: 'Ground filter coffee, 1 lb', unit: 'bag', keys: { 'coffee': 2, 'ground': 3, 'filter': 3, 'drip': 3 } },
    { sku: 'MK-2001', name: 'Whole milk, half gallon', unit: 'carton', keys: { 'milk': 2, 'whole': 2 } },
    { sku: 'MK-2002', name: 'Oat milk, 32 oz', unit: 'carton', keys: { 'oat': 3, 'oatmilk': 3, 'milk': 1 } },
    { sku: 'MK-2003', name: 'Soy milk, 32 oz', unit: 'carton', keys: { 'soy': 3, 'soya': 3, 'milk': 1 } },
    { sku: 'MK-2004', name: 'Almond milk, 32 oz', unit: 'carton', keys: { 'almond': 2, 'milk': 1 } },
    { sku: 'CP-3008', name: 'Paper cup, 8 oz', unit: 'sleeve of 50', keys: { 'cup': 2, 'small': 2, '@8oz': 3 } },
    { sku: 'CP-3012', name: 'Paper cup, 12 oz', unit: 'sleeve of 50', keys: { 'cup': 2, 'large': 2, 'big': 2, '@12oz': 3 } },
    { sku: 'CP-3100', name: 'Lid for 8/12 oz cups', unit: 'sleeve of 100', keys: { 'lid': 3 } },
    { sku: 'SG-4001', name: 'Sugar packets', unit: 'case of 1,000', keys: { 'sugar': 3 } },
    { sku: 'SG-4002', name: 'Sweetener packets', unit: 'case of 1,000', keys: { 'sweetener': 4 } },
    { sku: 'BK-5001', name: 'Butter croissant, frozen', unit: 'case of 48', keys: { 'croissant': 2, 'butter': 2, 'plain': 2 } },
    { sku: 'BK-5002', name: 'Almond croissant, frozen', unit: 'case of 36', keys: { 'croissant': 2, 'almond': 2 } },
    { sku: 'BK-5003', name: 'Cheese danish, frozen', unit: 'case of 40', keys: { 'danish': 3, 'pastry': 2, 'cheese': 2 } },
    { sku: 'SY-6001', name: 'Vanilla syrup, 750 ml', unit: 'bottle', keys: { 'vanilla': 3, 'syrup': 1 } },
    { sku: 'SY-6002', name: 'Caramel syrup, 750 ml', unit: 'bottle', keys: { 'caramel': 3, 'syrup': 1 } },
    { sku: 'CH-7001', name: 'Cocoa powder, 2 lb', unit: 'bag', keys: { 'cocoa': 3, 'chocolate': 2, 'hot': 1 } },
    { sku: 'NP-8001', name: 'Paper napkins', unit: 'pack of 500', keys: { 'napkin': 3, 'serviette': 3 } },
    { sku: 'ST-8002', name: 'Wooden stir sticks', unit: 'box of 1,000', keys: { 'stirrer': 3, 'stir': 3, 'stick': 2, 'wooden': 1 } },
    { sku: 'TE-9001', name: 'Herbal tea assortment', unit: 'box of 100', keys: { 'tea': 3, 'herbal': 1 } }
  ];
  // Nouns that start a new item when one is already complete ("cups lids").
  var HEADS = ['coffee', 'milk', 'cup', 'lid', 'sugar', 'sweetener', 'croissant', 'danish', 'pastry', 'syrup',
    'cocoa', 'napkin', 'stirrer', 'stick', 'tea'];

  // What this sample customer ordered last time; "as usual" reads from here.
  var CUSTOMER = { name: "Rosie's Café", branch: 'Downtown', contact: 'Rosie' };
  var HISTORY = { 'MK-2001': 24, 'MK-2002': 12, 'CP-3012': 10, 'CF-1001': 4, 'BK-5001': 2, 'SG-4001': 1 };

  // How Noa says each item out loud: [one, many]. Mass items use the same word.
  var SAY = {
    'CF-1001': ['bag of espresso beans', 'bags of espresso beans'], 'CF-1002': ['bag of filter coffee', 'bags of filter coffee'],
    'MK-2001': ['whole milk', 'whole milk'], 'MK-2002': ['oat milk', 'oat milk'],
    'MK-2003': ['soy milk', 'soy milk'], 'MK-2004': ['almond milk', 'almond milk'],
    'CP-3008': ['sleeve of 8 oz cups', 'sleeves of 8 oz cups'], 'CP-3012': ['sleeve of 12 oz cups', 'sleeves of 12 oz cups'],
    'CP-3100': ['sleeve of lids', 'sleeves of lids'], 'SG-4001': ['case of sugar', 'cases of sugar'],
    'SG-4002': ['case of sweetener', 'cases of sweetener'], 'BK-5001': ['case of butter croissants', 'cases of butter croissants'],
    'BK-5002': ['case of almond croissants', 'cases of almond croissants'], 'BK-5003': ['case of cheese danishes', 'cases of cheese danishes'],
    'SY-6001': ['bottle of vanilla syrup', 'bottles of vanilla syrup'], 'SY-6002': ['bottle of caramel syrup', 'bottles of caramel syrup'],
    'CH-7001': ['bag of cocoa powder', 'bags of cocoa powder'], 'NP-8001': ['pack of napkins', 'packs of napkins'],
    'ST-8002': ['box of stir sticks', 'boxes of stir sticks'], 'TE-9001': ['box of herbal tea', 'boxes of herbal tea']
  };
  // How Noa names an item when asking which one: "butter croissants".
  var SHORT = {
    'CF-1001': 'espresso beans', 'CF-1002': 'filter coffee', 'MK-2001': 'whole milk', 'MK-2002': 'oat milk',
    'MK-2003': 'soy milk', 'MK-2004': 'almond milk', 'CP-3008': '8 oz cups', 'CP-3012': '12 oz cups',
    'CP-3100': 'lids', 'SG-4001': 'sugar', 'SG-4002': 'sweetener', 'BK-5001': 'butter croissants',
    'BK-5002': 'almond croissants', 'BK-5003': 'cheese danishes', 'SY-6001': 'vanilla syrup', 'SY-6002': 'caramel syrup',
    'CH-7001': 'cocoa powder', 'NP-8001': 'napkins', 'ST-8002': 'stir sticks', 'TE-9001': 'herbal tea'
  };

  var UNITS = {
    'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'seven': 7, 'eight': 8, 'nine': 9,
    'ten': 10, 'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15, 'sixteen': 16,
    'seventeen': 17, 'eighteen': 18, 'nineteen': 19
  };
  var TENS = { 'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50, 'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90 };
  var USUAL_RE = /\bas usual\b|\bthe usual\b|\busual order\b|\bsame as (?:always|usual|last time|last week|before)\b|\blike always\b|\blike last time\b|\bstanding order\b|\bregular order\b|\bsame order\b|\bsame again\b|\bsame thing\b/;
  var USUAL_WORD = /^(?:as|usual|always|same|again|regular|standing|last|time|week|before|like)$/;
  var NOTE_RE = /\b(?:deliver\w*|tomorrow|today|tonight|morning|afternoon|evening|thanks|thank|thx|hello|hi|hey|order|branch|regards|cheers|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/;
  var UNIT_ONE = /^(?:case|carton|bag|bottle|pack|sleeve|box)$/;
  // Words that can sit next to an item without changing which item it is.
  // Any other word written with the item ("skim milk", "green cups") means
  // the customer may want something else, so Noa asks instead of guessing.
  var FILLER = /^(?:i|we|me|us|my|our|you|it|its|is|are|be|im|ill|id|well|need|needs|want|wants|would|like|please|pls|plz|thanks|thank|thx|ty|can|could|get|got|send|add|put|down|also|the|a|an|of|some|more|another|extra|just|only|to|in|with|here|ok|okay|and|x|ones|cases|cartons|bags|bottles|packs|sleeves|boxes|units|unit|each|gallon|gallons|half|liter|liters|litre|litres|paper|frozen|packet|packets|fresh)$/;
  // A new clause or a delivery note: stop looking for modifiers there.
  var STOP = /^(?:for|by|on|before|after|if|when|so|that|thats|which|because|but|deliver\w*|tomorrow|today|tonight|morning|afternoon|evening|asap|next|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/;
  var ORDER_VERBS = /^(?:(?:hi|hey|hello)\s+)?(?:(?:can|could)\s+(?:i|we|you)\s+(?:get|have|send|add)|(?:i|we)(?:\s+would|d)?\s+(?:need|want|like)(?:\s+to\s+order)?|id\s+like|ill\s+take|well\s+take|(?:please\s+)?(?:send|add|get)|put\s+(?:me|us)\s+down\s+for)\s+(?:(?:me|us|some|also|another|more)\s+)*/;
  // Common words one letter away from a catalog word; never treat them as typos.
  var NOT_TYPOS = /^(?:while|whole|whose|whale|where|better|bitter|batter|place|plane|plant|plans|smell|shall|stall|still|stock|stuck|stack|thick|around|round|found|sound|wound|cheers|stir|sugary|almost|filled|filler|toffee)$/;

  function numWord(t) {
    if (UNITS[t] != null) return { v: UNITS[t], kind: 'u' };
    if (TENS[t] != null) return { v: TENS[t], kind: 't' };
    return null;
  }
  // Optimal-string-alignment distance <= 1 (one insert, delete, change or swap).
  function oneEdit(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0;
    while (i < la && i < lb && a.charAt(i) === b.charAt(i)) i++;
    if (la === lb) {
      if (a.slice(i + 1) === b.slice(i + 1)) return true; // one change
      return a.charAt(i) === b.charAt(i + 1) && a.charAt(i + 1) === b.charAt(i) && a.slice(i + 2) === b.slice(i + 2); // one swap
    }
    return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  function wordMatches(w, key) {
    if (w === key || w === key + 's' || w === key + 'es') return true;
    if (key.charAt(key.length - 1) === 'y' && w === key.slice(0, -1) + 'ies') return true;
    if (w.length >= 5 && key.length >= 5 && !NOT_TYPOS.test(w)) return oneEdit(w, key) || oneEdit(w, key + 's');
    return false;
  }
  function isItemWord(w) {
    return CATALOG.some(function (c) {
      return Object.keys(c.keys).some(function (k) { return k.charAt(0) !== '@' && wordMatches(w, k); });
    });
  }
  function isHead(w) {
    return HEADS.some(function (h) { return wordMatches(w, h); });
  }

  // Number words to digits: "twenty four" -> 24, "two dozen" -> 24,
  // "half a dozen" -> 6, "a dozen" -> 12.
  function convertNumbers(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i], nx = tokens[i + 1], v = null;
      if (t === 'half' && nx === 'a' && tokens[i + 2] === 'dozen') { out.push('6'); i += 2; continue; }
      if (t === 'half' && nx === 'dozen') { out.push('6'); i++; continue; }
      if ((t === 'a' || t === 'an') && nx === 'dozen') { out.push('12'); i++; continue; }
      if (t === 'dozen') { out.push('12'); continue; }
      if (/^\d{1,4}$/.test(t)) v = parseInt(t, 10);
      else {
        var w = numWord(t);
        if (w) {
          v = w.v;
          if (w.kind === 't' && nx) {
            var nw = numWord(nx);
            if (nw && nw.kind === 'u' && nw.v < 10) { v += nw.v; i++; }
          }
        }
      }
      if (v == null) { out.push(t); continue; }
      if (tokens[i + 1] === 'dozen') { v *= 12; i++; }
      out.push(String(v));
    }
    return out;
  }

  var DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function detectDelivery(text) {
    if (/day after tomorrow/.test(text)) return 'the day after tomorrow';
    var day = new RegExp('\\b(by|next)?\\s*(?:on\\s+)?(' + DAYS.join('|') + ')\\b').exec(text);
    if (day) return (day[1] === 'by' ? 'by ' : day[1] === 'next' ? 'next ' : '') + cap(day[2]);
    if (/\btomorrow\b/.test(text)) return /tomorrow\s+(?:morning|am\b|first thing)|first thing tomorrow/.test(text) ? 'tomorrow morning' : 'tomorrow';
    if (/\btoday\b/.test(text)) return 'today';
    return null;
  }
  // "Delivery: Monday" in the ERP, "for delivery on Monday" when spoken.
  function deliveryPhrase(d) { return /^[A-Z]/.test(d) ? 'on ' + d : d; }

  function parseOrder(raw) {
    var pct = {}, pctN = 0;
    var text = String(raw || '')
      .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .toLowerCase();
    var delivery = detectDelivery(text);
    var parts = text.split(/\n|,|;|\+|•|!|\?|\.(?:\s|$)|\s[-–]\s/);
    var lines = [];

    parts.forEach(function (part) {
      part = part.replace(/^\s*[-–*•]\s*/, ' ');
      // A size ("8oz", "12 ounce") stays in place as its own token, so it
      // belongs only to the item it was written next to.
      part = part.replace(/(\d+)\s*-?\s*(?:oz|ounces?)\b/g, function (_, n) { return ' @' + n + 'oz '; });
      // "2% milk" is not whole milk: keep the percentage as a word Noa
      // doesn't know, so she asks.
      part = part.replace(/(\d+(?:\.\d+)?)\s*%/g, function (_, n) { var k = 'pct' + (pctN++); pct[k] = n + '%'; return ' ' + k + ' '; });
      part = part
        .replace(/\b\d+(?:\.\d+)?\s*(?:lbs?|pounds?|kg|g|ml)(?=\s|$)/g, ' ')
        .replace(/(^|\s)[x×*]\s*(?=\d)/g, '$1')
        .replace(/(\d)\s*[x×*](?=\s|$)/g, '$1 ')
        .replace(/&/g, ' and ')
        .replace(/([a-z])-([a-z])/g, '$1 $2');
      var tokens = convertNumbers(part.split(/\s+/).map(function (t) {
        return t.replace(/[^a-z0-9@À-ɏ]/g, '');
      }).filter(Boolean));

      var chunks = [], cur = null;
      function fresh() { return { words: [], qty: null, qtyAt: null, hasItem: false, hasHead: false, qtyAfterItem: false, size: null, unitOne: false }; }
      function flush() { if (cur && (cur.words.length || cur.qty != null)) chunks.push(cur); cur = fresh(); }
      cur = fresh();

      tokens.forEach(function (t) {
        if (t.charAt(0) === '@') { cur.size = t; return; }
        if (/^\d{1,4}$/.test(t)) {
          if (cur.qty != null) flush();
          cur.qty = parseInt(t, 10);
          cur.qtyAt = cur.words.length;
          cur.qtyAfterItem = cur.hasItem;
          return;
        }
        // "and" between two items starts a new line, like a comma.
        if (t === 'and') { if (cur.hasItem) flush(); return; }
        // "a case of croissants": a packaging word in the singular means one.
        if (UNIT_ONE.test(t)) {
          if (cur.hasItem && cur.qty != null) flush();
          if (cur.qty == null) cur.unitOne = true;
          cur.words.push(t);
          return;
        }
        if (isItemWord(t)) {
          var head = isHead(t);
          if (cur.hasItem && ((head && cur.hasHead) || cur.qtyAfterItem)) flush();
          cur.hasItem = true;
          if (head) cur.hasHead = true;
        }
        cur.words.push(t);
      });
      flush();

      chunks.forEach(function (c) {
        var line = resolveChunk(c, pct);
        if (line) lines.push(line);
      });
    });

    // "the usual" with no items at all: repeat the last order. Noa reads it
    // back and asks before entering it.
    var repeat = false;
    if (!lines.length && USUAL_RE.test(text)) {
      repeat = true;
      lines = Object.keys(HISTORY).map(function (sku) {
        var item = CATALOG.filter(function (c) { return c.sku === sku; })[0];
        return { id: 'l' + Math.random().toString(36).slice(2, 8), term: item.name, raw: '', item: item, candidates: [], qty: HISTORY[sku], status: 'ok', ask: null, note: 'same as last order' };
      });
    }

    return { lines: lines, delivery: delivery, repeat: repeat };
  }

  function knownWord(w) {
    return /^\d/.test(w) || isItemWord(w) || FILLER.test(w) || UNIT_ONE.test(w) || USUAL_WORD.test(w);
  }

  // Words Noa doesn't know that sit with the item. English puts them before
  // the noun ("skim milk"), so look from where the quantity was written; if
  // there was none before the item, look just in front of it. Returns the
  // unknown words and the phrase to quote back ("skim milk").
  function extraWords(c, pct) {
    var words = c.words, first = -1;
    for (var i = 0; i < words.length; i++) { if (isItemWord(words[i])) { first = i; break; } }
    if (first < 0) return null;
    var start;
    if (c.qtyAt != null && !c.qtyAfterItem) start = c.qtyAt;
    else { start = first; while (start > 0 && start > first - 2 && !knownWord(words[start - 1]) && !STOP.test(words[start - 1])) start--; }
    var extra = [], span = [];
    for (var j = start; j < words.length; j++) {
      var w = words[j];
      if (j > first && STOP.test(w)) break;
      if (j < first && STOP.test(w)) { extra = []; span = []; continue; }
      if (knownWord(w)) {
        if (isItemWord(w)) span.push(w);
        continue;
      }
      extra.push(w);
      span.push(pct[w] || w);
    }
    return extra.length ? { extra: extra, phrase: span.join(' ') } : null;
  }

  function resolveChunk(c, pct) {
    var joined = c.words.join(' ');
    var usual = USUAL_RE.test(joined);
    var scores = CATALOG.map(function (item) {
      var s = 0;
      Object.keys(item.keys).forEach(function (k) {
        if (k.charAt(0) === '@') { if (c.size === k) s += item.keys[k]; return; }
        if (c.words.some(function (w) { return wordMatches(w, k); })) s += item.keys[k];
      });
      return { item: item, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });

    var term = (c.words.filter(isItemWord)[0]) || joined;
    var qty = c.qty != null ? c.qty : (c.unitOne ? 1 : null);
    var line = { id: 'l' + Math.random().toString(36).slice(2, 8), term: term, raw: joined, item: null, candidates: [], qty: qty, status: 'ok', ask: null, note: '' };

    if (!scores.length) {
      if (qty == null) return null; // a greeting or a note, not an order line
      var name = joined.replace(USUAL_RE, ' ').replace(/\s+/g, ' ').trim().replace(ORDER_VERBS, '').trim();
      name = name.split(' ').map(function (w) { return pct[w] || w; }).join(' ');
      if (name.length < 2 || NOTE_RE.test(name)) return null;
      line.status = 'team';
      line.term = name;
      line.note = 'not in catalog';
      return line;
    }

    var top = scores[0].s;
    var tops = scores.filter(function (x) { return x.s === top; }).map(function (x) { return x.item; });

    // A word Noa doesn't know with the item ("skim milk", "green cups"):
    // the customer may mean another product, so ask, with a way out to the team.
    var ex = extraWords(c, pct);
    if (ex) {
      line.term = ex.phrase;
      line.candidates = scores.slice(0, 3).map(function (x) { return x.item; });
      line.status = 'ask';
      line.ask = 'item';
      line.unsure = true;
      return line;
    }

    if (usual) {
      var pool = tops.length > 1 ? tops : scores.map(function (x) { return x.item; });
      var hit = pool.filter(function (it) { return HISTORY[it.sku] != null; })[0];
      if (hit) {
        line.item = hit;
        if (line.qty == null) line.qty = HISTORY[hit.sku];
        line.note = 'same as last order';
        return line;
      }
    }

    if (tops.length > 1) {
      line.candidates = tops.slice().sort(function (a, b) { return (HISTORY[b.sku] ? 1 : 0) - (HISTORY[a.sku] ? 1 : 0); });
      line.status = 'ask';
      line.ask = 'item';
      return line;
    }

    line.item = tops[0];
    if (line.qty == null) { line.status = 'ask'; line.ask = 'qty'; }
    return line;
  }

  /* ---------- Simulator UI ---------- */
  var EXAMPLES = {
    whatsapp: [
      ['Quick message', 'Morning!\n24 milk, 10 oat\ncups as usual\n2 cases croissants\nCan you deliver tomorrow?'],
      ['Typos, no SKUs', "hi it's rosie from downtown. send 6 coffee, 3 caramel syurp, napkins and 12 large cups. thx"],
      ['Just “the usual”', 'Hi, the usual please']
    ],
    email: [
      ['Branch email', 'Hi,\nPlease send to our Downtown branch:\n- Espresso beans x6\n- Vanilla syrup x4\n- Lids 8\n- 3 boxes of straws\nDelivery by Thursday.\nThanks,\nRosie']
    ],
    phone: [
      ['Short call', 'Hi Noa, put me down for three espresso beans, twenty-four milk, and croissants as usual. Tomorrow morning please'],
      ['Call with a question', 'Morning, I need 12 soy milk, eight sleeves of cups, and two sugar']
    ]
  };
  var CHANNELS = {
    whatsapp: { label: 'WhatsApp', icon: 'ic-wa', head: "Rosie · Rosie's Café", sub: 'WhatsApp Business', placeholder: 'Type an order like a WhatsApp message…', who: 'Rosie' },
    email: { label: 'Email', icon: 'ic-mail', head: "Rosie · Rosie's Café, Downtown", sub: 'Email to the orders inbox', placeholder: 'Type an order email…', who: 'Rosie (email)' },
    phone: { label: 'Phone call', icon: 'ic-phone', head: "Rosie's Café", sub: 'Incoming call · Noa answers', placeholder: 'Type what the customer says on the call…', who: 'Rosie (on the call)' }
  };

  var S = { ch: 'whatsapp', busy: false, lines: [], delivery: null, mode: 'auto', timer: null, secs: 0, done: false };
  // What the visitor did on the page, sent with the demo request so sales has the context.
  var LEAD_CTX = { sim: {}, calc: '' };

  function initSim() {
    var root = $('#oi-sim');
    if (!root) return;
    var convo = $('.oi-convo', root), thread = $('.oi-thread', root), ta = $('#oi-text', root),
      send = $('#oi-send', root), exWrap = $('.oi-examples', root), headName = $('#oi-head-name', root),
      headSub = $('#oi-head-sub', root), callTime = $('.oi-calltime', root), erpBody = $('.oi-erp-body', root),
      foot = $('.oi-erp-foot', root), tabs = $all('.oi-tab', root), modeBtns = $all('.oi-seg button', root),
      psteps = $all('.oi-pstep', root);

    function scrollThread() { thread.scrollTop = thread.scrollHeight; }

    function msg(who, text, opts) {
      opts = opts || {};
      var m = el('div', 'oi-msg oi-msg--' + who);
      if (who !== 'sys') {
        var label = el('span', 'oi-who');
        if (who === 'noa') { label.appendChild(icon('ic-spark')); label.appendChild(document.createTextNode('Noa')); }
        else label.textContent = CHANNELS[S.ch].who;
        m.appendChild(label);
      }
      if (opts.mailhead) m.appendChild(el('span', 'oi-mailhead', opts.mailhead));
      m.appendChild(document.createTextNode(text));
      thread.appendChild(m);
      scrollThread();
      return m;
    }

    // Below 1024px the ERP panel sits under the conversation, out of view.
    // A tappable line in the thread takes the visitor to it.
    function jumpMsg(text) {
      if (window.innerWidth > 1023) return;
      var b = el('button', 'oi-jump');
      b.type = 'button';
      b.appendChild(icon('ic-db'));
      b.appendChild(document.createTextNode(text + ' ↓'));
      b.addEventListener('click', function () {
        $('.oi-erp', root).scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
      });
      thread.appendChild(b);
      scrollThread();
    }

    // Noa's question with answer buttons; resolves with the picked option.
    function choose(question, options, sayOpts) {
      return noaSays(question, sayOpts || { fast: true }).then(function (m) {
        return new Promise(function (resolve) {
          var box = el('div', 'oi-opts');
          options.forEach(function (o) {
            var b = el('button', 'oi-opt', o.label);
            b.type = 'button';
            b.addEventListener('click', function () {
              $all('button', box).forEach(function (x) { x.disabled = true; });
              b.classList.add('is-picked');
              msg('cust', o.answer || o.label);
              resolve(o);
            });
            box.appendChild(b);
          });
          m.appendChild(box);
          scrollThread();
          var first = $('button', box);
          if (first && window.innerWidth > 1023) first.focus({ preventScroll: true });
        });
      });
    }

    async function noaSays(text, opts) {
      var typing = el('div', 'oi-typing');
      typing.setAttribute('aria-label', 'Noa is typing');
      typing.innerHTML = '<i></i><i></i><i></i>';
      thread.appendChild(typing);
      scrollThread();
      await wait(opts && opts.fast ? 450 : 850);
      typing.remove();
      return msg('noa', text, opts);
    }

    function setProgress(n) {
      psteps.forEach(function (p, i) {
        p.classList.toggle('is-done', i < n);
        p.classList.toggle('is-active', i === n);
      });
    }

    function renderEmpty() {
      erpBody.innerHTML = '';
      var e = el('div', 'oi-empty');
      var ic = el('div', 'oi-empty-ico');
      ic.appendChild(icon('ic-db'));
      e.appendChild(ic);
      e.appendChild(el('strong', null, 'No order yet'));
      e.appendChild(el('span', null, 'Send an order as the customer and see what Noa enters in the system.'));
      erpBody.appendChild(e);
      foot.innerHTML = '';
      foot.appendChild(el('span', 'oi-hint', 'Status: waiting for an order'));
      setProgress(-1);
    }

    function renderOrderShell() {
      erpBody.innerHTML = '';
      var meta = el('div', 'oi-ordermeta');
      [['Customer', CUSTOMER.name + ' · ' + CUSTOMER.branch], ['Channel', CHANNELS[S.ch].label], ['Delivery', S.delivery || 'regular delivery route']].forEach(function (p) {
        var s = el('span');
        s.appendChild(document.createTextNode(p[0] + ': '));
        s.appendChild(el('b', null, p[1]));
        meta.appendChild(s);
      });
      erpBody.appendChild(meta);
      var table = el('table', 'oi-table');
      table.innerHTML = '<caption class="sr-only">The order lines as Noa enters them in the system</caption><thead><tr><th class="oi-col-sku" scope="col">SKU</th><th scope="col">Item</th><th scope="col" style="text-align:center">Qty</th><th scope="col">Status</th></tr></thead><tbody></tbody>';
      erpBody.appendChild(table);
      return $('tbody', table);
    }

    function rowFor(line) {
      var tr = el('tr', 'oi-row');
      tr.id = 'row-' + line.id;
      fillRow(tr, line);
      return tr;
    }
    function fillRow(tr, line) {
      tr.innerHTML = '';
      var sku = line.item ? line.item.sku : '—';
      var tdSku = el('td', 'oi-col-sku');
      tdSku.appendChild(el('span', 'oi-sku', sku));
      var tdName = el('td');
      var nm = el('div', 'oi-iname');
      var small;
      if (line.item) {
        nm.appendChild(document.createTextNode(line.item.name));
        small = line.item.unit + (line.note ? ' · ' + line.note : '');
      } else if (line.status === 'ask') {
        nm.appendChild(document.createTextNode('“' + line.term + '”'));
        small = line.candidates.length + ' matching ' + plural(line.candidates.length, 'item', 'items') + ' · Noa is asking';
      } else {
        nm.appendChild(document.createTextNode('“' + line.term + '”'));
        small = line.note;
      }
      nm.appendChild(el('small', null, small));
      nm.appendChild(el('span', 'oi-sku oi-sku-inline', sku));
      tdName.appendChild(nm);
      var tdQty = el('td', 'oi-iqty', line.qty == null ? '?' : String(line.qty));
      var tdSt = el('td');
      tdSt.appendChild(chip(line.status));
      tr.appendChild(tdSku); tr.appendChild(tdName); tr.appendChild(tdQty); tr.appendChild(tdSt);
    }

    function shortName(it) { return SHORT[it.sku] || it.name; }
    // "3 bags of espresso beans", "1 case of sugar", "24 whole milk".
    function spokenItem(l) {
      var s = SAY[l.item.sku];
      return l.qty + ' ' + (s ? (l.qty === 1 ? s[0] : s[1]) : l.item.name);
    }

    async function askLine(line) {
      var q, opts = [];
      if (line.ask === 'item') {
        var c = line.candidates;
        if (line.unsure) {
          q = 'I couldn’t find “' + line.term + '” in the catalog. ' + (c.length > 1 ? 'Did you mean one of these?' : 'Did you mean ' + c[0].name + '?');
        } else if (c.length === 2) {
          q = 'Just to check: ' + shortName(c[0]) + (HISTORY[c[0].sku] ? ', like last time,' : '') + ' or ' + shortName(c[1]) + '?';
        } else {
          q = 'Just to check on “' + line.term + '”: which one?';
        }
        c.forEach(function (it) {
          opts.push({ label: it.name + (HISTORY[it.sku] ? ' (like last time)' : ''), answer: it.name, value: it });
        });
        if (line.unsure) opts.push({ label: 'Something else', answer: 'No, something else', value: null });
      } else {
        var h = HISTORY[line.item.sku];
        var s = SAY[line.item.sku];
        var noun = s ? s[1] : line.item.name;
        q = (s && s[0] === s[1] ? 'How much ' : 'How many ') + noun + ' should I put down?' + (h ? ' Last time you took ' + h + '.' : '');
        var seen = {};
        if (h) { opts.push({ label: h + ' (like last time)', answer: String(h), value: h }); seen[h] = 1; }
        [1, 2, 5, 10].forEach(function (n) { if (!seen[n] && opts.length < 4) { opts.push({ label: String(n), answer: String(n), value: n }); seen[n] = 1; } });
      }
      var o = await choose(q, opts);
      if (line.ask === 'item') {
        if (o.value === null) {
          // Not one of the catalog items: the line goes to the team, nothing is guessed.
          line.item = null;
          line.ask = null;
          line.status = 'team';
          line.note = 'customer asked for something else';
        } else {
          line.item = o.value;
          line.ask = line.qty == null ? 'qty' : null;
          line.note = 'confirmed with the customer';
        }
        line.candidates = [];
      } else {
        line.qty = o.value;
        line.ask = null;
        line.note = line.note || 'quantity confirmed with the customer';
      }
      if (line.status !== 'team') line.status = line.ask ? 'ask' : 'ok';
      var tr = document.getElementById('row-' + line.id);
      if (tr) { fillRow(tr, line); tr.classList.remove('is-flash'); void tr.offsetWidth; tr.classList.add('is-flash'); }
    }

    function summary(lines) {
      return lines.map(function (l) { return '• ' + l.qty + ' × ' + l.item.name; }).join('\n');
    }
    function spokenList(lines) {
      var spoken = lines.map(spokenItem);
      return spoken.length > 1 ? spoken.slice(0, -1).join(', ') + ' and ' + spoken[spoken.length - 1] : spoken[0];
    }
    function teamNoteFor(teamLines) {
      return teamLines.length
        ? '\nI couldn’t find ' + teamLines.map(function (l) { return '“' + l.term + '”'; }).join(', ') + ' in the catalog. Someone from the team will get back to you about ' + plural(teamLines.length, 'it', 'them') + '.'
        : '';
    }

    // Before anything is entered: on a call Noa reads the order back, and a
    // repeat ("the usual") is always confirmed. Resolves true to go ahead.
    async function readBack(okLines, repeat) {
      if (!okLines.length) return true;
      var when = S.delivery ? ', for delivery ' + deliveryPhrase(S.delivery) : '';
      var q;
      if (S.ch === 'phone') {
        q = (repeat ? 'Same as last time: ' : 'So that’s ') + spokenList(okLines) + when + '. Is that right?';
      } else {
        q = 'Your usual order:\n' + summary(okLines) + '\nShall I put it in?';
      }
      var o = await choose(q, [
        { label: S.ch === 'phone' ? 'Yes, that’s right' : 'Yes, exactly that', go: true },
        { label: 'Wait, one change', go: false }
      ], { fast: false });
      if (o.go) return true;
      await noaSays(S.ch === 'phone' ? 'Sure, what should I change?' : 'Sure. Tell me what to change and I’ll update it.', { fast: true });
      return false;
    }

    async function confirmToCustomer(okLines, teamLines, orderNo) {
      var when = S.delivery ? 'Delivery: ' + S.delivery + '.' : 'Delivery on your regular route.';
      var teamNote = teamNoteFor(teamLines);
      if (S.ch === 'phone') {
        // The call already ended (see run); the confirmation goes out as a message.
        return;
      } else if (S.ch === 'email') {
        await noaSays('Hi Rosie,\nYour order is in (' + orderNo + '):\n' + summary(okLines) + '\n' + when + teamNote + '\n\nNoa, orders desk', { mailhead: 'To: Rosie · Subject: Order confirmation ' + orderNo });
      } else {
        await noaSays('Thanks Rosie, got your order:\n' + summary(okLines) + '\n' + when + teamNote);
      }
    }

    function postToErp(okLines, teamLines) {
      var orderNo = 'SO-' + (24820 + Math.floor(Math.random() * 160));
      var clock = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      foot.innerHTML = '';
      var p = el('div', 'oi-posted');
      p.appendChild(icon('ic-check-circle'));
      var t = el('div');
      t.appendChild(document.createTextNode('Order entered in the ERP'));
      var sm = el('small');
      sm.appendChild(document.createTextNode('Order '));
      sm.appendChild(el('bdi', null, orderNo));
      sm.appendChild(document.createTextNode(' · ' + okLines.length + ' ' + plural(okLines.length, 'line', 'lines') + ' entered · ' + clock +
        (teamLines.length ? ' · ' + teamLines.length + ' ' + plural(teamLines.length, 'line', 'lines') + ' sent to the team' : '') + ' · nobody typed it'));
      t.appendChild(sm);
      p.appendChild(t);
      foot.appendChild(p);
      setProgress(4);
      return orderNo;
    }

    function waitForTeam(teamLines) {
      return new Promise(function (resolve) {
        foot.innerHTML = '';
        var w = el('div', 'oi-waiting');
        w.appendChild(icon('ic-alert'));
        w.appendChild(document.createTextNode(
          teamLines.length
            ? 'Waiting for team approval: ' + (teamLines.length === 1 ? '1 line isn’t' : teamLines.length + ' lines aren’t') + ' in the catalog.'
            : 'Mode “Team approves every order”: the order is waiting for one click.'
        ));
        foot.appendChild(w);
        var b = el('button', 'oi-btn oi-btn--ink');
        b.type = 'button';
        b.appendChild(icon('ic-check'));
        b.appendChild(document.createTextNode(teamLines.length ? 'Team approval: enter the rest in the ERP' : 'Team approval: enter it in the ERP'));
        b.addEventListener('click', function () { resolve(); });
        foot.appendChild(b);
      });
    }

    function showAfter() {
      var a = el('div', 'oi-after');
      a.appendChild(el('p', null, 'This is a sample catalog. With your catalog, price lists and customers it works the same way.'));
      var demo = el('a', 'oi-btn oi-btn--gold', 'Request a demo on your orders');
      demo.href = '#demo';
      demo.addEventListener('click', function () { track('noa_sim_cta', { cta: 'demo' }); });
      var again = el('button', 'oi-btn oi-btn--line', 'Try another order');
      again.type = 'button';
      again.addEventListener('click', function () {
        reset('clear');
        if (window.innerWidth > 1023) ta.focus();
        else convo.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' });
      });
      a.appendChild(demo);
      a.appendChild(again);
      foot.appendChild(a);
    }

    function fmtTime(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
    function startTimer() {
      stopTimer();
      S.secs = 0;
      callTime.textContent = '00:00';
      S.timer = setInterval(function () { S.secs++; callTime.textContent = fmtTime(S.secs); }, 1000);
    }
    function stopTimer() { if (S.timer) { clearInterval(S.timer); S.timer = null; } }

    function setBusy(b) {
      S.busy = b;
      ta.disabled = b; send.disabled = b;
      tabs.forEach(function (t) { t.disabled = b; });
      $all('.oi-ex', exWrap).forEach(function (x) { x.disabled = b; });
    }

    function renderExamples() {
      exWrap.innerHTML = '';
      exWrap.appendChild(el('span', 'oi-panel-label', 'Examples:'));
      EXAMPLES[S.ch].forEach(function (ex) {
        var b = el('button', 'oi-ex', ex[0]);
        b.type = 'button';
        b.addEventListener('click', function () { ta.value = ex[1]; ta.focus(); });
        exWrap.appendChild(b);
      });
    }

    // mode: 'example' puts the channel's first example in the box,
    // 'clear' empties it, 'keep' leaves what the visitor typed.
    var hint = null;
    function reset(mode) {
      stopTimer();
      setBusy(false);
      S.done = false;
      thread.innerHTML = '';
      S.lines = [];
      S.delivery = null;
      var ch = CHANNELS[S.ch];
      convo.setAttribute('data-channel', S.ch);
      headName.textContent = ch.head;
      headSub.textContent = ch.sub;
      ta.placeholder = ch.placeholder;
      if (mode === 'example') ta.value = EXAMPLES[S.ch][0][1];
      else if (mode === 'clear') ta.value = '';
      renderExamples();
      if (S.ch === 'phone') {
        msg('sys', 'Incoming call from Rosie’s Café · Noa answers');
        msg('noa', 'Good morning, Rosie! This is Noa. What can I put down for you today?');
        startTimer();
      } else if (S.ch === 'email') {
        msg('sys', 'Email to the orders inbox');
      } else {
        msg('sys', 'Today');
      }
      hint = mode === 'keep' ? null : msg('sys', mode === 'clear'
        ? 'Type an order, or pick an example below.'
        : 'A sample order is ready below. Press “Send to Noa”, or write your own.');
      renderEmpty();
    }

    // Composer back on after an order, so the next one can be typed right away.
    function openComposer(placeholder) {
      setBusy(false);
      if (placeholder) ta.placeholder = placeholder;
    }

    async function run() {
      if (S.busy) return;
      var text = ta.value.trim();
      if (!text) { ta.focus(); return; }
      if (S.done) reset('keep'); // a new order after a finished one starts a fresh conversation
      if (hint) { hint.remove(); hint = null; }
      setBusy(true);
      track('noa_sim_send', { channel: S.ch });
      var heading = S.ch === 'email' ? { mailhead: 'From: Rosie · Rosie’s Café · Subject: Order for the Downtown branch' } : {};
      msg('cust', text, heading);
      ta.value = '';
      setProgress(0);

      var parsed = parseOrder(text);
      S.delivery = parsed.delivery;
      S.lines = parsed.lines;

      if (!S.lines.length) {
        await noaSays('I couldn’t find any items from the sample catalog in that message. Try something like “24 milk, 10 oat milk, cups as usual”. The full item list is under the window.');
        setProgress(-1);
        openComposer();
        return;
      }

      await wait(650);
      setProgress(1);
      var tbody = renderOrderShell();
      for (var i = 0; i < S.lines.length; i++) {
        tbody.appendChild(rowFor(S.lines[i]));
        await wait(240);
      }

      var questions = S.lines.filter(function (l) { return l.status === 'ask'; });
      if (questions.length) {
        setProgress(2);
        foot.innerHTML = '';
        var w = el('div', 'oi-waiting');
        w.appendChild(icon('ic-question'));
        w.appendChild(document.createTextNode('Noa is asking the customer ' + (questions.length === 1 ? 'one question' : questions.length + ' questions') + ' before entering the order.'));
        foot.appendChild(w);
        for (var q = 0; q < questions.length; q++) {
          var line = questions[q];
          while (line.ask) { await askLine(line); }
        }
      }

      setProgress(3);
      var okLines = S.lines.filter(function (l) { return l.status === 'ok'; });
      var teamLines = S.lines.filter(function (l) { return l.status === 'team'; });
      var needsTeam = S.mode === 'team' || teamLines.length > 0;

      if (S.ch === 'phone' || parsed.repeat) {
        foot.innerHTML = '';
        var rb = el('div', 'oi-waiting');
        rb.appendChild(icon('ic-question'));
        rb.appendChild(document.createTextNode(S.ch === 'phone' ? 'Noa reads the order back before entering it.' : 'Noa confirms the usual order with the customer.'));
        foot.appendChild(rb);
        var go = await readBack(okLines, parsed.repeat);
        if (!go) {
          renderEmpty();
          openComposer(S.ch === 'phone' ? 'Type what the customer changes…' : 'Type the change…');
          return;
        }
      }

      var teamNote = teamNoteFor(teamLines);
      if (S.ch === 'phone' && needsTeam) {
        // The caller doesn't stay on the line while the team approves.
        await noaSays('Great, I’ve got it. You’ll get a confirmation by message as soon as it’s in the system. Have a good day, Rosie!' + teamNote);
        msg('sys', 'Call ended');
        stopTimer();
      }

      if (needsTeam) {
        jumpMsg('Waiting for team approval · approve');
        await waitForTeam(teamLines);
      } else {
        foot.innerHTML = '';
        var auto = el('div', 'oi-waiting');
        auto.appendChild(icon('ic-check'));
        auto.appendChild(document.createTextNode('Every line is certain: entering automatically.'));
        foot.appendChild(auto);
        await wait(700);
      }

      var orderNo = postToErp(okLines, teamLines);
      if (S.ch === 'phone' && !needsTeam) {
        await noaSays('Great, the order’s already in the system. Have a good day, Rosie!' + teamNote);
        msg('sys', 'Call ended');
        stopTimer();
      } else {
        await confirmToCustomer(okLines, teamLines, orderNo);
      }
      showAfter();
      jumpMsg('Order is in the system · ' + okLines.length + ' ' + plural(okLines.length, 'line', 'lines') + ' · view');
      track('noa_sim_complete', { channel: S.ch, lines: S.lines.length });
      LEAD_CTX.sim[CHANNELS[S.ch].label] = 1;
      S.done = true;
      openComposer(S.ch === 'phone' ? 'New call: type what the customer says…' : 'Type another order…');
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        if (S.busy) return;
        S.ch = t.getAttribute('data-ch');
        tabs.forEach(function (x) {
          var on = x === t;
          x.setAttribute('aria-selected', on ? 'true' : 'false');
          x.tabIndex = on ? 0 : -1;
        });
        reset('example');
        track('noa_sim_channel', { channel: S.ch });
      });
      t.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        var i = tabs.indexOf(t);
        // LTR: the right arrow moves to the next tab.
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        next.click();
      });
    });

    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        S.mode = b.getAttribute('data-mode');
        modeBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });

    send.addEventListener('click', run);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); }
    });

    reset('example');
  }

  /* =====================================================================
     3. Hours calculator
     ===================================================================== */
  function initCalc() {
    var root = $('#oi-calc');
    if (!root) return;
    var ids = ['orders', 'lines', 'secs', 'days', 'rate'];
    var inputs = {};
    ids.forEach(function (id) { inputs[id] = $('#oi-c-' + id, root); });
    var nf = new Intl.NumberFormat('en-US');
    var nf1 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
    var tracked = false;

    function update(e) {
      var o = +inputs.orders.value, l = +inputs.lines.value, s = +inputs.secs.value, d = +inputs.days.value, r = +inputs.rate.value;
      ids.forEach(function (id) { $('#oi-o-' + id, root).textContent = nf.format(+inputs[id].value); });
      var monthLines = o * l * d;
      var hours = monthLines * s / 3600;
      $('#oi-r-hours', root).textContent = nf.format(Math.round(hours));
      $('#oi-r-days', root).textContent = nf1.format(hours / 8);
      $('#oi-r-daily', root).textContent = nf1.format(o * l * s / 3600);
      $('#oi-r-lines', root).textContent = nf.format(monthLines);
      $('#oi-r-orders', root).textContent = nf.format(o * d);
      var money = Math.round(hours * r / 10) * 10;
      $('#oi-r-money', root).textContent = '$' + nf.format(money);
      if (e) {
        LEAD_CTX.calc = Math.round(hours) + ' hours/month, about $' + money + ' (' + o + ' orders/day x ' + l + ' lines x ' + s + 's x ' + d + ' days, $' + r + '/hour)';
        if (!tracked) { tracked = true; track('noa_calc_used'); }
      }
    }
    ids.forEach(function (id) { inputs[id].addEventListener('input', update); });
    update();
  }

  /* =====================================================================
     4. Demo-request form
     ===================================================================== */
  function initForm() {
    var form = $('#noaDemoForm');
    if (!form) return;
    var btn = $('#noaDemoSubmit'), box = $('#noaDemoMsg');
    var label = btn.textContent;
    var EMPTY = { name: 'Please enter your name', phone: 'Please enter your phone number', email: 'Please enter your email', company: 'Please enter your company name' };
    var fields = $all('input[required], input[type="email"], input[type="tel"]', form);

    function problem(f) {
      var v = f.value.trim();
      if (!v) return f.required ? (EMPTY[f.name] || 'This field is required') : '';
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That email address doesn’t look right';
      if (f.type === 'tel') { var digits = v.replace(/\D/g, '').length; if (digits < 7 || digits > 15) return 'That phone number doesn’t look right'; }
      return '';
    }
    function show(f, text) {
      var id = f.id + '-err', e = document.getElementById(id);
      if (!text) {
        if (e) e.remove();
        f.removeAttribute('aria-invalid');
        f.removeAttribute('aria-describedby');
        return;
      }
      if (!e) { e = el('small', 'oi-err'); e.id = id; f.insertAdjacentElement('afterend', e); }
      e.textContent = text;
      f.setAttribute('aria-invalid', 'true');
      f.setAttribute('aria-describedby', id);
    }
    fields.forEach(function (f) {
      // Check a field when the visitor leaves it, and clear the message as soon as it's fixed.
      f.addEventListener('blur', function () { if (f.value.trim()) show(f, problem(f)); });
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) show(f, problem(f)); });
    });

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      var bad = fields.filter(function (f) { var p = problem(f); show(f, p); return !!p; });
      if (bad.length) {
        bad[0].focus();
        box.textContent = '';
        box.className = 'oi-form-msg';
        return;
      }
      var lead = window.SeennLeads ? window.SeennLeads.begin('noa_demo') : { form: 'noa_demo' };
      if (!lead) return;
      btn.disabled = true;
      btn.textContent = 'Sending…';
      box.className = 'oi-form-msg';
      try {
        var data = new FormData(form);
        if (window.SeennLeadSource) window.SeennLeadSource.addTo(data);
        var tried = Object.keys(LEAD_CTX.sim);
        if (tried.length) data.set('tried_simulator', tried.join(', '));
        if (LEAD_CTX.calc) data.set('calculator', LEAD_CTX.calc);
        var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
        var json = await res.json();
        if (!json.success) throw new Error('submit failed');
        track('generate_lead', { form: 'noa_demo', language: 'en' });
        if (window.SeennLeads) window.SeennLeads.reportConversion(lead, Object.fromEntries(data));
        box.textContent = 'Thanks! We got your request and will be in touch soon to set up your Noa demo.';
        box.className = 'oi-form-msg is-ok';
        form.reset();
      } catch (err) {
        box.textContent = 'Something went wrong. Please try again, or email us at hello@seenn.ai';
        box.className = 'oi-form-msg is-err';
      } finally {
        btn.disabled = false;
        btn.textContent = label;
        if (window.SeennLeads) window.SeennLeads.end(lead);
      }
    });
  }

  /* =====================================================================
     Mobile sticky CTA: shows after the hero, hides at the demo form.
     ===================================================================== */
  function initSticky() {
    var bar = $('#oi-sticky'), hero = $('.oi-hero'), demo = $('#demo'), sim = $('#try');
    if (!bar || !hero || !demo || !('IntersectionObserver' in window)) return;
    var pastHero = false, atDemo = false, inSim = false;
    // The bar would cover the simulator's send button, so it also steps aside there.
    if (sim) new IntersectionObserver(function (e) { inSim = e[0].isIntersecting; apply(); }, { rootMargin: '-20% 0px -20% 0px' }).observe(sim);
    function apply() {
      var on = pastHero && !atDemo && !inSim;
      bar.classList.toggle('is-on', on);
      // Lift the site-wide WhatsApp bubble (#waFloat) above the bar.
      document.body.classList.toggle('oi-sticky-on', on);
      // The bubble would cover the ERP panel on phones; it hides in the simulator.
      document.body.classList.toggle('oi-in-sim', inSim);
    }
    new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; apply(); }).observe(hero);
    new IntersectionObserver(function (e) { atDemo = e[0].isIntersecting; apply(); }, { rootMargin: '0px 0px -30% 0px' }).observe(demo);
  }

  function boot() {
    initHero();
    initSim();
    initCalc();
    initForm();
    initSticky();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // Exposed for the parser tests in the console / tools; not used by the page.
  window.SeennNoaDemo = { parseOrder: parseOrder };
})();
