(function () {
  'use strict';
  const DB = window.ChurchDB;
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = DB.escapeHTML;
  const imagePool = [
    'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80'
  ];
  const settings = () => DB.get('settings');

  function applyBranding() {
    const s = settings();
    const name = $('#brandName'); if (name) name.textContent = s.websiteName || 'Grace Gospel Church';
    const tagline = $('#brandTagline'); if (tagline) tagline.textContent = s.tagline || 'Worship • Grow • Serve';
    document.title = `${s.websiteName || 'Grace Gospel Church'} | ${s.tagline || 'Worship • Grow • Serve'}`;
    document.documentElement.style.setProperty('--purple', s.primaryColor || '#4b1e87');
    document.documentElement.style.setProperty('--deep', s.deepColor || '#21104b');
    document.documentElement.style.setProperty('--gold', s.accentColor || '#f5b51b');
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]'); phoneLinks.forEach((a) => { a.href = `tel:${(s.phone || '+256700123456').replace(/\s/g, '')}`; if (a.textContent.includes('+256')) a.textContent = s.phone || '+256 700 123 456'; });
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => { a.href = `mailto:${s.email || 'info@gracegospel.org'}`; if (a.textContent.includes('@')) a.textContent = s.email || 'info@gracegospel.org'; });
    const contact = document.querySelector('#contact .mt-8.space-y-4');
    if (contact) contact.innerHTML = `<p>☎ <strong class="ml-2 text-church-deep">${esc(s.phone || '+256 700 123 456')}</strong></p><p>✉ <strong class="ml-2 text-church-deep">${esc(s.email || 'info@gracegospel.org')}</strong></p><p>⌖ <strong class="ml-2 text-church-deep">${esc(s.address || 'Kampala, Uganda')}</strong></p>`;
    const footDeveloper = document.querySelector('footer strong.text-white\/75');
    if (footDeveloper) footDeveloper.textContent = s.developer || 'Ebenezer Tech Solutions Ltd.';
    const footerName = document.querySelector('footer .flex.items-center.gap-3 strong');
    if (footerName) footerName.textContent = s.websiteName || 'Grace Gospel Church';
    const service = document.querySelector('.bg-church-deep .mx-auto .flex.flex-wrap');
    if (service && s.serviceTime) service.firstElementChild.innerHTML = `<span class="text-church-gold">●</span> ${esc(s.serviceTime)}`;
  }

  function renderEvents() {
    const root = $('#publicEvents'); if (!root) return;
    const events = DB.list('events').filter((e) => e.status === 'Published' || e.status === 'Active').sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(0, 3);
    if (!events.length) { root.innerHTML = '<div class="col-span-full rounded-2xl border border-dashed border-violet-200 bg-white p-8 text-center text-sm text-slate-500">New events will appear here soon. Please check back.</div>'; return; }
    root.innerHTML = events.map((event, i) => {
      const date = event.date ? new Date(`${event.date}T00:00:00`) : new Date();
      const day = Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('en-UG', { day: '2-digit' });
      const month = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-UG', { month: 'short' });
      return `<article class="event-card"><div class="event-image"><img src="${imagePool[(i + 1) % imagePool.length]}" alt="${esc(event.title)}" loading="lazy" onerror="this.style.display='none'"><span class="event-date"><strong>${day}</strong><small>${month}</small></span></div><div class="card-body"><span class="card-eyebrow">${esc(event.category || 'Church Event')}</span><h3 class="card-title">${esc(event.title)}</h3><p class="card-copy">${esc(event.description || 'Join us for a time of worship, fellowship and encouragement.')}</p><div class="card-meta"><span>◷ ${esc(event.time || 'Time to be announced')}</span><span>⌖ ${esc(event.venue || 'Church venue')}</span></div><button class="text-link" data-register-event="${esc(event.id)}">Register interest →</button></div></article>`;
    }).join('');
  }

  function renderPosts() {
    const root = $('#publicPosts'); if (!root) return;
    const posts = DB.list('posts').filter((p) => p.status === 'Published').sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt))).slice(0, 3);
    if (!posts.length) { root.innerHTML = '<div class="col-span-full rounded-2xl border border-dashed border-violet-200 p-8 text-center text-sm text-slate-500">Fresh articles and updates will be shared here.</div>'; return; }
    root.innerHTML = posts.map((post, i) => `<article class="post-card"><div class="post-image"><img src="${imagePool[(i + 2) % imagePool.length]}" alt="${esc(post.title)}" loading="lazy" onerror="this.style.display='none'"></div><div class="card-body"><span class="card-eyebrow">${esc(post.category || 'Church Resources')}</span><h3 class="card-title">${esc(post.title)}</h3><p class="card-copy">${esc(post.excerpt || post.content || 'Read this encouraging message from our church community.')}</p><div class="card-meta"><span>By ${esc(post.author || 'Church Team')}</span><span>${DB.formatDate(post.publishedAt)}</span></div><button class="text-link" data-read-post="${esc(post.id)}">Read article →</button></div></article>`).join('');
  }

  function renderSermons() {
    const root = $('#publicSermons'); if (!root) return;
    const sermons = DB.list('sermons').filter((s) => s.status === 'Published').slice(0, 2);
    if (!sermons.length) { root.innerHTML = '<div class="rounded-2xl border border-white/15 bg-white/5 p-6 text-sm text-white/70">New messages will be available here soon.</div>'; return; }
    root.innerHTML = sermons.map((sermon, i) => `<article class="sermon-card"><div class="flex items-center justify-between"><span class="sermon-play">▶</span><small class="text-xs text-white/50">${esc(sermon.duration || 'Message')}</small></div><h3>${esc(sermon.title)}</h3><p>${esc(sermon.description || 'A message to encourage your walk with God.')}</p><div class="mt-4 flex items-center justify-between text-[10px] text-white/50"><span>${esc(sermon.speaker || 'Church Pastor')}</span><span>${esc(sermon.scripture || '')}</span></div><button class="mt-4 text-xs font-bold text-amber-300 hover:text-white" data-read-sermon="${esc(sermon.id)}">View message →</button></article>`).join('');
  }

  function openModal(type, extra = {}) {
    const modal = $('#publicModal'); const title = $('#publicModalTitle'); const body = $('#publicModalBody');
    const forms = {
      donation: { title: 'Support the Ministry', intro: 'Thank you for your generosity. This local demo records your giving intention only; no payment is processed.', fields: `<label class="form-label">Your name (optional)<input name="name" class="form-input" placeholder="Name"></label><label class="form-label">Email address<input name="email" class="form-input" type="email" placeholder="you@example.com"></label><label class="form-label">Giving amount<input name="amount" class="form-input" type="number" min="1" required placeholder="Amount"></label><label class="form-label">Purpose<select name="purpose" class="form-input"><option>General Ministry</option><option>Community Outreach</option><option>Missions Support</option><option>Church Development</option><option>Special Offering</option></select></label><label class="form-label span-2">Preferred giving method<select name="method" class="form-input"><option>Mobile Money</option><option>Bank Transfer</option><option>Cash at Church</option><option>Other</option></select></label>` },
      prayer: { title: 'Submit a Prayer Request', intro: 'Your request is treated with care. Prayer requests are private by default and are not published publicly.', fields: `<label class="form-label">Name (optional)<input name="name" class="form-input" placeholder="You may remain anonymous"></label><label class="form-label">Prayer category<select name="subject" class="form-input"><option>Family</option><option>Health</option><option>Employment</option><option>Faith and guidance</option><option>Other</option></select></label><label class="form-label span-2">How can we pray with you?<textarea name="request" rows="4" required class="form-input" placeholder="Share your request..."></textarea></label><label class="span-2 flex items-start gap-2 text-xs text-slate-500"><input type="checkbox" name="private" checked> Keep this request private to the church prayer team.</label>` },
      testimony: { title: 'Share Your Testimony', intro: 'Your story may encourage someone else. Testimonies are reviewed by our team before they are published.', fields: `<label class="form-label">Your name<input name="name" class="form-input" placeholder="Name or Anonymous"></label><label class="form-label">Testimony title<input name="title" required class="form-input" placeholder="A short title"></label><label class="form-label span-2">Your testimony<textarea name="content" rows="5" required class="form-input" placeholder="Share what God has done..."></textarea></label><label class="span-2 flex items-start gap-2 text-xs text-slate-500"><input type="checkbox" name="consent" required> I consent to the church reviewing this testimony for possible publication.</label>` },
      inquiry: { title: 'Send an Inquiry', intro: 'Complete the details below and the church team will follow up.', fields: `<label class="form-label">Your name<input name="name" required class="form-input" placeholder="Full name"></label><label class="form-label">Email address<input name="email" type="email" required class="form-input" placeholder="you@example.com"></label><label class="form-label span-2">Subject<input name="subject" class="form-input" value="${esc(extra.subject || 'Event registration inquiry')}"></label><label class="form-label span-2">Message<textarea name="message" rows="4" required class="form-input" placeholder="How can we help?"></textarea></label>` }
    };
    const config = forms[type] || forms.inquiry; title.textContent = config.title;
    body.innerHTML = `<p class="mb-4 text-sm leading-6 text-slate-500">${config.intro}</p><form id="publicModalForm" data-form-type="${type}" class="field-grid">${config.fields}<div class="span-2 mt-1 flex flex-wrap justify-end gap-2"><button type="button" class="btn-sm" data-close-modal>Cancel</button><button class="btn-purple">${type === 'donation' ? 'Record Giving Intention' : type === 'prayer' ? 'Submit Prayer Request' : type === 'testimony' ? 'Submit Testimony' : 'Send Inquiry'} <span>→</span></button></div></form>`;
    modal.classList.remove('hidden'); document.body.classList.add('overflow-hidden');
  }

  function closeModal() { $('#publicModal')?.classList.add('hidden'); document.body.classList.remove('overflow-hidden'); }

  function handleModalSubmit(form) {
    const type = form.dataset.formType; const data = Object.fromEntries(new FormData(form).entries());
    if (type === 'donation') {
      DB.add('donations', { donor: data.name || 'Anonymous', amount: Number(data.amount), currency: settings().currency || 'UGX', purpose: data.purpose, method: data.method, status: 'Pending', date: new Date().toISOString().slice(0, 10), notes: data.email ? `Contact: ${data.email}` : 'Public website giving intention' });
      DB.add('inquiries', { name: data.name || 'Anonymous', email: data.email || '', subject: 'Donation follow-up', submittedAt: new Date().toISOString().slice(0, 10), status: 'New', message: `Giving intention: ${data.amount} ${settings().currency || 'UGX'} for ${data.purpose}. Preferred method: ${data.method}.` });
      DB.showToast('Your giving intention has been recorded. No payment was taken.');
    } else if (type === 'prayer') {
      DB.add('prayerRequests', { name: data.name || 'Anonymous', subject: data.subject, submittedAt: new Date().toISOString().slice(0, 10), status: 'New', request: data.request, private: data.private ? 'Yes' : 'No' });
      DB.showToast('Your prayer request has been received by the church team.');
    } else if (type === 'testimony') {
      DB.add('testimonials', { name: data.name || 'Anonymous', title: data.title, submittedAt: new Date().toISOString().slice(0, 10), status: 'Pending', content: data.content, consent: data.consent ? 'Yes' : 'No' });
      DB.showToast('Thank you for sharing. Your testimony is awaiting review.');
    } else {
      DB.add('inquiries', { name: data.name, email: data.email, subject: data.subject, submittedAt: new Date().toISOString().slice(0, 10), status: 'New', message: data.message });
      DB.showToast('Your inquiry has been sent to the church team.');
    }
    closeModal();
  }

  document.addEventListener('click', (event) => {
    const open = event.target.closest('[data-open-modal]'); if (open) { openModal(open.dataset.openModal); return; }
    if (event.target.closest('[data-close-modal]')) { closeModal(); return; }
    const register = event.target.closest('[data-register-event]'); if (register) { const ev = DB.list('events').find((e) => e.id === register.dataset.registerEvent); openModal('inquiry', { subject: `Event registration: ${ev?.title || 'Church event'}` }); return; }
    const post = event.target.closest('[data-read-post]'); if (post) { const p = DB.list('posts').find((r) => r.id === post.dataset.readPost); if (p) { $('#publicModalTitle').textContent = p.title; $('#publicModalBody').innerHTML = `<p class="text-xs text-slate-500">${esc(p.category)} · ${DB.formatDate(p.publishedAt)} · By ${esc(p.author)}</p><div class="mt-5 whitespace-pre-line text-sm leading-8 text-slate-600">${esc(p.content || p.excerpt)}</div><div class="mt-6 flex justify-end"><button class="btn-purple" data-close-modal>Close</button></div>`; $('#publicModal').classList.remove('hidden'); document.body.classList.add('overflow-hidden'); } return; }
    const sermon = event.target.closest('[data-read-sermon]'); if (sermon) { const s = DB.list('sermons').find((r) => r.id === sermon.dataset.readSermon); if (s) { $('#publicModalTitle').textContent = s.title; $('#publicModalBody').innerHTML = `<p class="text-sm text-slate-500">${esc(s.speaker)} · ${esc(s.scripture)} · ${esc(s.duration)}</p><p class="mt-5 text-sm leading-7 text-slate-600">${esc(s.description)}</p>${s.videoUrl ? `<a class="btn-purple mt-5" href="${esc(s.videoUrl)}" target="_blank" rel="noopener">Watch sermon →</a>` : '<p class="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">A video or audio link has not been added to this message yet.</p>'}<div class="mt-5 flex justify-end"><button class="btn-sm" data-close-modal>Close</button></div>`; $('#publicModal').classList.remove('hidden'); document.body.classList.add('overflow-hidden'); } }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (form.id === 'publicModalForm') { event.preventDefault(); if (!form.reportValidity()) return; handleModalSubmit(form); }
    if (form.id === 'contactForm') { event.preventDefault(); if (!form.reportValidity()) return; const d = Object.fromEntries(new FormData(form).entries()); DB.add('inquiries', { name: d.name, email: d.email, subject: d.subject, submittedAt: new Date().toISOString().slice(0, 10), status: 'New', message: d.message }); form.reset(); DB.showToast('Thank you. Your message has been received.'); }
    if (form.id === 'newsletterForm') { event.preventDefault(); if (!form.reportValidity()) return; const d = Object.fromEntries(new FormData(form).entries()); const existing = DB.list('newsletter').some((r) => r.email.toLowerCase() === d.email.toLowerCase()); if (existing) { DB.showToast('This email is already subscribed.', 'error'); return; } DB.add('newsletter', { email: d.email, subscribedAt: new Date().toISOString().slice(0, 10), status: 'Subscribed' }); form.reset(); DB.showToast('You are now subscribed to church updates.'); }
  });

  $('#mobileNavToggle')?.addEventListener('click', () => { const nav = $('#mainNav'); const isOpen = !nav.classList.contains('hidden'); nav.classList.toggle('hidden'); $('#mobileNavToggle').setAttribute('aria-expanded', String(!isOpen)); });
  $('#mainNav')?.addEventListener('click', (event) => { if (event.target.closest('a')) { $('#mainNav').classList.add('hidden'); $('#mobileNavToggle')?.setAttribute('aria-expanded', 'false'); } });
  $('#publicModal')?.addEventListener('click', (event) => { if (event.target.id === 'publicModal') closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  $('#year').textContent = new Date().getFullYear();
  applyBranding(); renderEvents(); renderPosts(); renderSermons();
  window.addEventListener('church:data-changed', (event) => { if (['events', 'posts', 'sermons', 'settings'].includes(event.detail?.key)) { applyBranding(); renderEvents(); renderPosts(); renderSermons(); } });
})();
