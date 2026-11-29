// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// AI use: // AI use: I used an AI assistant (Claude) to help draft the JavaScript code. I translate some of my code comments into English.
// Some parts of the code I had not fully learned yet (for example new Set(), event.target.closest(), the ternary operator and the email regular expression), so I asked the AI to explain and teach them to me step by step.
// I tested every part in the browser, and now I understand how all of the code works and can explain it.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");

// Change the heading text with textContent.
pageTitle.textContent = "Campus Cafe: Today's Menu";

// Hide or show the note, then update the button text and aria-expanded.
noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Switch between light and dark mode, then update the button text and aria-pressed.
themeBtn.addEventListener("click", function () {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", nextTheme);
  themeBtn.textContent = nextTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(nextTheme === "dark"));
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

// Remember which item ids are saved, so the count stays correct and saved cards stay saved after filtering.
const savedIds = new Set();

// Turn a price number into text: Free, Under $5, or the dollar amount.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }
  if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Build the HTML for one card (the data comes from our own items array, not from the visitor).
function cardHTML(item) {
  const isSaved = savedIds.has(item.id);
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2>${item.title}</h2>
          <p>Category: ${item.category}</p>
          <p>Price: ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}" data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

// Show how many items are saved right now.
function updateSavedCount() {
  savedCount.textContent = savedIds.size;
}

// One listener on #tourList handles every Save button (event delegation).
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const id = Number(button.dataset.id);
  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }
  const isSaved = savedIds.has(id);
  button.classList.toggle("is-saved", isSaved);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  updateSavedCount();
});

// TEMPORARY (delete in the next step): draw all cards once with map and join.
tourList.innerHTML = items.map(cardHTML).join("");

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
const searchBox = document.querySelector("#searchBox");
const count = document.querySelector("#count");
const filterButtons = document.querySelectorAll(".filter-btn");

// The two state variables: the chosen category and the search text.
let activeCategory = "All";
let query = "";

// Filter the items by category AND search text, draw the cards with map and join, and update the count.
function update() {
  const shown = items.filter(function (item) {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery = item.title.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  tourList.innerHTML = shown.map(cardHTML).join("");

  if (shown.length === 0) {
    count.textContent = "No items match your search. Try another word or category.";
  } else {
    count.textContent = `Showing ${shown.length} of ${items.length} items`;
  }
  updateSavedCount();
}

// Each category button sets activeCategory, moves is-active and aria-pressed, then redraws.
filterButtons.forEach(function (button) {
  // When a category button is clicked, make it the active one.
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;
    filterButtons.forEach(function (other) {
      const isActive = other === button;
      other.classList.toggle("is-active", isActive);
      other.setAttribute("aria-pressed", String(isActive));
    });
    update();
  });
});

// Typing in the search box sets query (lowercase, no extra spaces) and redraws.
searchBox.addEventListener("input", function () {
  query = searchBox.value.trim().toLowerCase();
  update();
});

// Draw the cards for the first time when the page loads.
update();