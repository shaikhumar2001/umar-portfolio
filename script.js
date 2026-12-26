(function () {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  var button = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  document.documentElement.classList.add('js-ready');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', function () {
    setMenu(button.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      if (nav.contains(document.activeElement)) button.focus();
      setMenu(false);
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setMenu(false);
  });

  if ('IntersectionObserver' in window) {
    var links = nav.querySelectorAll('a[href^="#"]:not(.btn)');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (section) observer.observe(section);
    });
  }

  var form = document.getElementById('form');
  // Set the Formspree URL in the form action in index.html.
  // The form uses POST for visitors without JavaScript.
  // Fetch reads the same action for inline feedback.
  var FORM_ENDPOINT = form.getAttribute('action');
  var status = form.querySelector('.note');
  var submit = form.querySelector('button[type="submit"]');
  var pending = false;
  var fields = [form.elements.name, form.elements.email, form.elements.message];

  function setStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (pending || form.elements._gotcha.value) return;

    var invalid = fields.filter(function (field) {
      var bad = !field.value.trim() || !field.checkValidity();
      field.setAttribute('aria-invalid', String(bad));
      return bad;
    });
    if (invalid.length) {
      setStatus('Please enter your name, a valid email and project details.', 'error');
      invalid[0].focus();
      return;
    }
    if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(FORM_ENDPOINT || '')) {
      setStatus('The form is unavailable. Please use email or WhatsApp below.', 'error');
      return;
    }

    pending = true;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    setStatus('Sending your message…', 'loading');
    var controller = new AbortController();
    var timeout = window.setTimeout(function () { controller.abort(); }, 15000);
    try {
      var response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.elements.name.value.trim(),
          email: form.elements.email.value.trim(),
          project_type: form.elements.project_type.value,
          message: form.elements.message.value.trim()
        }),
        signal: controller.signal
      });
      var result = await response.json();
      if (!response.ok || !result || result.ok !== true) throw new Error('Submission unavailable');
      form.reset();
      fields.forEach(function (field) { field.removeAttribute('aria-invalid'); });
      setStatus('Message sent. Thank you for sharing your project.', 'success');
    } catch (error) {
      setStatus('We could not confirm delivery. Please check your connection or use email or WhatsApp below before retrying.', 'error');
    } finally {
      window.clearTimeout(timeout);
      pending = false;
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();
