
window.allMovies = [];

const button = document.getElementById("getCatalogBtn");

button.addEventListener("click", fetchGhibliCatalog);

async function fetchGhibliCatalog() {
  const URL = "https://ghibliapi.dev/films";
  const spinner = document.getElementById("loadingSpinner");
  const home = document.getElementById("home");
  const catalogPage = document.getElementById("catalogPage");
  const container = document.getElementById("catalogCards");

  try {
    home.classList.add("hidden");
    catalogPage.classList.remove("hidden");
    container.innerHTML = "";

    spinner.classList.remove("hidden");

    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

 
    window.allMovies = data;

    spinner.classList.add("hidden");

    renderCatalog(data);

  }catch (error) {
  spinner.classList.add("hidden");

  const container = document.getElementById("catalogCards");

  container.innerHTML = `
    <div class="fixed inset-0 flex flex-col items-center justify-center bg-base-200 z-50 text-center">
      <h1 class="text-6xl font-bold text-pink-500 mb-4">
        404
      </h1>
      <p class="text-2xl font-semibold mb-2">
        Something went wrong
      </p>
      <button 
        onclick="location.reload()" 
        class="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl shadow-lg transition">
        Try Again
      </button>
    </div>
  `;
}

}

function renderCatalog(movies) {
  const container = document.getElementById("catalogCards");

  
  container.innerHTML = "";

  if (movies.length === 0) {
    container.innerHTML = `
      <div class="text-center col-span-full mt-10">
        <h2 class="text-2xl font-bold text-pink-500">
          No movies found!!! 🎬
        </h2>
      </div>
    `;
    return;
  }

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add(
      "card",
      "shadow-2xl",
      "hover:scale-105",
      "transition",
      "duration-300",
      "rounded-2xl"
    );

    card.innerHTML = `
      <figure class="p-4">
        <img src="${movie.image || 'https://via.placeholder.com/300x400?text=Ghibli+Image'}"
             alt="${movie.title}"
             class="rounded-xl object-cover h-64 w-full"/>
      </figure>
      <div class="card-body">
        <h3 class="card-title">${movie.title}</h3>
        <p class="text-sm text-gray-600">
          ${(movie.description || "No description").substring(0, 120)}...
        </p>
        <div class="card-actions justify-end">
          <span class="badge bg-pink-500 text-white border-none p-4">
            Director: ${movie.director}
          </span>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}
