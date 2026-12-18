import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';
import { Image, KeyboardAvoidingView, Linking, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { fetchGame } from '../api/gamesApi';
import NoteForm from '../components/NoteForm';
import StateView from '../components/StateView';
import { useLibrary } from '../context/LibraryContext';
import { useAsync } from '../hooks/useAsync';
import { colors } from '../theme';

export default function DetailsScreen({ route }) {
  const { id } = route.params;
  const task = useCallback(() => fetchGame(id), [id]);
  const { data: game, error, reload } = useAsync(task);
  const { favorites, notes, dispatch } = useLibrary();
  const isFavorite = favorites.some((item) => item.id === id);

  if (!game) {
    return error ? <StateView message={error} onRetry={reload} /> : <StateView loading />;
  }

  const toggleFavorite = () => {
    dispatch({ type: 'toggleFavorite', game });
    // Device capability: vibration feedback (no-op where unsupported).
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  };

  const share = () => Share.share({ message: `${game.title}: ${game.game_url}` }).catch(() => {});

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Image source={{ uri: game.thumbnail }} style={styles.image} />
        <Text style={styles.title}>{game.title}</Text>
        <Text style={styles.meta}>{[game.genre, game.platform, game.release_date].filter(Boolean).join(' · ')}</Text>
        <View style={styles.actions}>
          <Button label={isFavorite ? '★ In favorites' : '☆ Add to favorites'} onPress={toggleFavorite} primary />
          <Button label="Share" onPress={share} />
          <Button label="Open site" onPress={() => Linking.openURL(game.game_url)} />
        </View>
        <Text style={styles.text}>{game.description || game.short_description}</Text>
        <NoteForm initialValue={notes[id]} onSave={(text) => dispatch({ type: 'saveNote', id, text })} />
        <Text style={styles.credit} onPress={() => Linking.openURL('https://www.freetogame.com')}>
          Data provided by FreeToGame.com
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Button({ label, onPress, primary }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.button, primary && styles.primary]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16, gap: 12, width: '100%', maxWidth: 700, alignSelf: 'center' },
  image: { width: '100%', aspectRatio: 16 / 9, borderRadius: 14, backgroundColor: colors.card },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  meta: { color: colors.muted },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { backgroundColor: colors.card, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  primary: { backgroundColor: colors.accent },
  buttonText: { color: colors.text, fontWeight: '700' },
  text: { color: colors.text, lineHeight: 22 },
  credit: { color: colors.muted, textAlign: 'center', textDecorationLine: 'underline', padding: 8 },
});
