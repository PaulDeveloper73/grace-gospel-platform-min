(function () {
  'use strict';
  const PREFIX = 'ggc_platform_v1_';
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const dateOffset = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().slice(0, 10); };
  const makeId = () => `ggc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  const defaults = {
    settings: {
      websiteName: 'Grace Gospel Church', tagline: 'Worship • Grow • Serve', description: 'A Christ-centred church passionate about spreading the Gospel and transforming lives.',
      email: 'info@gracegospel.org', phone: '+256 700 123 456', address: 'Kampala, Uganda', developer: 'Ebenezer Tech Solutions Ltd.', developerUrl: '',
      primaryColor: '#4b1e87', deepColor: '#21104b', accentColor: '#f5b51b', backgroundColor: '#faf8ff', logoText: 'Grace Gospel Church',
      facebook: '', instagram: '', youtube: '', serviceTime: 'Sunday Service: 9:00 AM', prayerLine: '+256 700 123 456',
      seoTitle: 'Grace Gospel Church | Worship • Grow • Serve', seoDescription: 'Find sermons, devotionals, church events and ways to connect with Grace Gospel Church.', gaId: '', gscCode: '', currency: 'UGX', timezone: 'Africa/Kampala', maintenanceMode: false
    },
    posts: [
      { id: makeId(), title: 'God’s Plan for Your Life', category: 'Faith & Spiritual Growth', author: 'Pastor Daniel', status: 'Published', publishedAt: dateOffset(-1), views: 24500, excerpt: 'Discover the hope and purpose God has prepared for every season of your life.', content: 'God invites us to trust Him in every season. His plans are shaped by love, grace and purpose.', featured: true },
      { id: makeId(), title: 'How to Pray Effectively', category: 'Prayer & Intercession', author: 'Sarah Namusoke', status: 'Published', publishedAt: dateOffset(-3), views: 18700, excerpt: 'Practical encouragement for building a consistent and meaningful prayer life.', content: 'Prayer is a relationship with God. Make room for gratitude, listening and honest conversation.', featured: true },
      { id: makeId(), title: 'Faith in Difficult Times', category: 'Encouragement', author: 'Pastor Daniel', status: 'Published', publishedAt: dateOffset(-5), views: 15300, excerpt: 'Biblical encouragement for holding on to hope when life feels uncertain.', content: 'Faith does not mean that every day is easy. It means we are never alone as we walk through it.', featured: false },
      { id: makeId(), title: 'The Power of Gratitude', category: 'Christian Living', author: 'Grace Editorial Team', status: 'Published', publishedAt: dateOffset(-8), views: 12100, excerpt: 'Learn to notice God’s goodness and cultivate a grateful heart.', content: 'Gratitude re-centres our hearts on the goodness of God and the gifts we can share.', featured: false },
      { id: makeId(), title: 'Living a Holy Life', category: 'Bible Study', author: 'Pastor Esther', status: 'Draft', publishedAt: dateOffset(2), views: 0, excerpt: 'A practical look at living out the values of the Kingdom each day.', content: 'Holiness is a daily response to the grace of God.', featured: false }
    ],
    sermons: [
      { id: makeId(), title: 'The Power of a Grateful Heart', speaker: 'Pastor Daniel', scripture: '1 Thessalonians 5:18', duration: '38 min', status: 'Published', publishedAt: dateOffset(-2), description: 'A message about gratitude in every circumstance.', videoUrl: '' },
      { id: makeId(), title: 'Walking by Faith', speaker: 'Pastor Esther', scripture: '2 Corinthians 5:7', duration: '42 min', status: 'Published', publishedAt: dateOffset(-9), description: 'Learning to trust God beyond what we can see.', videoUrl: '' },
      { id: makeId(), title: 'A Life of Worship', speaker: 'Minister James', scripture: 'Romans 12:1', duration: '35 min', status: 'Draft', publishedAt: dateOffset(1), description: 'Worship as a whole-life response to God.', videoUrl: '' }
    ],
    devotionals: [
      { id: makeId(), title: 'New Mercies Every Morning', scripture: 'Lamentations 3:22–23', author: 'Grace Editorial Team', status: 'Published', publishedAt: today, verse: 'His mercies never come to an end; they are new every morning.', reflection: 'Begin today with confidence in the faithful love of God.' },
      { id: makeId(), title: 'Be Still and Know', scripture: 'Psalm 46:10', author: 'Pastor Esther', status: 'Published', publishedAt: dateOffset(-1), verse: 'Be still, and know that I am God.', reflection: 'Create a quiet moment to listen and rest in God’s presence.' }
    ],
    events: [
      { id: makeId(), title: 'Sunday Worship Service', date: dateOffset(3), time: '9:00 AM – 12:00 PM', venue: 'Main Sanctuary, Kampala', status: 'Published', registrations: 128, category: 'Worship', description: 'A time of worship, biblical teaching, prayer and fellowship.' },
      { id: makeId(), title: 'Bible Study Conference', date: dateOffset(11), time: '9:00 AM – 4:00 PM', venue: 'Church Conference Hall', status: 'Published', registrations: 76, category: 'Bible Study', description: 'A day dedicated to studying Scripture and growing in faith.' },
      { id: makeId(), title: 'Youth Fellowship', date: dateOffset(18), time: '2:00 PM – 5:00 PM', venue: 'Youth Centre', status: 'Published', registrations: 54, category: 'Youth', description: 'An afternoon of worship, connection and purposeful conversations.' },
      { id: makeId(), title: 'Annual Faith Conference', date: dateOffset(28), time: '10:00 AM – 5:00 PM', venue: 'Main Sanctuary', status: 'Draft', registrations: 0, category: 'Conference', description: 'A special gathering for the church family.' }
    ],
    programmes: [
      { id: makeId(), title: 'Sunday Worship', day: 'Every Sunday', time: '9:00 AM', venue: 'Main Sanctuary', coordinator: 'Church Office', status: 'Active', description: 'Weekly worship, teaching and fellowship.' },
      { id: makeId(), title: 'Midweek Prayer', day: 'Every Wednesday', time: '6:00 PM', venue: 'Prayer Chapel', coordinator: 'Prayer Team', status: 'Active', description: 'A dedicated time of prayer and intercession.' },
      { id: makeId(), title: 'Bible Study Fellowship', day: 'Every Friday', time: '5:30 PM', venue: 'Fellowship Hall', coordinator: 'Pastor Esther', status: 'Active', description: 'Interactive Bible study for all ages.' }
    ],
    announcements: [
      { id: makeId(), title: 'Welcome to our new church website', category: 'Website', status: 'Published', publishedAt: dateOffset(-4), content: 'Explore our updated online home and discover new resources.' },
      { id: makeId(), title: 'Community outreach registration is open', category: 'Outreach', status: 'Published', publishedAt: dateOffset(-2), content: 'Register your interest in serving our local community.' }
    ],
    donations: [
      { id: makeId(), donor: 'Anonymous', amount: 250000, currency: 'UGX', purpose: 'General Ministry', method: 'Mobile Money', status: 'Confirmed', date: dateOffset(-1), notes: 'Online contribution' },
      { id: makeId(), donor: 'Sarah N.', amount: 100000, currency: 'UGX', purpose: 'Community Outreach', method: 'Bank Transfer', status: 'Pending', date: today, notes: '' },
      { id: makeId(), donor: 'David K.', amount: 50000, currency: 'UGX', purpose: 'Missions Support', method: 'Cash', status: 'Confirmed', date: dateOffset(-4), notes: '' }
    ],
    advertisements: [
      { id: makeId(), advertiser: 'Hope Books Uganda', title: 'Christian Book Store Banner', placement: 'Homepage Banner', startDate: dateOffset(-3), endDate: dateOffset(27), status: 'Active', contact: 'hello@hopebooks.example', budget: 450000 },
      { id: makeId(), advertiser: 'Family Life Centre', title: 'Sponsored Family Seminar', placement: 'Featured Article', startDate: dateOffset(2), endDate: dateOffset(18), status: 'Pending', contact: 'events@familylife.example', budget: 300000 }
    ],
    testimonials: [
      { id: makeId(), name: 'Anonymous', title: 'A new beginning', submittedAt: dateOffset(-1), status: 'Pending', content: 'The church community encouraged me to reconnect with faith and find hope again.', consent: 'Yes' },
      { id: makeId(), name: 'Mary A.', title: 'A testimony of provision', submittedAt: dateOffset(-5), status: 'Approved', content: 'I am grateful for the support and prayers I received during a difficult season.', consent: 'Yes' }
    ],
    prayerRequests: [
      { id: makeId(), name: 'Anonymous', subject: 'Family', submittedAt: dateOffset(-1), status: 'New', request: 'Please pray for peace and unity in our family.', private: 'Yes' },
      { id: makeId(), name: 'Jonathan', subject: 'Employment', submittedAt: today, status: 'In Progress', request: 'Pray for wisdom and an opportunity in my job search.', private: 'Yes' }
    ],
    inquiries: [
      { id: makeId(), name: 'Rebecca M.', email: 'rebecca@example.com', subject: 'Church visit', submittedAt: dateOffset(-1), status: 'New', message: 'I would like to know more about visiting your Sunday service.' },
      { id: makeId(), name: 'Peter O.', email: 'peter@example.com', subject: 'Advertising and partnership', submittedAt: today, status: 'New', message: 'Please share information about advertising on your website.' },
      { id: makeId(), name: 'Grace N.', email: 'grace@example.com', subject: 'Events and programmes', submittedAt: dateOffset(-2), status: 'In Progress', message: 'Is registration open for the next Bible study conference?' }
    ],
    newsletter: [
      { id: makeId(), email: 'maria@example.com', subscribedAt: dateOffset(-4), status: 'Subscribed' },
      { id: makeId(), email: 'john@example.com', subscribedAt: dateOffset(-2), status: 'Subscribed' },
      { id: makeId(), email: 'faith@example.com', subscribedAt: today, status: 'Subscribed' }
    ],
    users: [
      { id: makeId(), name: 'Administrator', email: 'admin@gracegospel.org', role: 'Super Admin', status: 'Active', lastLogin: today },
      { id: makeId(), name: 'Sarah Namusoke', email: 'sarah@gracegospel.org', role: 'Editor', status: 'Active', lastLogin: dateOffset(-1) },
      { id: makeId(), name: 'James Okello', email: 'james@gracegospel.org', role: 'Events Manager', status: 'Active', lastLogin: dateOffset(-3) }
    ],
    media: [
      { id: makeId(), fileName: 'Sunday-Worship-Header.jpg', type: 'Image', uploadedAt: dateOffset(-5), size: '1.8 MB', alt: 'Church congregation worshipping' },
      { id: makeId(), fileName: 'Church-Logo.svg', type: 'Logo', uploadedAt: dateOffset(-10), size: '24 KB', alt: 'Grace Gospel Church logo' },
      { id: makeId(), fileName: 'Faith-Conference-Poster.png', type: 'Image', uploadedAt: dateOffset(-2), size: '860 KB', alt: 'Faith conference poster' }
    ],
    activity: [
      { id: makeId(), action: 'Donation recorded', actor: 'Administrator', detail: 'A contribution was marked as confirmed.', time: new Date(Date.now() - 1000 * 60 * 4).toISOString() },
      { id: makeId(), action: 'Prayer request received', actor: 'System', detail: 'A private prayer request was submitted.', time: new Date(Date.now() - 1000 * 60 * 19).toISOString() },
      { id: makeId(), action: 'Article updated', actor: 'Sarah Namusoke', detail: 'How to Pray Effectively was updated.', time: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
      { id: makeId(), action: 'New inquiry received', actor: 'System', detail: 'An advertising inquiry was submitted.', time: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() }
    ]
  };

  function safeParse(value, fallback) { try { return value ? JSON.parse(value) : fallback; } catch (e) { return fallback; } }
  function init() {
    try {
      Object.keys(defaults).forEach((key) => {
        const storageKey = PREFIX + key;
        if (localStorage.getItem(storageKey) === null) localStorage.setItem(storageKey, JSON.stringify(defaults[key]));
      });
    } catch (e) { console.warn('Local storage is unavailable. Changes may not persist.', e); }
  }
  function get(key) {
    init();
    try { return safeParse(localStorage.getItem(PREFIX + key), defaults[key] ?? []); }
    catch (e) { return defaults[key] ?? []; }
  }
  function set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); window.dispatchEvent(new CustomEvent('church:data-changed', { detail: { key } })); return true; }
    catch (e) { console.error('Could not save local data', e); return false; }
  }
  function list(key) { const value = get(key); return Array.isArray(value) ? value : []; }
  function add(key, record) { const rows = list(key); const item = { id: record.id || makeId(), ...record }; rows.unshift(item); set(key, rows); logActivity('Created record', `${key}: ${item.title || item.name || item.email || item.id}`); return item; }
  function update(key, id, patch) { const rows = list(key); const index = rows.findIndex((row) => row.id === id); if (index < 0) return null; rows[index] = { ...rows[index], ...patch, id }; set(key, rows); logActivity('Updated record', `${key}: ${rows[index].title || rows[index].name || id}`); return rows[index]; }
  function remove(key, id) { const rows = list(key); const item = rows.find((row) => row.id === id); if (!item) return false; set(key, rows.filter((row) => row.id !== id)); logActivity('Deleted record', `${key}: ${item.title || item.name || id}`); return true; }
  function logActivity(action, detail, actor = 'Administrator') {
    try {
      const rows = safeParse(localStorage.getItem(PREFIX + 'activity'), defaults.activity) || [];
      rows.unshift({ id: makeId(), action, actor, detail, time: new Date().toISOString() });
      localStorage.setItem(PREFIX + 'activity', JSON.stringify(rows.slice(0, 100)));
      window.dispatchEvent(new CustomEvent('church:data-changed', { detail: { key: 'activity' } }));
    } catch (e) { /* no-op when storage is unavailable */ }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function formatDate(value, options = { year: 'numeric', month: 'short', day: 'numeric' }) {
    if (!value) return '—'; const date = new Date(`${value}T00:00:00`); return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en-UG', options).format(date);
  }
  function formatMoney(value, currency = 'UGX') {
    const amount = Number(value || 0);
    try { return new Intl.NumberFormat('en-UG', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount); }
    catch (e) { return `${currency} ${amount.toLocaleString()}`; }
  }
  function csvDownload(filename, rows) {
    if (!rows || !rows.length) return false;
    const headers = [...new Set(rows.flatMap((r) => Object.keys(r).filter((key) => key !== 'id')))];
    const cell = (v) => `"${String(Array.isArray(v) ? v.join(', ') : v ?? '').replace(/"/g, '""')}"`;
    const content = [headers.map(cell).join(','), ...rows.map((row) => headers.map((h) => cell(row[h])).join(','))].join('\r\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); return true;
  }
  function showToast(message, type = 'success', title = '') {
    let region = document.getElementById('toastRegion');
    if (!region) { region = document.createElement('div'); region.id = 'toastRegion'; region.className = 'toast-region'; region.setAttribute('aria-live', 'polite'); document.body.appendChild(region); }
    const node = document.createElement('div'); node.className = `toast ${type}`;
    node.innerHTML = `<span class="toast-icon">${type === 'error' ? '!' : '✓'}</span><span><strong>${escapeHTML(title || (type === 'error' ? 'Something needs attention' : 'All done'))}</strong><small>${escapeHTML(message)}</small></span>`;
    region.appendChild(node); setTimeout(() => node.remove(), 4200);
  }
  init();
  window.ChurchDB = { get, set, list, add, update, remove, logActivity, escapeHTML, formatDate, formatMoney, csvDownload, showToast, makeId, prefix: PREFIX };
})();
