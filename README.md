# CrunchyRate – Anime Rater and Watchlist

CS146 group project by Ian Zambrano, Jayden Tumbokon, Jessie Ibea, and Noah Tumibay.

A responsive HTML/CSS front end for rating anime, keeping a watchlist, viewing watch metrics, customizing a profile, and sharing a snapshot of your lists.

## Pages

| Page | Purpose | User story |
| --- | --- | --- |
| `index.html` | Landing page: Top Anime (top 3 by rating), Soon to Watch, and Share button | 1, 2, 5 |
| `browse.html` | Anime catalog with watch status, and your ratings, highest first | 1, 2 |
| `profile.html` | Profile with stickers, watch metrics, and Watching/Watched/Soon to Watch lists | 3, 4, 5 |
| `snapshot.html` | Shareable snapshot opened by the Share button (not in the nav) | 5 |
| `about.html` | Project and team info | – |

All styles live in `styles.css`. Images are in `images/`.

## Responsive layouts

- **Desktop** (wider than 900px): 3-column card grids and lists; profile and metrics side by side.
- **Tablet** (900px and below): 2-column cards; lists, profile, and metrics stack.
- **Phone** (600px and below): single column, centered wrapping nav, stacked header.

## Interactivity (JavaScript phase)

Every page loads the external file `script.js` (no inline or embedded JS). The Browse page has a **Rate an Anime** form with three kinds of input: a `<select>` for the title, a number `<input>` for the 1–10 rating, and a `<textarea>` for an optional note. When the form is submitted, a `submit` event listener:

1. checks the input: the title must be in the list, the rating must be a whole number from 1 to 10, and the note can be at most 300 characters;
2. adds the rating, or updates it if that title is already rated, then sorts the ratings from highest to lowest;
3. rebuilds the **My Ratings** table with `createElement` and `textContent`, without reloading the page;
4. shows a confirmation message that includes the user's note.

User input is shown only through `textContent`, never `innerHTML`, so anything typed into the form is displayed as plain text and can't run as HTML or script.

## Validation

All HTML pages pass the W3C Nu HTML Checker with no errors or warnings.
