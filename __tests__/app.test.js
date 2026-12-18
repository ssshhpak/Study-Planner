import { fireEvent, render, screen } from '@testing-library/react-native';
import App from '../App';
import NoteForm from '../src/components/NoteForm';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(() => Promise.resolve()),
  ImpactFeedbackStyle: { Medium: 'medium' },
}));

const game = { id: 7, title: 'Alpha Strike', genre: 'Shooter', thumbnail: 'x', short_description: 'Demo', game_url: 'https://example.com' };
const reply = (body) => Promise.resolve({ ok: true, json: () => Promise.resolve(body) });

test('catalog -> details -> add to favorites', async () => {
  global.fetch = jest.fn((url) => reply(url.includes('/game?') ? game : [game]));
  await render(<App />);
  await fireEvent.press(await screen.findByText('Alpha Strike'));
  await fireEvent.press(await screen.findByText('☆ Add to favorites'));
  expect(await screen.findByText('★ In favorites')).toBeTruthy();
});

test('shows error and retries', async () => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 }));
  await render(<App />);
  expect(await screen.findByText('Server error (500)')).toBeTruthy();
  global.fetch = jest.fn(() => reply([game]));
  await fireEvent.press(screen.getByText('Try again'));
  expect(await screen.findByText('Alpha Strike')).toBeTruthy();
});

test('validates a short note', async () => {
  const onSave = jest.fn();
  await render(<NoteForm onSave={onSave} />);
  await fireEvent.changeText(screen.getByPlaceholderText('Your note about this game'), 'ok');
  await fireEvent.press(screen.getByText('Save note'));
  expect(screen.getByText('Note must be at least 3 characters')).toBeTruthy();
  expect(onSave).not.toHaveBeenCalled();
});
