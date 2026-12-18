import { useCallback } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import GameCard from './GameCard';

// Responsive: 1 column on phones, more on tablets and in landscape.
export default function GameList({ games, onSelect, ...props }) {
  const { width } = useWindowDimensions();
  const columns = Math.max(1, Math.floor(width / 340));

  const renderItem = useCallback(
    ({ item }) => (
      <View style={{ width: `${100 / columns}%` }}>
        <GameCard game={item} onPress={onSelect} />
      </View>
    ),
    [columns, onSelect],
  );

  return (
    <FlatList
      key={columns}
      data={games}
      numColumns={columns}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      contentContainerStyle={styles.content}
      initialNumToRender={6}
      windowSize={7}
      keyboardShouldPersistTaps="handled"
      {...props}
    />
  );
}

const styles = StyleSheet.create({ content: { padding: 6, flexGrow: 1 } });
