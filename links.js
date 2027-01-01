// EDIT THIS FILE ONLY. The page builds itself from it.
//
// - The order of the cards on the page is the order in this list. Move a card up or down to change its position.
// - A card with an empty url ("") is not shown. Fill in the url to show it.
// - A card with an image is a big card with a picture. type "video" adds the play button. All other cards are the small ones.
// - icon: a Font Awesome class, such as "fa-brands fa-youtube" or "fa-solid fa-heart". Find the names on
//   https://fontawesome.com/search?ic=free (free icons only: brands and solid). One or two letters also work.
// - latest: true on a card makes it the newest video of the YouTube channel. A workflow updates it each hour (see README.md).
// - socials is the row of small round icons under the bio. Its order is the order in the list, and an empty url hides one.
// - color: the color of the round icon.
window.MAGPIE = {
  name: "Magpie Fanfic",
  bio: "I'm rewriting Harry Potter with a girl Malfoy. All of it. It was meant to be ten minutes, and then bed.",
  banner: "img/banner.jpg",

  socials: [
    { name: "Patreon", url: "https://www.patreon.com/MagpieFanfic", icon: "fa-brands fa-patreon", color: "#e8833a" },
    { name: "YouTube", url: "https://www.youtube.com/@MagpieFanfic", icon: "fa-brands fa-youtube", color: "#d8402f" },
    { name: "TikTok", url: "https://www.tiktok.com/@magpiefanfic", icon: "fa-brands fa-tiktok", color: "#1f8f88" },
    { name: "Threads", url: "https://www.threads.com/@magpiefanfic", icon: "fa-brands fa-threads", color: "#3b3250" },
  ],

  cards: [
    {
      type: "video",
      latest: true, // latest.js replaces url, title and image with the newest video of the channel. These are the fallback.
      tag: "New video",
      title: "I was going to write her one scene",
      text: "The newest one, straight from the channel.",
      url: "https://youtu.be/DuylL5yA44I",
      image: "img/video-1.jpg",
    },
    {
      type: "video",
      tag: "Listen",
      title: "The audiobook, as a podcast",
      text: "Book One, one chapter at a time. Eleven hours, and free.",
      url: "https://www.patreon.com/collection/2592237?view=condensed",
      image: "img/podcast-1.jpg",
    },
    {
      title: "Book One, as files",
      text: "An epub to read, an m4b to listen to. Both free.",
      url: "https://www.patreon.com/MagpieFanfic/posts/book-one-in-one-180086851",
      icon: "fa-solid fa-book-open",
      color: "#1f8f88",
    },
    {
      title: "Patreon",
      text: "Support the rewrite. It keeps me in toast.",
      url: "https://www.patreon.com/MagpieFanfic",
      icon: "fa-brands fa-patreon",
      color: "#e8833a",
    },
    {
      title: "YouTube",
      text: "The long videos. Rules, a scoreboard, and scenes read aloud.",
      url: "https://www.youtube.com/@MagpieFanfic",
      icon: "fa-brands fa-youtube",
      color: "#d8402f",
    },
    {
      title: "TikTok",
      text: "The loud one. Short clips at silly hours.",
      url: "https://www.tiktok.com/@magpiefanfic",
      icon: "fa-brands fa-tiktok",
      color: "#1f8f88",
    },
    {
      title: "Threads",
      text: "The honest one. What I noticed at four in the morning.",
      url: "https://www.threads.com/@magpiefanfic",
      icon: "fa-brands fa-threads",
      color: "#3b3250",
    },
  ],

  // The Books tab. One row for each book: the cover, the words and a play button. The row opens the url.
  books: [
    {
      tag: "Book One",
      title: "Draconia Malfoy and the Old Red Stone",
      text: "The audiobook. Twenty chapters, about eleven hours. Free, on Patreon.",
      url: "https://www.patreon.com/collection/2592237?view=condensed",
      cover: "img/book-1-cover.jpg",
    },
  ],

  footer: "Magpie Fanfic is a fan project. It is not connected to J.K. Rowling, Warner Bros. or HBO.",
};
