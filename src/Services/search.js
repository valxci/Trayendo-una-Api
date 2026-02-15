document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", function (e) {

    const searchTerm = e.target.value.toLowerCase();

    if (!window.allMovies) return;

    const filteredMovies = window.allMovies.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm)
    );

    renderCatalog(filteredMovies);
  });

});
