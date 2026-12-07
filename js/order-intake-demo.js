/* Noa, the order-intake agent page (/he/order-intake-agent.html).

   Four pieces, all in the browser:
   1. the hero's looping "order inbox" animation,
   2. the try-it simulator: a small Hebrew order parser over a SAMPLE catalog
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

  /* =====================================================================
     1. Hero animation
     ===================================================================== */
  var HERO = [
    {
      ch: 'whatsapp', icon: 'ic-wa', label: 'וואטסאפ', who: 'קפה רחל', time: '05:42',
      text: 'בוקר! 24 חלב, 10 שיבולת וכוסות כמו תמיד',
      lines: [['חלב 3% 1 ליטר', 'קרטון', 24, 'ok'], ['משקה שיבולת שועל 1 ליטר', 'קרטון', 10, 'ok'], ['כוס נייר 12oz', 'כמו בהזמנה הקודמת', 10, 'ok']],
      erp: 'נכנסה ל-ERP · הזמנה SO-24817', warn: false
    },
    {
      ch: 'phone', icon: 'ic-phone', label: 'שיחת טלפון', who: 'ביסטרו הנמל', time: '07:15',
      text: '״תרשמי לי שישה קפה פולים ושני ארגזים קרואסון חמאה״',
      lines: [['קפה פולים אספרסו 1 ק״ג', 'שקית', 6, 'ok'], ['קרואסון חמאה קפוא', 'ארגז 48', 2, 'ok']],
      erp: 'נכנסה ל-ERP · הזמנה SO-24818', warn: false
    },
    {
      ch: 'email', icon: 'ic-mail', label: 'מייל', who: 'קייטרינג הגליל', time: '22:08',
      text: 'סירופ וניל x4, מכסים x8, קשיות x3. אספקה עד חמישי.',
      lines: [['סירופ וניל 750 מ״ל', 'בקבוק', 4, 'ok'], ['מכסה לכוס 8/12oz', 'שרוול 100', 8, 'ok'], ['״קשיות״', 'לא בקטלוג', 3, 'team']],
      erp: '2 שורות נכנסו · שורה אחת ממתינה לצוות', warn: true
    }
  ];

  function chip(status) {
    var map = {
      ok: ['oi-chip--ok', 'ic-check', 'ודאי'],
      ask: ['oi-chip--ask', 'ic-question', 'שאלה ללקוח'],
      team: ['oi-chip--team', 'ic-alert', 'לצוות']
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
  // might write, with weights; '@8oz' style keys are size hints pulled out
  // of the text before tokenising. `head` marks nouns that start a new item.
  var CATALOG = [
    { sku: 'CF-1001', name: 'קפה פולים אספרסו 1 ק״ג', unit: 'שקית', keys: { 'קפה': 2, 'פולים': 3, 'אספרסו': 3, 'coffee': 2, 'beans': 3 } },
    { sku: 'CF-1002', name: 'קפה טחון לפילטר 500 גרם', unit: 'שקית', keys: { 'קפה': 2, 'טחון': 3, 'פילטר': 3, 'coffee': 2, 'ground': 3 } },
    { sku: 'MK-2001', name: 'חלב 3% 1 ליטר', unit: 'קרטון', keys: { 'חלב': 2, 'milk': 2 } },
    { sku: 'MK-2002', name: 'משקה שיבולת שועל 1 ליטר', unit: 'קרטון', keys: { 'שיבולת': 3, 'שועל': 2, 'אוטמיל': 3, 'oat': 3, 'חלב': 1, 'משקה': 1 } },
    { sku: 'MK-2003', name: 'משקה סויה 1 ליטר', unit: 'קרטון', keys: { 'סויה': 3, 'סוייה': 3, 'soy': 3, 'חלב': 1, 'משקה': 1 } },
    { sku: 'MK-2004', name: 'משקה שקדים 1 ליטר', unit: 'קרטון', keys: { 'שקדים': 2, 'almond': 2, 'חלב': 1, 'משקה': 1 } },
    { sku: 'CP-3008', name: 'כוס נייר 8oz', unit: 'שרוול 50', keys: { 'כוס': 2, 'כוסות': 2, 'cup': 2, 'cups': 2, 'קטנות': 2, 'קטנה': 2, 'הקטנות': 2, '@8oz': 3 } },
    { sku: 'CP-3012', name: 'כוס נייר 12oz', unit: 'שרוול 50', keys: { 'כוס': 2, 'כוסות': 2, 'cup': 2, 'cups': 2, 'גדולות': 2, 'גדולה': 2, 'הגדולות': 2, '@12oz': 3 } },
    { sku: 'CP-3100', name: 'מכסה לכוס 8/12oz', unit: 'שרוול 100', keys: { 'מכסה': 3, 'מכסים': 3, 'lid': 3, 'lids': 3 } },
    { sku: 'SG-4001', name: 'סוכר בשקיקים', unit: 'קרטון 1,000', keys: { 'סוכר': 3, 'sugar': 3 } },
    { sku: 'SG-4002', name: 'סוכרזית בשקיקים', unit: 'קרטון 1,000', keys: { 'סוכרזית': 4, 'ממתיק': 3 } },
    { sku: 'BK-5001', name: 'קרואסון חמאה קפוא', unit: 'ארגז 48', keys: { 'קרואסון': 2, 'קרואסונים': 2, 'croissant': 2, 'croissants': 2, 'חמאה': 2 } },
    { sku: 'BK-5002', name: 'קרואסון שקדים קפוא', unit: 'ארגז 36', keys: { 'קרואסון': 2, 'קרואסונים': 2, 'croissant': 2, 'croissants': 2, 'שקדים': 2 } },
    { sku: 'BK-5003', name: 'מאפה גבינה קפוא', unit: 'ארגז 40', keys: { 'מאפה': 2, 'מאפי': 2, 'מאפים': 2, 'גבינה': 2, 'בורקס': 3 } },
    { sku: 'SY-6001', name: 'סירופ וניל 750 מ״ל', unit: 'בקבוק', keys: { 'וניל': 3, 'סירופ': 1, 'vanilla': 3 } },
    { sku: 'SY-6002', name: 'סירופ קרמל 750 מ״ל', unit: 'בקבוק', keys: { 'קרמל': 3, 'סירופ': 1, 'caramel': 3 } },
    { sku: 'CH-7001', name: 'אבקת שוקו 1 ק״ג', unit: 'שקית', keys: { 'שוקו': 3, 'קקאו': 3 } },
    { sku: 'NP-8001', name: 'מפיות נייר', unit: 'חבילה 500', keys: { 'מפיות': 3, 'מפית': 3, 'napkins': 3 } },
    { sku: 'ST-8002', name: 'בוחשים מעץ', unit: 'קופסה 1,000', keys: { 'בוחשים': 3, 'בוחש': 3, 'מקלות': 2 } },
    { sku: 'TE-9001', name: 'תה צמחים מגוון', unit: 'קופסה 100', keys: { 'תה': 3, 'tea': 3 } }
  ];
  var HEADS = ['קפה', 'חלב', 'משקה', 'כוס', 'כוסות', 'מכסה', 'מכסים', 'סוכר', 'סוכרזית', 'ממתיק', 'קרואסון', 'קרואסונים',
    'מאפה', 'מאפי', 'מאפים', 'בורקס', 'סירופ', 'שוקו', 'קקאו', 'מפיות', 'מפית', 'בוחשים', 'בוחש', 'תה',
    'coffee', 'milk', 'cup', 'cups', 'lids', 'sugar', 'croissant', 'croissants', 'tea', 'napkins'];

  // What this sample customer ordered last time; "כמו תמיד" reads from here.
  var CUSTOMER = { name: 'קפה רחל', branch: 'דיזנגוף', contact: 'רחל' };
  var HISTORY = { 'MK-2001': 24, 'MK-2002': 12, 'CP-3012': 10, 'CF-1001': 4, 'BK-5001': 2, 'SG-4001': 1 };

  // How Noa says each item out loud (phone recap), without the pack sizes.
  var SAY = {
    'CF-1001': 'קפה פולים', 'CF-1002': 'קפה טחון', 'MK-2001': 'חלב', 'MK-2002': 'שיבולת שועל',
    'MK-2003': 'משקה סויה', 'MK-2004': 'משקה שקדים', 'CP-3008': 'כוסות 8oz', 'CP-3012': 'כוסות 12oz',
    'CP-3100': 'מכסים', 'SG-4001': 'סוכר', 'SG-4002': 'סוכרזית', 'BK-5001': 'ארגזי קרואסון חמאה',
    'BK-5002': 'ארגזי קרואסון שקדים', 'BK-5003': 'ארגזי מאפה גבינה', 'SY-6001': 'סירופ וניל',
    'SY-6002': 'סירופ קרמל', 'CH-7001': 'שוקו', 'NP-8001': 'מפיות', 'ST-8002': 'בוחשים', 'TE-9001': 'תה'
  };

  var UNITS = {
    'אחד': 1, 'אחת': 1, 'שניים': 2, 'שתיים': 2, 'שני': 2, 'שתי': 2, 'שנים': 2, 'שתים': 2,
    'שלוש': 3, 'שלושה': 3, 'ארבע': 4, 'ארבעה': 4, 'חמש': 5, 'חמישה': 5, 'שש': 6, 'שישה': 6,
    'שבע': 7, 'שבעה': 7, 'שמונה': 8, 'תשע': 9, 'תשעה': 9, 'עשר': 10, 'עשרה': 10
  };
  var TENS = { 'עשרים': 20, 'שלושים': 30, 'ארבעים': 40, 'חמישים': 50, 'שישים': 60, 'שבעים': 70, 'שמונים': 80, 'תשעים': 90, 'מאה': 100 };
  var USUAL_RE = /כמו תמיד|מה שתמיד|כרגיל|הרגיל|ההזמנה הקבועה|הקבועה|אותה הזמנה|אותו דבר|כמו בפעם|כמו פעם|כמו שבוע שעבר|כמו בשבוע שעבר|as usual/;
  var NOTE_RE = /אספקה|משלוח|מחר|היום|יום|שעה|בבוקר|בצהריים|סניף|תודה|שלום|בוקר|היי|הזמנה|להזמין/;
  var UNIT_ONE = /^(?:ארגז|קרטון|שקית|בקבוק|חבילה|שרוול|קופסה|קופסת)$/;
  // Words that can sit next to an item without changing which item it is.
  // Any other word written after the item ("חלב דל", "כוסות ירוקות") means
  // the customer may want something else, so Noa asks instead of guessing.
  var FILLER = /^ו?(?:אני|אנחנו|לי|לנו|גם|עוד|רק|את|של|עם|בבקשה|בקשה|please|תודה|רוצה|רוצים|צריך|צריכה|צריכים|תשלחו|תשלחי|תשלח|תביאו|תביאי|תביא|תוסיפו|תוסיפי|תוסיף|תרשמי|תרשמו|תרשום|לרשום|להזמין|נבקש|אפשר|בערך|כמו|תמיד|פעם|שעברה|שעבר|שבוע|בפעם|הקודמת|זה|זאת|יחידות|יחידה|קרטונים|ארגזים|שקיות|בקבוקים|חבילות|שרוולים|קופסאות|קופסות|ליטר|ליטרים|קילו|גרם)$/;
  var ORDER_VERBS = /^(?:(?:אני|אנחנו)\s+)?(?:רוצה|רוצים|צריך|צריכה|צריכים|תשלחו|תשלחי|תשלח|תביאו|תביאי|תביא|תוסיפו|תוסיפי|תוסיף|תרשמי|תרשמו|תרשום|נבקש)\s+(?:(?:לי|לנו|גם|עוד)\s+)*/;

  function numWord(t) {
    if (UNITS[t] != null) return { v: UNITS[t], kind: 'u' };
    if (TENS[t] != null) return { v: TENS[t], kind: 't' };
    return null;
  }
  function stripVav(t) {
    return (t.length > 2 && t.charAt(0) === 'ו') ? t.slice(1).replace(/^-/, '') : null;
  }
  function variants(w) {
    var out = [w], p = w;
    for (var i = 0; i < 2; i++) {
      if (p.length > 3 && 'והבלמשכ'.indexOf(p.charAt(0)) >= 0) { p = p.slice(1); out.push(p); }
    }
    return out;
  }
  function wordMatches(w, key) {
    return variants(w).some(function (v) {
      return v === key || (key.length >= 4 && v.length >= key.length && v.indexOf(key) === 0);
    });
  }
  function isItemWord(w) {
    return CATALOG.some(function (c) {
      return Object.keys(c.keys).some(function (k) { return k.charAt(0) !== '@' && wordMatches(w, k); });
    });
  }
  function isHead(w) {
    return HEADS.some(function (h) { return wordMatches(w, h); });
  }

  // Turn Hebrew number words into digits: "עשרים וארבע" -> 24, "שתים עשרה" -> 12.
  // "יום שני" stays a day.
  function convertNumbers(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i], vav = false, w = numWord(t);
      if (!w) {
        var s = stripVav(t);
        if (s) { w = numWord(s); if (w) vav = true; }
      }
      var prev = out.length ? out[out.length - 1] : '';
      if (w && /^(?:ו|ב|ל|עד)?יום$/.test(prev)) w = null;
      if (!w) { out.push(t); continue; }
      var v = w.v;
      if (w.kind === 't' && i + 1 < tokens.length) {
        // "עשרים וארבע" and the spoken "עשרים ארבע" both mean 24.
        var nx = stripVav(tokens[i + 1]) || tokens[i + 1];
        var nw = numWord(nx);
        if (nw && nw.kind === 'u' && nw.v < 10) { v += nw.v; i++; }
      } else if (w.kind === 'u' && v < 10 && i + 1 < tokens.length && (tokens[i + 1] === 'עשר' || tokens[i + 1] === 'עשרה')) {
        v += 10; i++;
      }
      out.push((vav ? 'ו' : '') + String(v));
    }
    return out;
  }

  function detectDelivery(text) {
    if (/מחרתיים/.test(text)) return 'מחרתיים';
    var day = /(עד\s+)?(?:ב|ל)?יום\s+(ראשון|שני|שלישי|רביעי|חמישי|שישי)/.exec(text);
    if (day) return (day[1] ? 'עד ' : '') + 'יום ' + day[2];
    if (/מחר/.test(text)) return /בבוקר/.test(text) ? 'מחר בבוקר' : 'מחר';
    if (/היום/.test(text)) return 'היום';
    return null;
  }

  function parseOrder(raw) {
    var text = String(raw || '')
      .replace(/[֑-ׇ]/g, '')
      .replace(/[״“”]/g, '"').replace(/[׳‘’]/g, "'")
      .toLowerCase();
    var delivery = detectDelivery(text);
    var parts = text.split(/\n|,|;|،|\+|•|!|\?|\.(?:\s|$)|\s[-–]\s/);
    var lines = [];

    parts.forEach(function (part) {
      part = part.replace(/^\s*[-–*•]\s*/, ' ');
      // A size ("8oz") stays in place as its own token, so it belongs only to
      // the item it was written next to.
      part = part.replace(/(\d+)\s*(?:oz|אונקיות|אונקיה|אונ'|אונס)/g, function (_, n) { return ' @' + n + 'oz '; });
      part = part
        .replace(/\d+(?:\.\d+)?\s*%/g, ' ')
        .replace(/\d+(?:\.\d+)?\s*(?:ק"ג|קג|גרם|מ"ל|מל)(?=\s|$)/g, ' ')
        .replace(/(^|\s)1\s*ליטר/g, ' ')
        .replace(/[x×*]\s*(?=\d)/g, ' ')
        .replace(/(\d)\s*[x×*](?=\s|$)/g, '$1 ')
        .replace(/[()[\]:"']/g, ' ');
      var tokens = convertNumbers(part.split(/\s+/).filter(Boolean));

      var chunks = [], cur = null;
      function fresh() { return { words: [], qty: null, hasItem: false, hasHead: false, qtyAfterItem: false, size: null, unitOne: false }; }
      function flush() { if (cur && (cur.words.length || cur.qty != null)) chunks.push(cur); cur = fresh(); }
      cur = fresh();

      tokens.forEach(function (t) {
        if (t.charAt(0) === '@') { cur.size = t; return; }
        var m = /^(ו)?-?(\d{1,4})$/.exec(t);
        if (m) {
          if (cur.qty != null || (m[1] && cur.hasItem)) flush();
          cur.qty = parseInt(m[2], 10);
          cur.qtyAfterItem = cur.hasItem;
          return;
        }
        // "וארגז" / "ארגז": a packaging word in the singular starts a new item
        // when the current one is complete, and means a quantity of one.
        var unitTok = t.charAt(0) === 'ו' && UNIT_ONE.test(t.slice(1)) ? t.slice(1) : (UNIT_ONE.test(t) ? t : null);
        if (unitTok) {
          if (cur.hasItem && (t !== unitTok || cur.qty != null)) flush();
          if (cur.qty == null) cur.unitOne = true;
          cur.words.push(unitTok);
          return;
        }
        var bare = t, vav = false;
        if (t.charAt(0) === 'ו' && t.length > 2 && isItemWord(t.slice(1))) { bare = t.slice(1); vav = true; }
        if (isItemWord(bare)) {
          var head = isHead(bare);
          if (cur.hasItem && (vav || (head && cur.hasHead) || cur.qtyAfterItem)) flush();
          cur.hasItem = true;
          if (head) cur.hasHead = true;
        }
        cur.words.push(bare);
      });
      flush();

      chunks.forEach(function (c) {
        var line = resolveChunk(c);
        if (line) lines.push(line);
      });
    });

    // "כמו תמיד" / "ההזמנה הקבועה" with no items at all: repeat the last
    // order. Noa reads it back and asks before entering it.
    var repeat = false;
    if (!lines.length && USUAL_RE.test(text)) {
      repeat = true;
      lines = Object.keys(HISTORY).map(function (sku) {
        var item = CATALOG.filter(function (c) { return c.sku === sku; })[0];
        return { id: 'l' + Math.random().toString(36).slice(2, 8), term: item.name, raw: '', item: item, candidates: [], qty: HISTORY[sku], status: 'ok', ask: null, note: 'כמו בהזמנה הקודמת' };
      });
    }

    return { lines: lines, delivery: delivery, repeat: repeat };
  }

  // Words written after the first item word that are not part of any item,
  // not a number, unit or filler: "חלב דל" -> ['דל']. Stops at a clause
  // ("שיגיע מחר") or a delivery note.
  function extraWords(words) {
    var start = -1;
    for (var i = 0; i < words.length; i++) { if (isItemWord(words[i])) { start = i; break; } }
    if (start < 0) return [];
    var out = [];
    for (var j = start + 1; j < words.length; j++) {
      var w = words[j];
      if (/^ו?-?\d/.test(w) || isItemWord(w) || (stripVav(w) && isItemWord(stripVav(w)))) continue;
      if (FILLER.test(w) || UNIT_ONE.test(w) || USUAL_RE.test(w)) continue;
      if (NOTE_RE.test(w) || /^ו?ש[יתנא]/.test(w)) break; // "ושיגיע", "שתגיע": a new clause
      out.push(w);
    }
    return out;
  }

  function resolveChunk(c) {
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
      if (name.length < 2 || NOTE_RE.test(name)) return null;
      line.status = 'team';
      line.term = name;
      line.note = 'לא נמצא בקטלוג';
      return line;
    }

    var top = scores[0].s;
    var tops = scores.filter(function (x) { return x.s === top; }).map(function (x) { return x.item; });

    // A word Noa doesn't know next to the item ("חלב דל", "כוסות ירוקות"):
    // the customer may mean another product, so ask, with a way out to the team.
    var extra = extraWords(c.words);
    if (extra.length) {
      line.term = term + ' ' + extra.join(' ');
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
        line.note = 'כמו בהזמנה הקודמת';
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
      ['הודעה מהירה', 'בוקר טוב!\n24 חלב, 10 שיבולת שועל\nכוסות כמו תמיד\n2 ארגזים קרואסונים\nאפשר להביא מחר?'],
      ['עם שגיאות ובלי מק״טים', 'היי זה רחל מדיזנגוף. תשלחו 6 קפה, 3 סרופ קרמל, מפיות ו12 כוסות גדולות. תודה'],
      ['רק ״כמו תמיד״', 'היי, ההזמנה הקבועה בבקשה']
    ],
    email: [
      ['מייל מסניף', 'שלום,\nנבקש להזמין לסניף דיזנגוף:\n- קפה פולים אספרסו x6\n- סירופ וניל x4\n- מכסים 8\n- 3 קופסאות קשיות\nאספקה עד יום חמישי.\nתודה,\nרחל']
    ],
    phone: [
      ['שיחה קצרה', 'היי נועה, תרשמי לי שלושה קפה פולים, עשרים וארבע חלב, וקרואסונים כמו תמיד. ושיגיע מחר בבוקר'],
      ['שיחה עם שאלה', 'בוקר טוב, אני צריכה 12 חלב סויה, שמונה שרוולים כוסות, ושני סוכר']
    ]
  };
  var CHANNELS = {
    whatsapp: { label: 'וואטסאפ', icon: 'ic-wa', head: 'רחל · קפה רחל', sub: 'וואטסאפ עסקי', placeholder: 'כתבו הזמנה כמו בוואטסאפ…', who: 'רחל' },
    email: { label: 'מייל', icon: 'ic-mail', head: 'רחל · קפה רחל, סניף דיזנגוף', sub: 'מייל נכנס לתיבת ההזמנות', placeholder: 'כתבו מייל הזמנה…', who: 'רחל (מייל)' },
    phone: { label: 'שיחת טלפון', icon: 'ic-phone', head: 'קפה רחל', sub: 'שיחה נכנסת · נועה עונה', placeholder: 'כתבו מה הלקוחה אומרת בטלפון…', who: 'רחל (בשיחה)' }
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
        if (who === 'noa') { label.appendChild(icon('ic-spark')); label.appendChild(document.createTextNode('נועה')); }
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
      typing.setAttribute('aria-label', 'נועה מקלידה');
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
      e.appendChild(el('strong', null, 'עוד אין הזמנה'));
      e.appendChild(el('span', null, 'שלחו הזמנה מצד הלקוח, וראו מה נועה מכניסה למערכת.'));
      erpBody.appendChild(e);
      foot.innerHTML = '';
      foot.appendChild(el('span', 'oi-hint', 'סטטוס: ממתינה להזמנה'));
      setProgress(-1);
    }

    function renderOrderShell() {
      erpBody.innerHTML = '';
      var meta = el('div', 'oi-ordermeta');
      [['לקוח', CUSTOMER.name + ' · ' + CUSTOMER.branch], ['ערוץ', CHANNELS[S.ch].label], ['אספקה', S.delivery || 'לפי סבב החלוקה הקבוע']].forEach(function (p) {
        var s = el('span');
        s.appendChild(document.createTextNode(p[0] + ': '));
        s.appendChild(el('b', null, p[1]));
        meta.appendChild(s);
      });
      erpBody.appendChild(meta);
      var table = el('table', 'oi-table');
      table.innerHTML = '<caption class="sr-only">שורות ההזמנה כפי שנועה מכניסה אותן למערכת</caption><thead><tr><th class="oi-col-sku" scope="col">מק״ט</th><th scope="col">פריט</th><th scope="col" style="text-align:center">כמות</th><th scope="col">סטטוס</th></tr></thead><tbody></tbody>';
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
        nm.appendChild(document.createTextNode('״' + line.term + '״'));
        small = line.candidates.length + ' פריטים מתאימים · נועה שואלת';
      } else {
        nm.appendChild(document.createTextNode('״' + line.term + '״'));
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

    // How Noa names an item in a question: "קרואסון חמאה", not "ארגזי קרואסון חמאה".
    function shortName(it) { return (SAY[it.sku] || it.name).replace(/^ארגזי /, ''); }

    async function askLine(line) {
      var q, opts = [];
      if (line.ask === 'item') {
        var c = line.candidates;
        if (line.unsure) {
          q = 'את ״' + line.term + '״ לא מצאתי בקטלוג. ' + (c.length > 1 ? 'התכוונת לאחד מאלה?' : 'התכוונת ל' + c[0].name + '?');
        } else if (c.length === 2) {
          q = 'רק לוודא: ' + shortName(c[0]) + (HISTORY[c[0].sku] ? ', כמו בפעם הקודמת,' : '') + ' או ' + shortName(c[1]) + '?';
        } else {
          q = 'רק לוודא לגבי ״' + line.term + '״: איזה מהם?';
        }
        c.forEach(function (it) {
          opts.push({ label: it.name + (HISTORY[it.sku] ? ' (כמו בפעם הקודמת)' : ''), answer: it.name, value: it });
        });
        if (line.unsure) opts.push({ label: 'משהו אחר', answer: 'לא, משהו אחר', value: null });
      } else {
        var h = HISTORY[line.item.sku];
        q = 'כמה ' + (SAY[line.item.sku] || line.item.name) + ' לרשום?' + (h ? ' בפעם הקודמת לקחתם ' + h + '.' : '');
        var seen = {};
        if (h) { opts.push({ label: h + ' (כמו בפעם הקודמת)', answer: String(h), value: h }); seen[h] = 1; }
        [1, 2, 5, 10].forEach(function (n) { if (!seen[n] && opts.length < 4) { opts.push({ label: String(n), answer: String(n), value: n }); seen[n] = 1; } });
      }
      var o = await choose(q, opts);
      if (line.ask === 'item') {
        if (o.value === null) {
          // Not one of the catalog items: the line goes to the team, nothing is guessed.
          line.item = null;
          line.ask = null;
          line.status = 'team';
          line.note = 'הלקוחה ביקשה פריט אחר';
        } else {
          line.item = o.value;
          line.ask = line.qty == null ? 'qty' : null;
          line.note = 'אושר מול הלקוחה';
        }
        line.candidates = [];
      } else {
        line.qty = o.value;
        line.ask = null;
        line.note = line.note || 'כמות אושרה מול הלקוחה';
      }
      if (line.status !== 'team') line.status = line.ask ? 'ask' : 'ok';
      var tr = document.getElementById('row-' + line.id);
      if (tr) { fillRow(tr, line); tr.classList.remove('is-flash'); void tr.offsetWidth; tr.classList.add('is-flash'); }
    }

    function summary(lines) {
      return lines.map(function (l) { return '• ' + l.qty + ' × ' + l.item.name; }).join('\n');
    }
    function spokenList(lines) {
      var spoken = lines.map(function (l) { return l.qty + ' ' + (SAY[l.item.sku] || l.item.name); });
      return spoken.length > 1 ? spoken.slice(0, -1).join(', ') + ' ו-' + spoken[spoken.length - 1] : spoken[0];
    }
    function teamNoteFor(teamLines) {
      return teamLines.length
        ? '\nאת ' + teamLines.map(function (l) { return '״' + l.term + '״'; }).join(', ') + ' לא מצאתי בקטלוג. מישהו מהצוות יחזור אלייך לגבי זה.'
        : '';
    }

    // Before anything is entered: on a call Noa reads the order back, and a
    // repeat ("ההזמנה הקבועה") is always confirmed. Resolves true to go ahead.
    async function readBack(okLines, repeat) {
      if (!okLines.length) return true;
      var when = S.delivery ? ', לאספקה ' + S.delivery : '';
      var q;
      if (S.ch === 'phone') {
        q = (repeat ? 'כמו בפעם הקודמת: ' : 'אז רשמתי: ') + spokenList(okLines) + when + '. נכון?';
      } else {
        q = 'ההזמנה הקבועה שלכם:\n' + summary(okLines) + '\nלרשום כמו בפעם הקודמת?';
      }
      var o = await choose(q, [
        { label: S.ch === 'phone' ? 'כן, נכון' : 'כן, בדיוק ככה', go: true },
        { label: 'רגע, יש שינוי', go: false }
      ], { fast: false });
      if (o.go) return true;
      await noaSays(S.ch === 'phone' ? 'בטח, מה לשנות?' : 'בטח. כתבי לי מה לשנות, ואני אעדכן.', { fast: true });
      return false;
    }

    async function confirmToCustomer(okLines, teamLines, orderNo) {
      var when = S.delivery ? 'אספקה: ' + S.delivery + '.' : 'אספקה בסבב הקבוע שלכם.';
      var teamNote = teamNoteFor(teamLines);
      if (S.ch === 'phone') {
        // The call already ended (see run); the confirmation goes out as a message.
        return;
      } else if (S.ch === 'email') {
        await noaSays('שלום רחל,\nההזמנה התקבלה ונרשמה (' + orderNo + '):\n' + summary(okLines) + '\n' + when + teamNote + '\n\nנועה, צוות ההזמנות', { mailhead: 'אל: רחל · נושא: אישור הזמנה ' + orderNo });
      } else {
        await noaSays('תודה רחל, ההזמנה התקבלה:\n' + summary(okLines) + '\n' + when + teamNote);
      }
    }

    function postToErp(okLines, teamLines) {
      var orderNo = 'SO-' + (24820 + Math.floor(Math.random() * 160));
      var now = new Date();
      var hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      foot.innerHTML = '';
      var p = el('div', 'oi-posted');
      p.appendChild(icon('ic-check-circle'));
      var t = el('div');
      t.appendChild(document.createTextNode('ההזמנה נכנסה ל-ERP'));
      // The order number sits in its own <bdi> so the Latin "SO-" and "ERP"
      // never run together in the right-to-left line.
      var sm = el('small');
      sm.appendChild(document.createTextNode('הזמנה '));
      sm.appendChild(el('bdi', null, orderNo));
      sm.appendChild(document.createTextNode(' · ' + okLines.length + ' שורות נרשמו · ' + hhmm + (teamLines.length ? ' · ' + (teamLines.length === 1 ? 'שורה אחת עברה' : teamLines.length + ' שורות עברו') + ' לטיפול הצוות' : '') + ' · אף אחד לא הקליד'));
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
            ? 'ממתינה לאישור הצוות: ' + (teamLines.length === 1 ? 'שורה אחת לא נמצאה' : teamLines.length + ' שורות לא נמצאו') + ' בקטלוג.'
            : 'מצב ״אישור צוות לכל הזמנה״: ההזמנה מחכה ללחיצה אחת.'
        ));
        foot.appendChild(w);
        var b = el('button', 'oi-btn oi-btn--ink');
        b.type = 'button';
        b.appendChild(icon('ic-check'));
        b.appendChild(document.createTextNode(teamLines.length ? 'אישור צוות: הכניסו את השאר ל-ERP' : 'אישור צוות: הכניסו ל-ERP'));
        b.addEventListener('click', function () { resolve(); });
        foot.appendChild(b);
      });
    }

    function showAfter() {
      var a = el('div', 'oi-after');
      a.appendChild(el('p', null, 'ככה זה נראה על קטלוג לדוגמה. על הקטלוג, המחירונים והלקוחות שלכם זה עובד אותו דבר.'));
      var demo = el('a', 'oi-btn oi-btn--gold', 'בקשו הדגמה על ההזמנות שלכם');
      demo.href = '#demo';
      demo.addEventListener('click', function () { track('noa_sim_cta', { cta: 'demo' }); });
      var again = el('button', 'oi-btn oi-btn--line', 'נסו הזמנה נוספת');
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
      exWrap.appendChild(el('span', 'oi-panel-label', 'דוגמאות:'));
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
        msg('sys', 'שיחה נכנסת מקפה רחל · נועה עונה');
        msg('noa', 'קפה רחל, בוקר טוב! מדברת נועה. מה לרשום לכם היום?');
        startTimer();
      } else if (S.ch === 'email') {
        msg('sys', 'מייל נכנס לתיבת ההזמנות');
      } else {
        msg('sys', 'היום');
      }
      hint = mode === 'keep' ? null : msg('sys', mode === 'clear'
        ? 'כתבו הזמנה, או בחרו דוגמה למטה.'
        : 'הזמנה לדוגמה כבר מחכה למטה. לחצו ״שלחו לנועה״, או כתבו הזמנה משלכם.');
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
      var heading = S.ch === 'email' ? { mailhead: 'מאת: רחל · קפה רחל · נושא: הזמנה לסניף דיזנגוף' } : {};
      msg('cust', text, heading);
      ta.value = '';
      setProgress(0);

      var parsed = parseOrder(text);
      S.delivery = parsed.delivery;
      S.lines = parsed.lines;

      if (!S.lines.length) {
        await noaSays('לא מצאתי בהודעה פריטים מהקטלוג לדוגמה. נסו למשל: ״24 חלב, 10 שיבולת שועל, כוסות כמו תמיד״. רשימת הפריטים נמצאת מתחת לחלון.');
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
        w.appendChild(document.createTextNode('נועה שואלת את הלקוחה ' + (questions.length === 1 ? 'שאלה אחת' : questions.length + ' שאלות') + ' לפני שהיא מכניסה את ההזמנה.'));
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
        rb.appendChild(document.createTextNode(S.ch === 'phone' ? 'נועה חוזרת על ההזמנה לפני שהיא נכנסת.' : 'נועה מאשרת את ההזמנה הקבועה מול הלקוחה.'));
        foot.appendChild(rb);
        var go = await readBack(okLines, parsed.repeat);
        if (!go) {
          renderEmpty();
          openComposer(S.ch === 'phone' ? 'כתבו מה הלקוחה מתקנת…' : 'כתבו את השינוי…');
          return;
        }
      }

      var teamNote = teamNoteFor(teamLines);
      if (S.ch === 'phone' && needsTeam) {
        // The caller doesn't stay on the line while the team approves.
        await noaSays('מעולה, רשמתי. ברגע שההזמנה נכנסת למערכת תקבלי אישור בהודעה. יום טוב, רחל!' + teamNote);
        msg('sys', 'השיחה הסתיימה');
        stopTimer();
      }

      if (needsTeam) {
        jumpMsg('ההזמנה ממתינה לאישור הצוות · לאישור');
        await waitForTeam(teamLines);
      } else {
        foot.innerHTML = '';
        var auto = el('div', 'oi-waiting');
        auto.appendChild(icon('ic-check'));
        auto.appendChild(document.createTextNode('כל השורות ודאיות: נכנסת אוטומטית.'));
        foot.appendChild(auto);
        await wait(700);
      }

      var orderNo = postToErp(okLines, teamLines);
      if (S.ch === 'phone' && !needsTeam) {
        await noaSays('מעולה, ההזמנה כבר במערכת. יום טוב, רחל!' + teamNote);
        msg('sys', 'השיחה הסתיימה');
        stopTimer();
      } else {
        await confirmToCustomer(okLines, teamLines, orderNo);
      }
      showAfter();
      // No Latin text here: "ERP" next to a number reorders the line in RTL.
      jumpMsg('ההזמנה במערכת · ' + (okLines.length === 1 ? 'שורה אחת' : okLines.length + ' שורות') + ' · לצפייה');
      track('noa_sim_complete', { channel: S.ch, lines: S.lines.length });
      LEAD_CTX.sim[CHANNELS[S.ch].label] = 1;
      S.done = true;
      openComposer(S.ch === 'phone' ? 'שיחה חדשה: כתבו מה הלקוחה אומרת…' : 'כתבו הזמנה נוספת…');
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
        // RTL: the left arrow moves to the next tab.
        var next = tabs[(i + (e.key === 'ArrowLeft' ? 1 : tabs.length - 1)) % tabs.length];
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
    var nf = new Intl.NumberFormat('he-IL');
    var nf1 = new Intl.NumberFormat('he-IL', { maximumFractionDigits: 1 });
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
      $('#oi-r-money', root).textContent = '₪' + nf.format(money);
      if (e) {
        LEAD_CTX.calc = Math.round(hours) + ' hours/month, about ILS ' + money + ' (' + o + ' orders/day x ' + l + ' lines x ' + s + 's x ' + d + ' days, ILS ' + r + '/hour)';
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
    var EMPTY = { name: 'נא למלא שם', phone: 'נא למלא מספר טלפון', email: 'נא למלא כתובת מייל', company: 'נא למלא את שם החברה' };
    var fields = $all('input[required], input[type="email"], input[type="tel"]', form);

    function problem(f) {
      var v = f.value.trim();
      if (!v) return f.required ? (EMPTY[f.name] || 'שדה חובה') : '';
      if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'כתובת המייל לא נראית תקינה';
      if (f.type === 'tel') { var digits = v.replace(/\D/g, '').length; if (digits < 9 || digits > 15) return 'מספר הטלפון לא נראה תקין'; }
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
      btn.textContent = 'שולחים…';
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
        track('generate_lead', { form: 'noa_demo', language: 'he' });
        if (window.SeennLeads) window.SeennLeads.reportConversion(lead, Object.fromEntries(data));
        box.textContent = 'תודה! קיבלנו את הבקשה, ונחזור אליכם בהקדם לתיאום ההדגמה של נועה.';
        box.className = 'oi-form-msg is-ok';
        form.reset();
      } catch (err) {
        box.textContent = 'משהו השתבש בשליחה. נסו שוב, או כתבו לנו ל-hello@seenn.ai';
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
