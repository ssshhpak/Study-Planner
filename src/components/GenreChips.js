import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

export default function GenreChips({ genres, selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.row}>
      {genres.map((genre) => {
        const active = genre === selected;
        return (
          <Pressable
            key={genre}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(genre)}
            style={[styles.chip, active && styles.active]}
          >
            <Text style={styles.text}>{genre}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  row: { paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: colors.card },
  active: { backgroundColor: colors.accent },
  text: { color: colors.text, fontWeight: '600' },
});
