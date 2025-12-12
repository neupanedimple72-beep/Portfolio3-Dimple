movieElement.innerHTML = `
  <p>${movie.title} (${movie.year}) - ${movie.genre}</p>
  <div class="actions">
    <button onclick="editMoviePrompt(${movie.id}, '${movie.title}', ${movie.year}, '${movie.genre}')">
      <i class="fas fa-edit"></i>
    </button>
    <button onclick="deleteMovie(${movie.id})">
      <i class="fas fa-trash-alt"></i>
    </button>
  </div>
`;
