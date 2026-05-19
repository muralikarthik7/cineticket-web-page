fetch("/api/movies")
  .then(res => res.json())
  .then(movies => {
    let html = "";
    movies.forEach(m => {
      html += `
      <div class="movie-card">
        <img src="${m.poster}">
        <h3>${m.title}</h3>
        <a href="/movie/${m._id}">View Details</a>
      </div>`;
    });
    document.getElementById("movieList").innerHTML = html;
  });
