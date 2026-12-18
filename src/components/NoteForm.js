import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme';

export const MAX_NOTE = 200;

export default function NoteForm({ initialValue = '', onSave }) {
  const [text, setText] = useState(initialValue);
  const [status, setStatus] = useState(null);

  const submit = () => {
    const value = text.trim();
    if (value.length > 0 && value.length < 3) {
      setStatus({ error: true, message: 'Note must be at least 3 characters' });
      return;
    }
    onSave(value);
    setStatus({ error: false, message: value ? 'Saved' : 'Note removed' });
  };

  return (
    <View style={styles.form}>
      <TextInput
        value={text}
        onChangeText={(value) => {
          setText(value);
          setStatus(null);
        }}
        placeholder="Your note about this game"
        placeholderTextColor={colors.muted}
        maxLength={MAX_NOTE}
        multiline
        style={styles.input}
      />
      <Text style={styles.counter}>{text.length}/{MAX_NOTE}</Text>
      {status && <Text style={{ color: status.error ? colors.danger : colors.accent }}>{status.message}</Text>}
      <Pressable accessibilityRole="button" onPress={submit} style={styles.button}>
        <Text style={styles.buttonText}>Save note</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 8 },
  input: { minHeight: 80, borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, color: colors.text, textAlignVertical: 'top' },
  counter: { color: colors.muted, alignSelf: 'flex-end', fontSize: 12 },
  button: { backgroundColor: colors.card, borderRadius: 10, padding: 12, alignItems: 'center' },
  buttonText: { color: colors.text, fontWeight: '700' },
});
