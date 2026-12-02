/* URSUS FOOTER — shared by every page. Place
   <script src="/ursusarmament/footer.js"></script>
   where the footer should appear. Needs chrome.css.
   Edit footer links/text HERE only.
   Floating Help widget: edit the URSUS_FLOW tree below. */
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

  /* ---------- FLOATING HELP CHAT (menu tree) ----------
     r = what the agent says, t = what the visitor taps, o = next options.
     A node with no r gets the placeholder reply until its answer is written. */
  var CONTACT = 'You can reach a person through our <a href="/ursusarmament/contact/">Contact</a> page.';
  var PLACEHOLDER = 'We\'re still setting this section up. For now, please use our <a href="/ursusarmament/contact/">Contact</a> page.';
  var NOT_SURE = { t: "I'm not sure or something else", r: CONTACT };

  var URSUS_FLOW = {
    r: 'Hello and welcome to Ursus Works, how can I assist you?',
    o: [
      { t: 'I have a question about your products', r: 'Happy to help. What would you like to know?', o: [
        { t: 'What products do you offer?',
          r: 'We design and assemble tactical gear in these categories: analog night vision, thermal optics, communications and modular mesh network systems, navigation, and accessories and components. Browse everything on our <a href="/ursusarmament/products">Products page</a>.<br><br>If an item is in stock, you can order it right away. Items you can\'t order yet are either out of stock or still in development.' },
        { t: 'I have a question about a specific product', r: 'Which product are you asking about?', o: [
          { t: 'Night vision' },
          { t: 'Thermal optics' },
          { t: 'Communications' },
          { t: 'Other Flagship Products', r: 'Which one?', o: [
            { t: 'Remotely Operated Turret System (R.O.T.S.)' },
            { t: 'Axion Capture Device' },
            NOT_SURE
          ] },
          { t: 'Navigation' },
          { t: 'Gear and apparel' },
          { t: 'Accessories and components' },
          NOT_SURE
        ] },
        { t: 'When can I order, or how do I get notified at launch?' }
      ] },
      { t: 'I have a question about orders or shipping' },
      { t: 'I have a question about your warranty or return policy' },
      { t: "I have a question about where your gear is made and how it's tested" },
      { t: 'I have a question about government or agency purchases' },
      { t: 'I have a question about Ursus Works' },
      { t: "I'm interested in working with you" },
      { t: 'How do I contact you or speak with a human?', r: CONTACT }
    ]
  };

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
  #ua-chat-head sup{font-size:.6em;text-transform:none;margin-left:1px;vertical-align:super;line-height:0}
  #ua-chat-ctl{display:flex;align-items:center;gap:.35rem}
  #ua-chat-min,#ua-chat-x{background:none;border:0;color:#aaa;font-size:1.3rem;line-height:1;cursor:pointer;padding:0 .25rem}
  #ua-chat-min:hover,#ua-chat-x:hover{color:#fff}
  #ua-chat{overscroll-behavior:contain}
  #ua-chat-body{overscroll-behavior:contain;padding:1rem;overflow-y:auto;flex:1 1 auto;min-height:140px;display:flex;flex-direction:column;gap:.6rem}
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
  #ua-chat.ua-light #ua-chat-min,#ua-chat.ua-light #ua-chat-x{color:#555}
  #ua-chat.ua-light #ua-chat-min:hover,#ua-chat.ua-light #ua-chat-x:hover{color:#000}
  #ua-chat.ua-light .ua-q{background:#f4f4f4;color:#1a1a1a;border-color:#d0d0d0}
  #ua-chat.ua-light .ua-q:hover{border-color:var(--ua-o);color:#000;background:#fff}
  #ua-chat.ua-light .ua-bubble{background:#f4f4f4}
  #ua-chat.ua-light .ua-hint{color:#666}
  #ua-chat.ua-light .ua-typing i{background:#777}
  #ua-chat.ua-light .ua-bubble.me{border-left-color:#aaa;color:#555}
  #ua-chat .ua-optset{align-self:flex-end;display:flex;flex-direction:column;align-items:flex-end;gap:.4rem;max-width:92%}
  #ua-chat .ua-optset .ua-q{text-align:right;background:transparent;color:var(--ua-o-text);border:1px solid var(--ua-o);
    border-radius:12px 12px 2px 12px;padding:.5rem .8rem;font-size:.85rem;line-height:1.35}
  #ua-chat .ua-optset .ua-q:hover{background:var(--ua-o);color:#0a0a0a;border-color:var(--ua-o)}
  #ua-chat .ua-optset .ua-nav{border-style:dashed}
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
  box.innerHTML = '<div id="ua-chat-head"><div>URSUS <span>ARMAMENT</span><sup class="tm">™</sup></div><div id="ua-chat-ctl"><button id="ua-chat-min" type="button" aria-label="Minimize help" title="Minimize">&minus;</button><button id="ua-chat-x" type="button" aria-label="Close and reset help" title="Close and reset">&times;</button></div></div><div id="ua-chat-body" aria-live="polite"></div>';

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
  var cur = URSUS_FLOW;
  var stack = [];
  var curSet = null;
  var started = false;
  var busy = false;
  var gen = 0;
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

  function optBtn(set, label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ua-q' + (cls ? ' ' + cls : '');
    b.textContent = label;
    b.addEventListener('click', fn);
    set.appendChild(b);
  }

  function renderOpts() {
    var set = document.createElement('div');
    set.className = 'ua-optset';
    var items = (cur.o || []).map(function (n) {
      return { label: n.t, cls: '', fn: function () { pick(n); } };
    });
    if (stack.length) items.push({ label: '\u2190 Back', cls: 'ua-nav', fn: goBack });
    if (stack.length > 1) items.push({ label: 'Main menu', cls: 'ua-nav', fn: goMain });
    var shown = 4;
    function fill() {
      set.innerHTML = '';
      items.slice(0, shown).forEach(function (it) { optBtn(set, it.label, it.cls, it.fn); });
      if (shown < items.length) {
        optBtn(set, 'More options...', 'ua-nav', function () { shown += 4; fill(); toBottom(); });
      }
    }
    fill();
    body.appendChild(set);
    curSet = set;
    toBottom();
  }

  function takeTurn(label) {
    if (curSet) { curSet.remove(); curSet = null; }
    addMsg('ua-msg-me', label, false);
  }

  function reply(html, after) {
    var g = gen;
    var typing = addMsg('ua-bubble ua-typing', '<i></i><i></i><i></i>', true);
    setTimeout(function () {
      if (g !== gen) return;
      typing.remove();
      addMsg('ua-bubble', html, true);
      if (after) after();
      busy = false;
    }, reduce ? 0 : 600);
  }

  function pick(n) {
    if (busy) return;
    busy = true;
    takeTurn(n.t);
    reply(n.r || PLACEHOLDER, function () {
      if (n.o) { stack.push(cur); cur = n; }
      renderOpts();
    });
  }

  function goBack() {
    if (busy) return;
    busy = true;
    takeTurn('Back');
    reply('Sure. What would you like to know?', function () {
      cur = stack.pop();
      renderOpts();
    });
  }

  function goMain() {
    if (busy) return;
    busy = true;
    takeTurn('Main menu');
    reply('Sure. How else can I help?', function () {
      stack = [];
      cur = URSUS_FLOW;
      renderOpts();
    });
  }

  function start() {
    body.innerHTML = '';
    stack = [];
    cur = URSUS_FLOW;
    curSet = null;
    addMsg('ua-bubble', URSUS_FLOW.r, true);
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

  function resetChat() {
    gen++;
    busy = false;
    started = false;
    curSet = null;
    stack = [];
    cur = URSUS_FLOW;
    body.innerHTML = '';
    toggle(false);
  }

  /* keep the mouse wheel inside the chat: never scroll the page behind it */
  box.addEventListener('wheel', function (e) {
    var el = body;
    var inBody = el.contains(e.target);
    var canScroll = el.scrollHeight > el.clientHeight + 1;
    var atTop = el.scrollTop <= 0;
    var atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if (!inBody || !canScroll || (e.deltaY < 0 && atTop) || (e.deltaY > 0 && atEnd)) {
      e.preventDefault();
    }
  }, { passive: false });

  btn.addEventListener('click', function () { toggle(); });
  box.querySelector('#ua-chat-min').addEventListener('click', function () { toggle(false); btn.focus(); });
  box.querySelector('#ua-chat-x').addEventListener('click', function () { resetChat(); btn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) { toggle(false); btn.focus(); }
  });
})();
