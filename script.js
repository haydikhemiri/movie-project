/**
 * Movie Explorer — Movie data and UI logic
 */

const movies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: ["Drama"],
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  },
  {
    id: 2,
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    genre: ["Crime", "Drama"],
    description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: ["Action", "Crime", "Drama"],
    description: "When the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 4,
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: ["Crime", "Drama"],
    description: "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  },
  {
    id: 5,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: ["Action", "Sci-Fi", "Thriller"],
    description: "A thief who steals corporate secrets through dream-sharing technology is offered a chance to have his criminal record erased.",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5uge.jpg",
  },
  {
    id: 6,
    title: "Parasite",
    year: 2019,
    rating: 8.6,
    genre: ["Comedy", "Drama", "Thriller"],
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  },
  {
    id: 7,
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    genre: ["Animation", "Adventure", "Family"],
    description: "During her family's move, a young girl wanders into a world of spirits and must find a way to save her parents.",
    poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
  },
  {
    id: 8,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 9,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: ["Action", "Sci-Fi"],
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    id: 10,
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    genre: ["Drama", "Romance"],
    description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
    poster: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
  },
];

const moviesContainer = document.getElementById("movies");
const searchInput = document.getElementById("search");
const clearSearchBtn = document.getElementById("clear-search");
const genreTagsContainer = document.getElementById("genre-tags");
const noResultsEl = document.getElementById("no-results");

let activeGenre = null;

/** Get unique genres from all movies */
function getAllGenres() {
  const set = new Set();
  movies.forEach((m) => m.genre.forEach((g) => set.add(g)));
  return Array.from(set).sort();
}

/** Build genre filter buttons */
function renderGenreFilters() {
  const genres = getAllGenres();
  genreTagsContainer.innerHTML = genres
    .map(
      (g) =>
        `<button type="button" class="genre-tag" data-genre="${g}">${g}</button>`
    )
    .join("");

  genreTagsContainer.querySelectorAll(".genre-tag").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGenre = activeGenre === btn.dataset.genre ? null : btn.dataset.genre;
      genreTagsContainer
        .querySelectorAll(".genre-tag")
        .forEach((b) => b.classList.toggle("active", b.dataset.genre === activeGenre));
      filterAndRender();
    });
  });
}

/** Match movie against search and active genre */
function matchesFilter(movie, searchTerm) {
  const term = searchTerm.trim().toLowerCase();
  const matchSearch =
    !term ||
    movie.title.toLowerCase().includes(term) ||
    movie.genre.some((g) => g.toLowerCase().includes(term));
  const matchGenre =
    !activeGenre || movie.genre.includes(activeGenre);
  return matchSearch && matchGenre;
}

/** Create DOM for one movie card */
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  card.setAttribute("role", "listitem");
  card.innerHTML = `
    <img
      class="movie-card__poster"
      src="${movie.poster}"
      alt="Poster for ${movie.title}"
      loading="lazy"
    />
    <div class="movie-card__body">
      <h2 class="movie-card__title">${movie.title}</h2>
      <div class="movie-card__meta">
        <span>${movie.year}</span>
        <span class="movie-card__rating">${movie.rating}</span>
      </div>
      <p class="movie-card__description">${movie.description}</p>
      <div class="movie-card__genres">${movie.genre.join(" · ")}</div>
    </div>
  `;
  return card;
}

/** Filter movies and render cards */
function filterAndRender() {
  const searchTerm = searchInput.value;
  const filtered = movies.filter((m) => matchesFilter(m, searchTerm));

  moviesContainer.innerHTML = "";
  filtered.forEach((movie) => {
    moviesContainer.appendChild(createMovieCard(movie));
  });

  noResultsEl.classList.toggle("hidden", filtered.length > 0);
}

/** Debounced search handler */
let searchTimeout;
function onSearchInput() {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(filterAndRender, 200);
}

function clearSearch() {
  searchInput.value = "";
  searchInput.focus();
  filterAndRender();
}

// Event listeners
searchInput.addEventListener("input", onSearchInput);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape") clearSearch();
});
clearSearchBtn.addEventListener("click", clearSearch);

// Initial render
renderGenreFilters();
filterAndRender();
