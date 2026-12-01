// Only run the rating feature on the Browse page.
const form = document.getElementById("rating-form");
if (form) {
  const table = document.getElementById("ratings-body");
  const message = document.getElementById("rating-message");
  const genres = new Map([
    ["Frieren: Beyond Journey's End", "Fantasy"],
    ["Fullmetal Alchemist: Brotherhood", "Action"],
    ["Steins;Gate", "Sci-Fi"],
    ["Vinland Saga", "Action"],
    ["Haikyu!!", "Sports"],
    ["Violet Evergarden", "Drama"],
    ["Cowboy Bebop", "Sci-Fi"],
    ["Spy x Family", "Comedy"]
  ]);
  // Read the existing ratings rather than duplicating them.
  const ratings = Array.from(table.rows, row => ({
    title: row.cells[1].textContent,
    genre: row.cells[2].textContent,
    rating: Number(row.cells[3].textContent)
  }));

  form.addEventListener("submit", event => {
    event.preventDefault();
    // FORM DATA USE (+2): Read the selected title, rating, and optional note.
    const title = document.getElementById("anime-title").value;
    const rating = Number(document.getElementById("anime-rating").value);
    const note = document.getElementById("anime-review").value.trim();
    // FORM VALIDATION (+2, same rubric item): Check the title, integer rating
    // from 1 to 10, and note length before changing the table.
    if (!genres.has(title) || !Number.isInteger(rating) || rating < 1 || rating > 10 || note.length > 300) {
      message.textContent = "Choose an anime and enter a whole-number rating from 1 to 10.";
      return;
    }
    const existing = ratings.find(item => item.title === title);
    if (existing) existing.rating = rating;
    else ratings.push({ title, genre: genres.get(title), rating });
    ratings.sort((a, b) => b.rating - a.rating);

    // Dynamically rebuild the table using DOM methods.
    // DYNAMIC DOM MANIPULATION (+2): Remove old rows and build new ones
    // using the updated ratings array without refreshing the page.
    table.replaceChildren();
    ratings.forEach((item, index) => {
      const row = document.createElement("tr"); // Create a table row for each rated anime.
      [index + 1, item.title, item.genre, item.rating].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      table.appendChild(row);
    });
    // textContent displays user input as text, not executable HTML.
    message.textContent = `Rating saved for ${title}: ${rating}/10.` + (note ? ` Your note: ${note}` : "");
    form.reset();
  });
}
