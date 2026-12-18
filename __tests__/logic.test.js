import { initialState, libraryReducer } from '../src/context/libraryReducer';
import { filterGames, getGenres } from '../src/utils/filterGames';

const games = [
  { id: 1, title: 'Alpha Strike', genre: 'Shooter' },
  { id: 2, title: 'Beta Quest', genre: 'MMORPG ' },
];

test('filters by title and genre', () => {
  expect(filterGames(games, ' alpha ', 'All')).toEqual([games[0]]);
  expect(filterGames(games, '', 'MMORPG')).toEqual([games[1]]);
  expect(filterGames(games, 'alpha', 'MMORPG')).toEqual([]);
  expect(getGenres(games)).toEqual(['All', 'MMORPG', 'Shooter']);
});

test('toggles favorite on and off', () => {
  const added = libraryReducer(initialState, { type: 'toggleFavorite', game: games[0] });
  expect(added.favorites).toHaveLength(1);
  expect(libraryReducer(added, { type: 'toggleFavorite', game: games[0] }).favorites).toHaveLength(0);
});

test('saves and removes a note', () => {
  const saved = libraryReducer(initialState, { type: 'saveNote', id: 1, text: ' fun ' });
  expect(saved.notes[1]).toBe('fun');
  expect(libraryReducer(saved, { type: 'saveNote', id: 1, text: '' }).notes).toEqual({});
});
