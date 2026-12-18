import { useMemo } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import TaskCard from '../components/TaskCard';
import { useLibrary } from '../context/LibraryContext';
import { useAppTheme } from '../context/ThemeContext';
import { formatToday, localDateKey, taskCountLabel } from '../utils/dates';
import { useLanguage } from '../context/LanguageContext';

export default function CatalogScreen() {
  const { t, language } = useLanguage();
  const { colors } = useAppTheme();
  const { tasks, dispatch } = useLibrary();
  const styles = makeStyles(colors);
  const todaysTasks = useMemo(() => tasks.filter((task) => task.date === localDateKey()).sort((a, b) => a.time.localeCompare(b.time)), [tasks]);
  const completed = todaysTasks.filter((task) => task.completed).length;
  const progress = todaysTasks.length ? Math.round((completed / todaysTasks.length) * 100) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={todaysTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<>
          <View style={styles.top}><View><Text style={styles.eyebrow}>{t('today.kicker')}</Text><Text style={styles.date}>{formatToday(new Date(), language)}</Text></View><View style={styles.avatar}><Text style={styles.avatarText}>✦</Text></View></View>
          <View style={styles.hero}><View style={styles.heroCopy}><Text style={styles.heroTitle}>{t('today.hero')}</Text><Text style={styles.heroSubtitle}>{t('today.encouragement')}</Text></View><Text style={styles.heroIcon}>✎</Text></View>
          <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{t('today.progress')}</Text><Text style={styles.progressLabel}>{completed}/{todaysTasks.length} {t('today.completed')}</Text></View>
          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${progress}%` }]} /></View>
          <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{t('today.schedule')}</Text><Text style={styles.count}>{todaysTasks.length} {taskCountLabel(todaysTasks.length, language)}</Text></View>
          {todaysTasks.length === 0 ? <View style={styles.empty}><Text style={styles.emptyIcon}>☀</Text><Text style={styles.emptyTitle}>{t('today.emptyTitle')}</Text><Text style={styles.emptyText}>{t('today.emptyText')}</Text></View> : null}
        </>}
        renderItem={({ item }) => <TaskCard task={item} onToggle={(id) => dispatch({ type: 'toggleTask', id })} onDelete={(id) => dispatch({ type: 'deleteTask', id })} />}
      />
    </SafeAreaView>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background }, content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }, eyebrow: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1.1 }, date: { color: colors.text, fontSize: 21, fontWeight: '800', textTransform: 'capitalize', marginTop: 4 },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.accent, fontSize: 22 },
  hero: { backgroundColor: colors.hero, borderRadius: 22, padding: 21, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 26, overflow: 'hidden' }, heroCopy: { flex: 1 }, heroTitle: { color: '#fff', fontSize: 20, fontWeight: '800', lineHeight: 27 }, heroSubtitle: { color: colors.heroMuted, fontSize: 12, marginTop: 10, lineHeight: 18 }, heroIcon: { color: '#FFFFFF38', fontSize: 52, marginRight: 3 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }, sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800' }, progressLabel: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  progressTrack: { height: 8, backgroundColor: colors.track, borderRadius: 8, marginBottom: 27, overflow: 'hidden' }, progressFill: { height: 8, backgroundColor: colors.accent, borderRadius: 8 }, count: { color: colors.muted, fontSize: 12 },
  empty: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 18, padding: 24, marginTop: 4 }, emptyIcon: { color: colors.orange, fontSize: 30 }, emptyTitle: { color: colors.text, fontWeight: '800', marginTop: 10 }, emptyText: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6 },
});
