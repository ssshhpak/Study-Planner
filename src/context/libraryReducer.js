export const initialState = { tasks: [], favorites: [], notes: {} };

export function libraryReducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return { ...initialState, ...action.payload };
    case 'addTask':
      return { ...state, tasks: [action.task, ...state.tasks] };
    case 'toggleTask':
      return { ...state, tasks: state.tasks.map((task) => task.id === action.id ? { ...task, completed: !task.completed } : task) };
    case 'deleteTask':
      return { ...state, tasks: state.tasks.filter((task) => task.id !== action.id) };
    // Retained for the original logic module's compatibility while the app is repurposed.
    case 'toggleFavorite': {
      const { id, title, genre, thumbnail, short_description } = action.game;
      const exists = state.favorites.some((game) => game.id === id);
      return { ...state, favorites: exists ? state.favorites.filter((game) => game.id !== id) : [...state.favorites, { id, title, genre, thumbnail, short_description }] };
    }
    case 'saveNote': {
      const notes = { ...state.notes };
      const text = action.text.trim();
      if (text) notes[action.id] = text;
      else delete notes[action.id];
      return { ...state, notes };
    }
    default:
      return state;
  }
}
