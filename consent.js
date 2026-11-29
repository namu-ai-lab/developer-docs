/* Google Analytics on the developer docs, with the same cookie choice as namuai-lab.com and contribuer (the founder,
   29 Nov 2026). Mintlify runs every .js file in this folder on every page, once per visit (its docs: Custom scripts).
   - One Google Analytics stream for every Namu site (namuai-lab.com and its subdomains), in Consent Mode v2: cookieless
     until the visitor accepts; no advertising storage, signals or personalisation. Page views carry the path only.
   - The card asks once and names no tool (the founder, 29 Nov 2026: say what it helps build; the privacy policy names
     them); refusing is as easy as accepting. Visiting any page with #cookies opens it again.
   - ?analytics=off stops all measuring in this browser, ?analytics=on resumes.
   No heatmaps here: Clarity runs on the Lab's site and contribuer only. */
(function () {
  var GA_ID = "G-QS2P1ZSHP5";
  var KEY = "namu-consent", OFF = "namu-analytics-off";
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* blocked: asked again */ } },
    del: function (k) { try { window.localStorage.removeItem(k); } catch (e) { /* idem */ } },
  };
  var flag = new URLSearchParams(window.location.search).get("analytics");
  if (flag === "off") store.set(OFF, "1");
  if (flag === "on") store.del(OFF);
  if (store.get(OFF) === "1" || window.__namuMeasure) return;
  window.__namuMeasure = true;

  var fr = /^\/fr(\/|$)/.test(window.location.pathname);
  var copy = fr
    ? { text: "En acceptant les cookies de mesure, vous nous aidez à construire Namu et à rendre cette documentation plus utile pour vous. Nous voyons comment les pages sont utilisées, rien de ce que vous tapez.", more: "En savoir plus", href: "https://www.namuai-lab.com/fr/privacy#cookies", refuse: "Refuser", accept: "Accepter" }
    : { text: "By accepting measurement cookies, you help us build Namu and make these docs better for you. We see how the pages are used, nothing you type.", more: "Learn more", href: "https://www.namuai-lab.com/privacy#cookies", refuse: "Refuse", accept: "Accept" };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: store.get(KEY) === "granted" ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  window.gtag("set", "ads_data_redaction", true);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });

  function pageView() {
    window.gtag("event", "page_view", { page_location: window.location.origin + window.location.pathname, page_title: document.title });
  }
  pageView();
  window.addEventListener("mintlify:navigate", function () { setTimeout(pageView, 0); });

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
  document.head.appendChild(tag);

  var card = null;
  function close() { if (card) { card.remove(); card = null; } }
  function answer(c) {
    store.set(KEY, c);
    window.gtag("consent", "update", { analytics_storage: c });
    close();
  }
  function open() {
    if (card) return;
    card = document.createElement("section");
    card.className = "namu-ck";
    card.setAttribute("role", "region");
    card.setAttribute("aria-label", "Cookies");
    var p = document.createElement("p");
    p.textContent = copy.text + " ";
    var a = document.createElement("a");
    a.href = copy.href; a.textContent = copy.more;
    p.appendChild(a);
    var acts = document.createElement("div");
    acts.className = "namu-ck-acts";
    [["denied", copy.refuse, ""], ["granted", copy.accept, " ink"]].forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "namu-ck-btn" + b[2]; btn.textContent = b[1];
      btn.addEventListener("click", function () { answer(b[0]); });
      acts.appendChild(btn);
    });
    card.appendChild(p); card.appendChild(acts);
    document.body.appendChild(card);
  }
  if (store.get(KEY) !== "granted" && store.get(KEY) !== "denied") open();
  function maybeOpen() { if (window.location.hash === "#cookies") open(); }
  window.addEventListener("hashchange", maybeOpen);
  maybeOpen();
})();
