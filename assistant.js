/* « Namu », the assistant, on the developer docs: a bubble bottom right that opens Namu's assistant in a frame from the
   platform (platform.namuai-lab.com/[lang]/assistant, which only these docs and www.namuai-lab.com may frame). It
   answers from Namu's public pages, gives the steps and opens the right page: a docs page, a console page, the API
   keys. Mintlify runs every .js file in this folder on every page (its docs: Custom scripts).
   Nothing loads until the bubble is tapped, so the pages stay as light as they were. Links in its answers open in this
   window; on a computer it opens again on the next page (sessionStorage, this tab only). Its « Fermer » asks this page
   to close it, with a message from the platform that carries nothing. */
(function () {
  if (window.__namuAssistant) return;
  window.__namuAssistant = true;

  var PLATFORM = "https://platform.namuai-lab.com";
  var STORE = "namu-assistant-dock";
  var fr = function () { return /^\/fr(\/|$)/.test(window.location.pathname); };
  var copy = function () {
    return fr()
      ? { launcher: "Demander à Namu", frame: "Namu, l’assistant", loading: "Un instant…" }
      : { launcher: "Ask Namu", frame: "Namu, the assistant", loading: "One moment…" };
  };
  var store = {
    get: function () { try { return window.sessionStorage.getItem(STORE); } catch (e) { return null; } },
    set: function (v) { try { window.sessionStorage.setItem(STORE, v); } catch (e) { /* private mode */ } },
  };
  var wide = function () { return window.matchMedia("(min-width: 641px)").matches; };

  var css = document.createElement("style");
  css.textContent = [
    ".nmas-launch,.nmas-panel{font-family:\"DM Sans\",ui-sans-serif,system-ui,-apple-system,sans-serif}",
    ".nmas-launch{position:fixed;z-index:60;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 20px 0 7px;border:0;border-radius:9999px;background:#1C1410;color:#fff;font-size:15px;font-weight:500;letter-spacing:-.005em;cursor:pointer;box-shadow:0 10px 30px rgba(28,20,16,.22),0 1px 3px rgba(28,20,16,.2);transition:transform .25s cubic-bezier(.2,0,0,1),box-shadow .25s cubic-bezier(.2,0,0,1)}",
    ".nmas-launch:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(28,20,16,.26),0 2px 4px rgba(28,20,16,.2)}",
    ".nmas-launch:focus-visible{outline:2px solid #6B3E1E;outline-offset:3px}",
    ".nmas-mark{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#E8935A;color:#1C1410}",
    ".nmas-panel{position:fixed;z-index:60;right:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));width:400px;height:min(700px,calc(100vh - 40px));height:min(700px,calc(100dvh - 40px));border:1px solid rgba(28,20,16,.09);border-radius:28px;background:#FFFAF1;overflow:hidden;box-shadow:0 28px 70px rgba(28,20,16,.24),0 2px 8px rgba(28,20,16,.08)}",
    ".nmas-panel iframe{display:block;width:100%;height:100%;border:0;background:transparent}",
    ".nmas-wait{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#7A6352;font-size:15px}",
    // a phone: only the mark, a round button that covers little of the page; the words stay for screen readers
    "@media (max-width:640px){.nmas-panel{inset:0;width:auto;height:100vh;height:100dvh;border:0;border-radius:0}.nmas-launch{width:56px;height:56px;padding:0;justify-content:center;gap:0;border-radius:50%}.nmas-mark{width:42px;height:42px}.nmas-mark svg{width:19px;height:19px}.nmas-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}",
    "@media (max-width:680px){body:has(.namu-ck) .nmas-launch{display:none}}",
    "@media print{.nmas-launch,.nmas-panel{display:none}}",
  ].join("\n");
  document.head.appendChild(css);

  var WAVE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg>';
  var launch = null, panel = null;

  function close() {
    store.set("closed");
    if (panel) { panel.remove(); panel = null; }
    showLaunch();
    if (launch) launch.focus();
  }
  function open() {
    store.set("open");
    if (launch) { launch.remove(); launch = null; }
    var t = copy();
    panel = document.createElement("div");
    panel.className = "nmas-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", t.frame);
    var wait = document.createElement("p");
    wait.className = "nmas-wait";
    wait.setAttribute("aria-live", "polite");
    wait.textContent = t.loading;
    var frame = document.createElement("iframe");
    frame.title = t.frame;
    frame.allow = "microphone; autoplay";
    frame.src = PLATFORM + (fr() ? "/fr/assistant" : "/assistant") + "?surface=docs&path=" + encodeURIComponent(window.location.pathname);
    frame.addEventListener("load", function () { wait.remove(); });
    panel.appendChild(wait);
    panel.appendChild(frame);
    document.body.appendChild(panel);
  }
  function showLaunch() {
    if (launch || panel) return;
    launch = document.createElement("button");
    launch.type = "button";
    launch.className = "nmas-launch";
    launch.setAttribute("aria-haspopup", "dialog");
    launch.innerHTML = '<span class="nmas-mark">' + WAVE + "</span>";
    var label = document.createElement("span");
    label.className = "nmas-label";
    label.textContent = copy().launcher;
    launch.appendChild(label);
    launch.addEventListener("click", open);
    document.body.appendChild(launch);
  }

  window.addEventListener("message", function (e) {
    if (e.origin === PLATFORM && e.data && e.data.namu === "assistant" && e.data.close) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel) close(); });

  function start() { if (store.get() === "open" && wide()) open(); else showLaunch(); }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
