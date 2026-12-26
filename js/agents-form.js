/* Contact form on /agents.html and /he/agents.html.
   Sends to web3forms like the site's other lead forms, adds where the visitor
   came from (SeennLeadSource) and reports one lead (SeennLeads, GA4
   generate_lead). ?product=parts|service on the URL preselects the agent. */
(function () {
  var form = document.getElementById('eaForm');
  if (!form) return;

  // The Hebrew page (/he/agents.html) uses this same script.
  var isHe = document.documentElement.lang === 'he';
  var TEXT = isHe ? {
    missing: 'נא למלא שם, חברה וכתובת אימייל תקינה.',
    sending: 'שולח…',
    ok: 'תודה! קיבלנו את הפרטים וניצור איתכם קשר.',
    error: 'משהו השתבש. נסו שוב, או כתבו לנו ל-hello@seenn.ai'
  } : {
    missing: 'Please fill in your name, your company and a valid email.',
    sending: 'Sending…',
    ok: "Thanks! We got your details and we'll contact you.",
    error: 'Something went wrong. Please try again, or email us at hello@seenn.ai'
  };

  var select = document.getElementById('ea-interest');
  var key = new URLSearchParams(window.location.search).get('product');
  if (key && select) {
    var option = select.querySelector('option[data-key="' + key + '"]');
    if (option) select.value = option.value;
  }

  var btn = document.getElementById('eaSubmit');
  var box = document.getElementById('eaMsg');
  var label = btn.textContent;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (f) { f.removeAttribute('aria-invalid'); });
    var bad = Array.prototype.filter.call(form.querySelectorAll('input[required]'), function (f) {
      var v = f.value.trim();
      return !v || (f.type === 'email' && !EMAIL.test(v));
    });
    if (bad.length) {
      bad.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
      bad[0].focus();
      box.textContent = TEXT.missing;
      box.className = 'oi-form-msg is-err';
      return;
    }

    var lead = window.SeennLeads ? window.SeennLeads.begin('agents') : { form: 'agents' };
    if (!lead) return;
    btn.disabled = true;
    btn.textContent = TEXT.sending;
    box.className = 'oi-form-msg';
    try {
      var data = new FormData(form);
      if (window.SeennLeadSource) window.SeennLeadSource.addTo(data);
      var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      var json = await res.json();
      if (!json.success) throw new Error('submit failed');
      if (typeof gtag === 'function') gtag('event', 'generate_lead', { form: 'agents', language: isHe ? 'he' : 'en' });
      if (window.SeennLeads) window.SeennLeads.reportConversion(lead, Object.fromEntries(data));
      box.textContent = TEXT.ok;
      box.className = 'oi-form-msg is-ok';
      form.reset();
    } catch (err) {
      box.textContent = TEXT.error;
      box.className = 'oi-form-msg is-err';
    } finally {
      btn.disabled = false;
      btn.textContent = label;
      if (window.SeennLeads) window.SeennLeads.end(lead);
    }
  });
})();
