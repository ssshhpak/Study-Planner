import { useMemo, useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import TaskCard from '../components/TaskCard';
import { useLibrary } from '../context/LibraryContext';
import { useAppTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { taskCountLabel } from '../utils/dates';

const filters = [{ id: 'all', key: 'tasks.all' }, { id: 'active', key: 'tasks.active' }, { id: 'done', key: 'tasks.done' }];

export default function FavoritesScreen() {
  const { t, language } = useLanguage();
  const { colors, dark } = useAppTheme();
  const { tasks, dispatch } = useLibrary();
  const styles = makeStyles(colors);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const visible = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === 'all' || (filter === 'done' ? task.completed : !task.completed);
    return matchesFilter && `${task.title} ${task.subject}`.toLowerCase().includes(query.trim().toLowerCase());
  }).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)), [tasks, filter, query]);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList data={visible} keyExtractor={(item) => item.id} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled"
        ListHeaderComponent={<>
          <Text style={styles.kicker}>{t('tasks.kicker')}</Text><Text style={styles.title}>{t('tasks.title')}</Text>
          <TextInput value={query} onChangeText={setQuery} placeholder={t('tasks.search')} placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardAppearance={dark ? 'dark' : 'light'} style={styles.search} clearButtonMode="while-editing" />
          <View style={styles.filters}>{filters.map((item) => <Pressable key={item.id} onPress={() => setFilter(item.id)} style={[styles.filter, filter === item.id && styles.selected]}><Text style={[styles.filterText, filter === item.id && styles.selectedText]}>{t(item.key)}</Text></Pressable>)}</View>
          <Text style={styles.result}>{visible.length} {taskCountLabel(visible.length, language)}</Text>
        </>}
        renderItem={({ item }) => <TaskCard task={item} onToggle={(id) => dispatch({ type: 'toggleTask', id })} onDelete={(id) => dispatch({ type: 'deleteTask', id })} />}
        ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyMark}>⌕</Text><Text style={styles.emptyTitle}>{tasks.length ? t('tasks.notFound') : t('tasks.empty')}</Text><Text style={styles.emptyText}>{tasks.length ? t('tasks.notFoundText') : t('tasks.emptyText')}</Text></View>}
      />
    </SafeAreaView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 20, paddingTop: 17, paddingBottom: 24 },
  kicker: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: colors.text, fontSize: 28, fontWeight: '800', marginTop: 5, marginBottom: 17 },
  search: { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 15, paddingHorizontal: 15, paddingVertical: 13, color: colors.text, marginBottom: 15 },
  filters: { flexDirection: 'row', gap: 8 }, filter: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: colors.surfaceAlt }, selected: { backgroundColor: colors.accent }, filterText: { color: colors.muted, fontWeight: '700', fontSize: 12 }, selectedText: { color: colors.accentText },
  result: { color: colors.muted, fontSize: 12, marginTop: 18, marginBottom: 10 },
  empty: { backgroundColor: colors.card, borderRadius: 18, padding: 24, alignItems: 'center', marginTop: 5 }, emptyMark: { color: colors.accent, fontSize: 30 }, emptyTitle: { color: colors.text, fontWeight: '800', marginTop: 9 }, emptyText: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 5, lineHeight: 18 },
});
