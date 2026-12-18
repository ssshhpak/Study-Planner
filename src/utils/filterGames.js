export function getGenres(games) {
  const genres = games.map((game) => game.genre.trim());
  return ['All', ...[...new Set(genres)].sort()];
}

export function filterGames(games, query, genre) {
  const text = query.trim().toLowerCase();
  return games.filter(
    (game) => (genre === 'All' || game.genre.trim() === genre) && game.title.toLowerCase().includes(text),
  );
}
