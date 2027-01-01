# Magpie Fanfic: the links page

One page with all the links of Magpie, as on Linktree. It is plain HTML, CSS and JS. It has no build step and it loads nothing from other sites.

To see it, open `index.html` in a browser.

## How to change it

**Edit `links.js` only.**

| To do this | Do this in `links.js` |
|---|---|
| Change a link or a text | Change `url`, `title` or `text` of the card |
| Change the position of a card | Move the card up or down in the `cards` list. The order in the list is the order on the page |
| Hide a card | Make its `url` empty: `url: ""` |
| Change the row of small icons under the bio | The `socials` list. It works as the cards: the order of the list, and an empty `url` hides one |
| Add a card | Copy a card, and change its values |
| Add a big card with a picture | Give the card an `image` (960 pixels wide, 16:9, in `img/`). With `type: "video"` it also gets the play button |
| Change the first video | No action. The card with `latest: true` shows the newest long video of the channel (no Shorts). The workflow `.github/workflows/latest-video.yml` runs `.github/latest-video.mjs` each hour and commits `latest.js` and `img/latest.jpg` when the video changed. To update it immediately: the "Actions" tab on GitHub, "Latest video", "Run workflow". `tag` and `text` of the card stay as in `links.js` |
| Change an icon | `icon` is a Font Awesome class, such as `"fa-brands fa-youtube"` or `"fa-solid fa-heart"`. Find the names on https://fontawesome.com/search?ic=free. One or two letters also work. `color` is the color of the circle |
| Change the name, the bio or the footer | The values at the top and the bottom of the file. Make the same change to the bio and the footer in `index.html`: that text is for search engines and for a browser with no JavaScript |
| Add a book to the Books tab | Copy the row in the `books` list and change its values. Put the cover in `img/` (square, 480 pixels) |
| Change a link | After `links.js`, make the same change in three places for search engines and AI agents: the `application/ld+json` block and the `noscript` list in `index.html`, and `llms.txt` |

Other files:

| File | What it is |
|---|---|
| `style.css` | The look. The colors are at the top |
| `app.js` | Builds the page from `links.js`. No change is necessary here |
| `img/podcast-1.jpg` | The picture of the podcast card |
| `img/avatar.jpg` | A browser tab icon. The page does not show it |
| `img/banner.jpg` | The picture at the top (the X banner, 3:1) |
| `img/video-1.jpg` | The picture of the video card if `latest.js` is not there |
| `latest.js`, `img/latest.jpg` | The newest video. The workflow writes them. Do not edit |
| `robots.txt`, `sitemap.xml` | For search engines |
| `llms.txt` | A plain summary of the project and its links, for AI agents |
| `img/book-1-cover.jpg` | The cover of Book One in the Books tab |
| `fonts/` | Berkshire Swash, the font of the line under the banner. Its license is `fonts/OFL.txt` |
| `fontawesome/` | The icon font: three CSS files and two font files |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

The icons are Font Awesome Free 7.3.1. Its files are in `fontawesome/` (the brands and solid styles only), so the page still loads nothing from other sites. The license is in `fontawesome/LICENSE.txt`. An icon of a different style (regular, or a Pro icon) does not show.

## How to publish it with GitHub Pages

The public repository is `https://github.com/magpiefanfic/my-links-page`. The local copy is `~/Development/my-links-page`. It is a separate repository, so nothing of the private repository goes there.

Each commit in that repository has the author "Magpie Fanfic" with the private GitHub address of the account. This is set in the repository itself (`git config user.name`, `git config user.email`), not in the global settings.

1. Push: `git push -u origin main` (sign in as `magpiefanfic` when git asks).
2. In the repository on GitHub: **Settings > Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch". Set **Branch** to `main` and the folder to `/ (root)`. Save.
3. The page is at `https://magpiefanfic.com/`. The file `CNAME` holds the domain: do not delete it. The old address `https://magpiefanfic.github.io/my-links-page/` sends the visitor to the domain. A publish can take up to 10 minutes.

After a change: edit `links.js`, then `git commit -am "Update links"` and `git push`.

## After the first publish

- The DNS of the domain is at GoDaddy: four `A` records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` record for `www` to `magpiefanfic.github.io`.
- Put the address of the page in the bio of each account.
