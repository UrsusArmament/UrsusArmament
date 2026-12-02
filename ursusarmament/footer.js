/* URSUS FOOTER — shared by every page. Place
   <script src="/ursusarmament/footer.js"></script>
   where the footer should appear. Needs chrome.css.
   Edit footer links/text HERE only.
   Floating chat (FAQ) widget: edit the URSUS_FAQ array below. */
(function () {
  var html = `<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="nav-logo">URSUS <span style="color: var(--accent);">ARMAMENT</span><sup class="tm">™</sup></div>
      <p>Developing next-generation tactical gear for the American people. Designed, assembled, and tested with pride in the USA.</p>
    </div>
    <div class="footer-col">
      <h4>Products</h4>
      <ul>
        <li><a href="/ursusarmament/products/URSIX">URSIX</a></li>
        <li><a href="/ursusarmament/products/CALIDUS">CALIDUS</a></li>
        <li><a href="/ursusarmament/products">View All</a></li>
        <li><a href="/ursusarmament/customerreviews">Customer Reviews</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="/ursusarmament/aboutus/">About Us</a></li>
        <li><a href="/ursusarmament/testingstandards/">Testing Standards</a></li>
        <li><a href="/ursusarmament/careers/">Careers</a></li>
        <li><a href="https://www.youtube.com/@UrsusWorks/" target="_blank" rel="noopener noreferrer">YouTube</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Support</h4>
      <ul>
        <li><a href="/ursusarmament/contact/">Contact</a></li>
        <li><a href="/ursusarmament/warranty/">Warranty</a></li>
        <li><a href="/ursusarmament/learnmore/">Learn More</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Government</h4>
      <ul>
        <li><a href="/ursusarmament/procurement/">Procurement</a></li>
        <li><a href="/ursusarmament/ITAR/">ITAR Compliance</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <div style="display:flex; align-items:center; gap:1.25rem;">
      <div class="footer-logo">URSUS <span>ARMAMENT</span><sup class="tm">™</sup></div>
      <img src="/ursusarmament/images/SDVOSB.png" alt="SBA Certified Service-Disabled Veteran-Owned Small Business" width="1210" height="1510" loading="lazy" style="display:block; width:100px; height:auto; flex:none;">
    </div>
    <div class="footer-legal">2026 Ursus Works<sup class="tm">™</sup>. All rights reserved. | <a href="/ursusarmament/aboutus/#privacy-security" style="color:inherit; text-decoration:underline;">Privacy Policy</a> | <a href="/ursusarmament/terms/" style="color:inherit; text-decoration:underline;">Terms</a></div>
  </div>
</footer>`;
  document.currentScript.insertAdjacentHTML('beforebegin', html);

  /* ---------- FLOATING CHAT (pre-programmed Q&A) ----------
     Edit questions/answers here. Answers may contain HTML links. */
  var URSUS_FAQ = [
    { q: "What products do you offer?",
      a: 'Current lineup includes <a href="/ursusarmament/products/URSIX">URSIX</a> and <a href="/ursusarmament/products/CALIDUS">CALIDUS</a>. See everything on the <a href="/ursusarmament/products">products page</a>.' },
    { q: "Where is your gear made?",
      a: "Design and firmware are done in-house. Assembly is in the USA, with some in-house manufacturing. We source domestically where possible and go foreign only when there is no other option. More on the <a href=\"/ursusarmament/aboutus/\">About Us</a> page." },
    { q: "How do you test your products?",
      a: 'See our <a href="/ursusarmament/testingstandards/">Testing Standards</a> page.' },
    { q: "What does the warranty cover?",
      a: 'Full terms are on the <a href="/ursusarmament/warranty/">Warranty</a> page.' },
    { q: "Do you work with government / contracts?",
      a: 'Yes. See <a href="/ursusarmament/procurement/">Procurement</a> and <a href="/ursusarmament/ITAR/">ITAR Compliance</a>.' },
    { q: "Where can I read customer reviews?",
      a: 'On the <a href="/ursusarmament/customerreviews">Customer Reviews</a> page.' },
    { q: "Are you hiring?",
      a: 'Check the <a href="/ursusarmament/careers/">Careers</a> page.' },
    { q: "How do I contact you?",
      a: 'Use the <a href="/ursusarmament/contact/">Contact</a> page. Questions not answered here go there.' }
  ];

  var css = `
  #ua-chat-btn,#ua-chat{--ua-o:#C8922A;--ua-o-text:#C8922A}
  #ua-chat.ua-light{--ua-o-text:#7A520A}
  #ua-chat-btn{position:fixed;right:1.5rem;bottom:1.5rem;z-index:9998;display:flex;align-items:center;gap:.55rem;
    background:var(--ua-o);color:#0a0a0a;border:1px solid #0a0a0a;border-radius:999px;
    padding:.4rem .9rem .4rem .4rem;font:700 .8rem/1 inherit;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;
    box-shadow:0 0 0 1px rgba(255,255,255,.25),0 4px 18px rgba(0,0,0,.45)}
  #ua-chat-btn:hover{filter:brightness(1.08)}
  #ua-chat-btn .ua-q-ic{width:28px;height:28px;border-radius:50%;background:#0a0a0a;color:var(--ua-o);
    display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:700;letter-spacing:0}
  #ua-chat{position:fixed;right:1.5rem;bottom:5rem;z-index:9999;width:min(340px,calc(100vw - 2rem));
    height:min(520px,calc(100vh - 7rem));display:none;flex-direction:column;
    background:#111;color:#ddd;border:1px solid #2a2a2a;border-radius:10px;overflow:hidden;
    box-shadow:0 10px 36px rgba(0,0,0,.7);font-size:.9rem}
  #ua-chat.open{display:flex}
  #ua-chat-head{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1rem;
    background:#0a0a0a;border-bottom:1px solid #2a2a2a;font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:.8rem}
  #ua-chat-head span{color:var(--ua-o-text)}
  #ua-chat-x{background:none;border:0;color:#aaa;font-size:1.3rem;line-height:1;cursor:pointer}
  #ua-chat-x:hover{color:#fff}
  #ua-chat-body{padding:1rem;overflow-y:auto;flex:1 1 auto;min-height:140px;display:flex;flex-direction:column;gap:.6rem}
  #ua-chat-opts{flex:0 0 auto;max-height:42%;overflow-y:auto;padding:.7rem 1rem 1rem;border-top:1px solid #2a2a2a;
    display:flex;flex-direction:column;gap:.4rem}
  #ua-chat-opts .ua-q{font-size:.85rem;padding:.5rem .7rem}
  .ua-hint{font-size:.78rem;color:#888;margin:0 0 .1rem}
  .ua-msg-me{align-self:flex-end;max-width:85%;background:var(--ua-o);color:#0a0a0a;border-radius:12px 12px 2px 12px;
    padding:.55rem .8rem;line-height:1.4;font-weight:500}
  .ua-bubble{align-self:flex-start;max-width:92%}
  .ua-typing{display:inline-flex;gap:4px;align-items:center;padding:.8rem .9rem}
  .ua-typing i{width:6px;height:6px;border-radius:50%;background:#888;animation:uaDot 1s infinite ease-in-out}
  .ua-typing i:nth-child(2){animation-delay:.15s}
  .ua-typing i:nth-child(3){animation-delay:.3s}
  @keyframes uaDot{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}
  @media (prefers-reduced-motion:reduce){.ua-typing i{animation:none;opacity:.6}}
  .ua-q{text-align:left;background:#1a1a1a;color:#ddd;border:1px solid #2f2f2f;border-radius:6px;
    padding:.6rem .75rem;font:inherit;cursor:pointer}
  .ua-q:hover{border-color:var(--ua-o);color:#fff}
  .ua-bubble{background:#1a1a1a;border-left:3px solid var(--ua-o);border-radius:4px;padding:.65rem .8rem;line-height:1.45}
  .ua-bubble.me{border-left-color:#555;color:#aaa}
  #ua-chat a{color:var(--ua-o-text);text-decoration:underline}
  .ua-back{align-self:flex-start;background:none;border:0;color:var(--ua-o-text);cursor:pointer;font:inherit;padding:.25rem 0}
  #ua-chat.ua-light{background:#fff;color:#1a1a1a;border-color:#cfcfcf;box-shadow:0 10px 36px rgba(0,0,0,.25)}
  #ua-chat.ua-light #ua-chat-head{background:#f0f0f0;border-bottom-color:#d6d6d6;color:#111}
  #ua-chat.ua-light #ua-chat-x{color:#555}
  #ua-chat.ua-light #ua-chat-x:hover{color:#000}
  #ua-chat.ua-light .ua-q{background:#f4f4f4;color:#1a1a1a;border-color:#d0d0d0}
  #ua-chat.ua-light .ua-q:hover{border-color:var(--ua-o);color:#000;background:#fff}
  #ua-chat.ua-light .ua-bubble{background:#f4f4f4}
  #ua-chat.ua-light #ua-chat-opts{border-top-color:#d6d6d6}
  #ua-chat.ua-light .ua-hint{color:#666}
  #ua-chat.ua-light .ua-typing i{background:#777}
  #ua-chat.ua-light .ua-bubble.me{border-left-color:#aaa;color:#555}
  @media print{#ua-chat-btn,#ua-chat{display:none!important}}`;
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'ua-chat-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Open help');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span class="ua-q-ic" aria-hidden="true">?</span>Help';

  var box = document.createElement('div');
  box.id = 'ua-chat';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Ursus Armament help');
  box.innerHTML = '<div id="ua-chat-head"><div>URSUS <span>ARMAMENT</span></div><button id="ua-chat-x" type="button" aria-label="Close chat">&times;</button></div><div id="ua-chat-body" aria-live="polite"></div><div id="ua-chat-opts"></div>';

  document.body.appendChild(box);
  document.body.appendChild(btn);

  /* follow the site's light/dark mode by reading the page background */
  function lum(c) {
    var m = c.match(/[\d.]+/g);
    if (!m || (m.length > 3 && +m[3] === 0)) return null;
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255;
  }
  function detect() {
    var t = document.documentElement.getAttribute('data-theme');
    var light;
    if (t === 'light') light = true;
    else if (t === 'dark') light = false;
    else {
      var l = lum(getComputedStyle(document.body).backgroundColor);
      if (l === null) l = lum(getComputedStyle(document.documentElement).backgroundColor);
      light = l !== null && l > 0.5;
    }
    box.classList.toggle('ua-light', light);
    btn.classList.toggle('ua-light', light);
  }
  detect();
  var mo = new MutationObserver(function () { detect(); setTimeout(detect, 400); });
  mo.observe(document.documentElement, { attributes: true });
  mo.observe(document.body, { attributes: true });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { setTimeout(detect, 100); });
  }

  var body = box.querySelector('#ua-chat-body');
  var opts = box.querySelector('#ua-chat-opts');
  var asked = {};
  var started = false;
  var busy = false;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toBottom() { body.scrollTop = body.scrollHeight; }

  function addMsg(cls, content, isHtml) {
    var d = document.createElement('div');
    d.className = cls;
    if (isHtml) d.innerHTML = content; else d.textContent = content;
    body.appendChild(d);
    toBottom();
    return d;
  }

  function renderOpts() {
    opts.innerHTML = '';
    var left = 0;
    URSUS_FAQ.forEach(function (item, i) {
      if (asked[i]) return;
      left++;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ua-q';
      b.textContent = item.q;
      b.addEventListener('click', function () { ask(i); });
      opts.appendChild(b);
    });
    var h = document.createElement('p');
    h.className = 'ua-hint';
    h.textContent = left ? 'Pick a question' : '';
    if (!left) {
      h.innerHTML = 'That covers everything here. For anything else, use the <a href="/ursusarmament/contact/">Contact</a> page.';
    }
    opts.insertBefore(h, opts.firstChild);
  }

  function ask(i) {
    if (busy) return;
    busy = true;
    asked[i] = true;
    addMsg('ua-msg-me', URSUS_FAQ[i].q, false);
    renderOpts();
    var typing = addMsg('ua-bubble ua-typing', '<i></i><i></i><i></i>', true);
    setTimeout(function () {
      typing.remove();
      addMsg('ua-bubble', URSUS_FAQ[i].a, true);
      busy = false;
    }, reduce ? 0 : 600);
  }

  function start() {
    body.innerHTML = '';
    asked = {};
    addMsg('ua-bubble', 'Hi. Pick a question below and you\'ll get the answer here.', false);
    renderOpts();
  }

  function toggle(open) {
    var o = (typeof open === 'boolean') ? open : !box.classList.contains('open');
    box.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (o) {
      detect();
      if (!started) { start(); started = true; }
      toBottom();
    }
  }

  btn.addEventListener('click', function () { toggle(); });
  box.querySelector('#ua-chat-x').addEventListener('click', function () { toggle(false); btn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) { toggle(false); btn.focus(); }
  });
})();
