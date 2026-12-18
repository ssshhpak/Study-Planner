import { memo, useEffect, useRef } from 'react';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, shadow } from '../theme';

function GameCard({ game, onPress }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.wrapper, { opacity }]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => onPress(game)}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <Image source={{ uri: game.thumbnail }} style={styles.image} />
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={1}>{game.title}</Text>
          <Text style={styles.genre}>{game.genre}</Text>
          <Text style={styles.description} numberOfLines={2}>{game.short_description}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default memo(GameCard);

const styles = StyleSheet.create({
  wrapper: { flex: 1, padding: 6 },
  card: { backgroundColor: colors.card, borderRadius: 14, overflow: 'hidden', ...shadow },
  pressed: { opacity: 0.7 },
  image: { width: '100%', aspectRatio: 16 / 9, backgroundColor: colors.border },
  body: { padding: 12, gap: 4 },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  genre: { color: colors.accent, fontSize: 13, fontWeight: '600' },
  description: { color: colors.muted, fontSize: 13 },
});
