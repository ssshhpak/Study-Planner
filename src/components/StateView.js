import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

// One component for loading, error and empty states.
export default function StateView({ loading, message, onRetry }) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color={colors.accent} />}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  message: { color: colors.muted, textAlign: 'center', fontSize: 15 },
  button: { backgroundColor: colors.accent, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
