/* snqn/script.js
   Companion for snqn/style.css. Paste into Settings > Custom JavaScript.

   It adds the site hostname to each entry, hides read entries, removes an
   entry when it becomes read, and builds a sort selector plus two buttons. */

(function () {
  "use strict";

  var KEY = "snqn-miniflux";
  var READING = /^\/(unread|feed\/|category\/|search|tag\/)/;

  var SORTS = [
    ["default", "Default"],
    ["newest", "Newest"],
    ["oldest", "Oldest"],
    ["feed", "Feed"],
    ["category", "Category"],
    ["random", "Random"],
  ];

  /* ---- helpers ---- */

  function el(tag, props, children) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (key) {
      node[key] = props[key];
    });
    (children || []).forEach(function (child) {
      if (child) node.append(child);
    });
    return node;
  }

  function state() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch (error) {
      return {};
    }
  }

  function save(patch) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Object.assign(state(), patch)));
    } catch (error) {
      /* Storage can be blocked. The theme still works without it. */
    }
  }

  function entries() {
    return Array.prototype.slice.call(
      document.querySelectorAll(".items > .entry-item")
    );
  }

  function isReading() {
    return READING.test(location.pathname);
  }

  function sortKey() {
    return "sort:" + location.pathname.replace(/\/all$/, "");
  }

  function text(entry, selector) {
    var node = entry.querySelector(selector);
    return node ? node.textContent.trim() : "";
  }

  function timeOf(entry) {
    var node = entry.querySelector(".item-meta-info-timestamp time");
    var value = node ? Date.parse(node.getAttribute("datetime")) : NaN;
    return Number.isNaN(value) ? 0 : value;
  }

  function hostOf(entry) {
    var link = entry.querySelector(".item-meta-icons-external-url a[href]");
    var feed = entry.querySelector(".item-meta-info-title a[title]");
    var source = (link && link.href) || (feed && feed.getAttribute("title")) || "";
    if (!source) return "";
    var host;
    try {
      host = new URL(source, location.href).hostname.replace(/^www\./, "");
    } catch (error) {
      return "";
    }
    return host === location.hostname ? "" : host;
  }

  /* ---- sorting ---- */

  function byKey(list, key, descending) {
    return list.slice().sort(function (a, b) {
      var left = key(a);
      var right = key(b);
      var order = left < right ? -1 : left > right ? 1 : 0;
      return descending ? -order : order;
    });
  }

  function applySort(mode) {
    var list = entries();
    if (list.length < 2) return;

    var ordered = list;
    if (mode === "newest") {
      ordered = byKey(list, timeOf, true);
    } else if (mode === "oldest") {
      ordered = byKey(list, timeOf, false);
    } else if (mode === "feed") {
      ordered = byKey(list, function (entry) {
        return text(entry, ".item-meta-info-title a");
      }, false);
    } else if (mode === "category") {
      ordered = byKey(list, function (entry) {
        return text(entry, ".category a") + " " + text(entry, ".item-meta-info-title a");
      }, false);
    } else if (mode === "random") {
      ordered = byKey(list, Math.random, false);
    }

    ordered.forEach(function (entry, index) {
      entry.style.order = mode === "default" ? "" : String(index);
    });
  }

  /* ---- read state ---- */

  function hideRead() {
    return state().hideRead !== false;
  }

  function applyHideRead() {
    var enabled = hideRead();
    entries().forEach(function (entry) {
      var read = entry.classList.contains("item-status-read");
      var current = entry.classList.contains("current-item");
      entry.classList.toggle("snqn-hidden", enabled && read && !current);
    });
  }

  function watch() {
    var container = document.querySelector(".items");
    if (!container || !isReading()) return;

    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        var entry = mutation.target;
        if (!(entry instanceof HTMLElement)) return;
        if (!entry.classList.contains("entry-item")) return;
        if (!entry.classList.contains("item-status-read")) return;
        if (entry.classList.contains("current-item")) return;
        /* Act on the change into read, not on every class change. */
        if (/\bitem-status-read\b/.test(mutation.oldValue || "")) return;
        entry.remove();
      });
    }).observe(container, {
      attributes: true,
      attributeFilter: ["class"],
      attributeOldValue: true,
      subtree: true,
    });
  }

  /* ---- presentation ---- */

  function annotate() {
    entries().forEach(function (entry) {
      var meta = entry.querySelector(".item-meta-info");
      if (!meta || meta.querySelector(".item-meta-info-domain")) return;
      var host = hostOf(entry);
      if (!host) return;
      meta.prepend(
        el("li", { className: "item-meta-info-domain", textContent: "(" + host + ")" })
      );
    });
  }

  function openRandom() {
    var unread = entries().filter(function (entry) {
      return !entry.classList.contains("item-status-read");
    });
    if (!unread.length) return;

    var entry = unread[Math.floor(Math.random() * unread.length)];
    var link =
      entry.querySelector(".item-meta-icons-external-url a[href]") ||
      entry.querySelector(".item-title a");
    if (link) window.open(link.href, "_blank", "noopener");

    var toggle = entry.querySelector("[data-toggle-status]");
    if (toggle) toggle.click();
  }

  function buildControls() {
    var header = document.querySelector(".page-header");
    if (!header || header.querySelector(".snqn-controls")) return;

    var list = entries();
    if (!list.length) return;

    var bar = el("div", { className: "snqn-controls" });

    if (list.length > 1) {
      var stored = state()[sortKey()] || "default";
      var select = el("select", { id: "snqn-sort", title: "Sort entries" });
      SORTS.forEach(function (mode) {
        select.append(
          el("option", {
            value: mode[0],
            textContent: mode[1],
            selected: mode[0] === stored,
          })
        );
      });
      select.addEventListener("change", function () {
        applySort(select.value);
        var patch = {};
        patch[sortKey()] = select.value;
        save(patch);
      });
      bar.append(select);
    }

    bar.append(
      el("button", {
        id: "snqn-random",
        type: "button",
        textContent: "Random",
        title: "Open a random unread entry",
        onclick: openRandom,
      })
    );

    if (isReading()) {
      var toggle = el("button", { id: "snqn-hide-read", type: "button" });
      function sync() {
        var on = hideRead();
        toggle.textContent = on ? "Show read" : "Hide read";
        toggle.title = on
          ? "Show entries that are already read"
          : "Hide entries that are already read";
      }
      toggle.addEventListener("click", function () {
        save({ hideRead: !hideRead() });
        sync();
        applyHideRead();
      });
      sync();
      bar.append(toggle);
    }

    header.append(bar);
  }

  /* ---- start ---- */

  function init() {
    annotate();
    /* Only reading lists hide read entries. On /history and /starred every
       entry is read, so hiding there would empty the page. */
    if (isReading()) applyHideRead();
    watch();
    buildControls();

    var stored = state()[sortKey()];
    if (stored && stored !== "default") applySort(stored);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

