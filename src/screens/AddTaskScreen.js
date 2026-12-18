import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLibrary } from '../context/LibraryContext';
import { subjectColors } from '../theme';
import { localDateKey } from '../utils/dates';
import { useLanguage } from '../context/LanguageContext';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const subjects = Object.keys(subjectColors);
const dateIsValid = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === day;
};

export default function AddTaskScreen({ navigation }) {
  const { dispatch } = useLibrary();
  const { user } = useAuth();
  const { t } = useLanguage();
  const { colors, shadow, dark } = useAppTheme();
  const styles = makeStyles(colors);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(subjects[0]);
  const [date, setDate] = useState(localDateKey());
  const [time, setTime] = useState('09:00');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    if (!user) return navigation.navigate('Account', { authMode: 'register', returnTo: 'AddTask' });
    if (title.trim().length < 2) return setError(t('add.badTitle'));
    if (!dateIsValid(date)) return setError(t('add.badDate'));
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return setError(t('add.badTime'));
    dispatch({ type: 'addTask', task: { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title: title.trim(), subject, date, time, details: details.trim(), completed: false, createdAt: new Date().toISOString() } });
    setTitle(''); setDetails(''); setDate(localDateKey()); setTime('09:00'); setError('');
    navigation.navigate('Today');
  };

  return (
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>{t('add.kicker')}</Text><Text style={styles.title}>{t('add.title')}</Text>
        <View style={[styles.form, shadow]}>
          <Text style={styles.label}>{t('add.prompt')}</Text>
          <TextInput value={title} onChangeText={(value) => { setTitle(value); setError(''); }} placeholder={t('add.titlePlaceholder')} placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardAppearance={dark ? 'dark' : 'light'} maxLength={80} style={styles.input} returnKeyType="next" />
          <Text style={styles.label}>{t('add.subject')}</Text>
          <View style={styles.subjects}>{subjects.map((item) => { const active = subject === item; const tint = subjectColors[item]; return <Pressable key={item} onPress={() => setSubject(item)} style={[styles.subjectOption, active && { backgroundColor: `${tint}18`, borderColor: tint }]}><Text style={[styles.subjectText, active && { color: tint }]}>{t(`subject.${item}`)}</Text></Pressable>; })}</View>
          <View style={styles.row}>
            <View style={styles.field}><Text style={styles.label}>{t('add.date')}</Text><TextInput value={date} onChangeText={(value) => { setDate(value); setError(''); }} placeholder="YYYY-MM-DD" placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardAppearance={dark ? 'dark' : 'light'} style={styles.input} keyboardType="numbers-and-punctuation" maxLength={10} /></View>
            <View style={styles.field}><Text style={styles.label}>{t('add.time')}</Text><TextInput value={time} onChangeText={(value) => { setTime(value); setError(''); }} placeholder="HH:MM" placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardAppearance={dark ? 'dark' : 'light'} style={styles.input} keyboardType="numbers-and-punctuation" maxLength={5} /></View>
          </View>
          <Text style={styles.label}>{t('add.note')} <Text style={styles.optional}>{t('add.optional')}</Text></Text>
          <TextInput value={details} onChangeText={setDetails} placeholder={t('add.notePlaceholder')} placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardAppearance={dark ? 'dark' : 'light'} multiline maxLength={180} style={[styles.input, styles.multiline]} />
          {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
          <Pressable accessibilityRole="button" onPress={save} style={({ pressed }) => [styles.submit, pressed && styles.pressed]}><Text style={styles.submitText}>{t('add.save')}</Text></Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 20, paddingTop: 17, paddingBottom: 30 },
  kicker: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: colors.text, fontSize: 28, fontWeight: '800', marginTop: 5, marginBottom: 17 },
  form: { backgroundColor: colors.card, borderRadius: 22, padding: 20, gap: 11, borderWidth: 1, borderColor: colors.cardBorder }, label: { color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 7 }, optional: { color: colors.muted, fontWeight: '400' },
  input: { minHeight: 50, backgroundColor: colors.input, borderColor: colors.border, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, color: colors.text, fontSize: 14 }, multiline: { minHeight: 82, textAlignVertical: 'top' },
  subjects: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, subjectOption: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9, backgroundColor: colors.card }, subjectText: { color: colors.muted, fontSize: 11, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 10 }, field: { flex: 1, gap: 10 }, error: { color: colors.danger, fontSize: 12, lineHeight: 17 },
  submit: { alignItems: 'center', justifyContent: 'center', minHeight: 52, borderRadius: 15, backgroundColor: colors.accent, marginTop: 9 }, pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] }, submitText: { color: colors.accentText, fontSize: 14, fontWeight: '800', letterSpacing: 0.15 },
});
