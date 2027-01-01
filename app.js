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

  function card(c) {
    var a = el("a", "card" + (c.image ? " video" : "")); // a card with an image is a big card
    a.href = c.url;
    a.target = "_blank";
    a.rel = "noopener";
    if (c.image) {
      var shot = el("span", "shot");
      var img = el("img");
      img.src = c.image;
      img.alt = "";
      shot.append(img);
      if (c.type === "video") shot.append(icon("fa-solid fa-play"));
      a.append(shot);
    } else {
      var badge = icon(c.icon);
      if (c.color) badge.style.background = c.color;
      a.append(badge);
    }
    var words = el("span", "words");
    if (c.tag) words.append(el("span", "tag", c.tag));
    words.append(el("span", "title", c.title), el("span", "text", c.text));
    a.append(words);
    return a;
  }

  document.title = M.name;
  document.getElementById("banner").src = M.banner;
  document.getElementById("avatar").src = M.avatar;
  document.getElementById("name").textContent = M.name;
  document.getElementById("handle").textContent = M.handle;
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
    a.setAttribute("aria-label", s.name);
    var badge = icon(s.icon);
    if (s.color) badge.style.background = s.color;
    a.append(badge);
    row.append(a);
  });
  var list = document.getElementById("cards");
  M.cards.forEach(function (c) { if (c.url) list.append(card(c)); });
})();
