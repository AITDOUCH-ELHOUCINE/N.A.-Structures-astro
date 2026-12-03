/* Start a Project: two steps, then a JSON post to /api/inquiry (see src/server/inquiry). */
(() => {
  const form = document.getElementById('inquiry');
  if (!form) return;
  const [first, second] = form.querySelectorAll('[data-step]');
  const status = form.querySelector('.kt-form-status');
  const submit = form.querySelector('[type="submit"]');

  // Option labels are editable in the CMS, so the value sent is decided by position.
  const choices = {
    role: ['architect', 'general-contractor', 'owners-representative', 'engineer', 'owner', 'other'],
    type: ['new-residence', 'addition-renovation', 'other'],
    stage: ['concept', 'design-development', 'construction-documents', 'estimating', 'other'],
  };
  const trap = Object.assign(document.createElement('input'), { name: 'website', tabIndex: -1, autocomplete: 'off' });
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-9999px';
  form.append(trap);
  const submissionId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  const go = (step) => {
    first.hidden = step !== 1;
    second.hidden = step !== 2;
    form.scrollIntoView({ behavior: 'smooth' });
  };
  const valid = (part) => [...part.querySelectorAll('input,select,textarea')].every((field) => field.reportValidity());
  form.querySelector('[data-next]').onclick = () => valid(first) && go(2);
  form.querySelector('[data-back]').onclick = () => go(1);

  const value = (name) => {
    const field = form.elements[name];
    if (!field) return '';
    return choices[name] ? (choices[name][field.selectedIndex - 1] ?? '') : field.value.trim();
  };
  const fail = (message) => {
    status.textContent = message;
    status.hidden = false;
    submit.disabled = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!valid(second)) return;
    status.hidden = true;
    const files = [...(form.elements.files?.files ?? [])];
    const size = files.reduce((n, f) => n + f.size, 0);
    if (files.length > 5 || files.some((f) => f.size > 10 * 1024 * 1024) || size > 25 * 1024 * 1024)
      return fail('Attach up to 5 files, 10 MB each and 25 MB in total. Use the link field for larger sets.');
    submit.disabled = true;
    const body = {
      name: value('name'), company: value('company'), email: value('email'), phone: value('phone'),
      role: value('role'), location: value('location'), projectType: value('type'), projectSize: value('size'),
      designStage: value('stage'), deliveryDate: value('delivery'), description: value('description'),
      drawingsUrl: value('link'), budget: value('budget'), website: trap.value, submissionId,
      source: (location.search || document.referrer).slice(0, 300),
    };
    try {
      let request = { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
      if (files.length) {
        const data = new FormData();
        for (const [key, text] of Object.entries(body)) data.append(key, text);
        for (const file of files) data.append('files', file);
        // The browser sets the multipart Content-Type itself.
        request = { headers: { Accept: 'application/json' }, body: data };
      }
      const response = await fetch('/api/inquiry', { method: 'POST', ...request });
      const result = await response.json();
      if (!result.ok) return fail([result.error, ...Object.values(result.fieldErrors ?? {})].join(' '));
      form.hidden = true;
      const done = document.getElementById('confirmation');
      done.hidden = false;
      done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch {
      fail('We could not reach the server. Please check your connection and try again.');
    }
  });
})();