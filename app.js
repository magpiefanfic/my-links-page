// Builds the page from links.js. To change links, texts or the order of the cards, edit links.js, not this file.
(function () {
  var M = window.MAGPIE;
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // An icon is a Font Awesome class ("fa-brands fa-youtube") or one or two letters.
  function icon(name) {
    var badge = el("span", "icon");
    if (/^fa-/.test(name || "")) {
      var i = el("i", name);
      i.setAttribute("aria-hidden", "true");
      badge.append(i);
    } else {
      badge.textContent = name || "";
    }
    return badge;
  }

  // Each link opens a new tab. A screen reader says so.
  function newTab(a) {
    a.target = "_blank";
    a.rel = "noopener";
    a.append(el("span", "sr", " (opens in a new tab)"));
    return a;
  }

  function words(c) {
    var w = el("span", "words");
    if (c.tag) w.append(el("span", "tag", c.tag));
    w.append(el("span", "title", c.title), el("span", "text", c.text));
    return w;
  }

  function picture(src, cls) {
    var img = el("img", cls);
    img.src = src;
    img.alt = ""; // the title of the card says what it is
    return img;
  }

  function card(c) {
    var a = el("a", "card" + (c.image ? " video" : "")); // a card with an image is a big card
    a.href = c.url;
    if (c.image) {
      var shot = el("span", "shot");
      shot.append(picture(c.image));
      if (c.type === "video") shot.append(icon("fa-solid fa-play"));
      a.append(shot);
    } else {
      var badge = icon(c.icon);
      if (c.color) badge.style.background = c.color;
      a.append(badge);
    }
    a.append(words(c));
    return newTab(a);
  }

  // A row of the Books tab: the cover, the words and a play button.
  function book(b) {
    var a = el("a", "card book");
    a.href = b.url;
    a.append(picture(b.cover, "cover"), words(b), icon("fa-solid fa-play"));
    return newTab(a);
  }

  function item(list, a) {
    var li = el("li");
    li.append(a);
    list.append(li);
  }

  document.getElementById("banner").src = M.banner;
  document.getElementById("bio").textContent = M.bio;
  document.getElementById("footer").textContent = M.footer;
  var row = document.getElementById("socials");
  M.socials.forEach(function (s) {
    if (!s.url) return;
    var a = el("a", "social");
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.title = s.name;
    a.setAttribute("aria-label", s.name + " (opens in a new tab)");
    var badge = icon(s.icon);
    if (s.color) badge.style.background = s.color;
    a.append(badge);
    item(row, a);
  });
  var list = document.getElementById("cards");
  M.cards.forEach(function (c) {
    if (c.latest && window.MAGPIE_LATEST) Object.assign(c, window.MAGPIE_LATEST);
    if (c.url) item(list, card(c));
  });
  var shelf = document.getElementById("books");
  M.books.forEach(function (b) { if (b.url) item(shelf, book(b)); });

  // The tabs. Left and right arrows move between them. "#books" in the address opens the Books tab.
  var tabs = [].slice.call(document.querySelectorAll("[role=tab]"));
  function show(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    history.replaceState(null, "", tab.id === "tab-books" ? "#books" : location.pathname + location.search);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(t); });
    t.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) show(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });
  if (location.hash === "#books") show(tabs[1]);
})();
