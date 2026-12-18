import { Pressable, StyleSheet, Text, View } from 'react-native';
import { subjectColors } from '../theme';
import { localDateKey } from '../utils/dates';
import { useLanguage } from '../context/LanguageContext';
import { useAppTheme } from '../context/ThemeContext';

export default function TaskCard({ task, onToggle, onDelete }) {
  const { t } = useLanguage();
  const { colors, shadow } = useAppTheme();
  const styles = makeStyles(colors, shadow);
  const tint = subjectColors[task.subject] || subjectColors.other;
  return (
    <View style={[styles.card, shadow]}>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: task.completed }} onPress={() => onToggle(task.id)} style={[styles.check, task.completed && styles.checked]}>
        {task.completed ? <Text style={styles.checkMark}>✓</Text> : null}
      </Pressable>
      <View style={styles.body}>
        <Text style={[styles.title, task.completed && styles.done]}>{task.title}</Text>
        <View style={styles.metaRow}>
          <View style={[styles.subject, { backgroundColor: `${tint}18` }]}><Text style={[styles.subjectText, { color: tint }]}>{t(`subject.${task.subject}`)}</Text></View>
          <Text style={styles.meta}>{task.date === localDateKey() ? t('common.today') : task.date} · {task.time}</Text>
        </View>
        {task.details ? <Text style={styles.details} numberOfLines={2}>{task.details}</Text> : null}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={t('task.delete')} hitSlop={10} onPress={() => onDelete(task.id)} style={styles.delete}><Text style={styles.deleteText}>×</Text></Pressable>
    </View>
  );
}

const makeStyles = (colors, shadow) => StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 11, borderWidth: 1, borderColor: colors.cardBorder, ...shadow },
  check: { width: 25, height: 25, borderRadius: 9, borderWidth: 1.5, borderColor: colors.radioBorder, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: colors.accent, borderColor: colors.accent }, checkMark: { color: colors.accentText, fontWeight: '800', fontSize: 15 },
  body: { flex: 1, gap: 8 }, title: { color: colors.text, fontWeight: '700', fontSize: 15 }, done: { color: colors.muted, textDecorationLine: 'line-through' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }, subject: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 7 }, subjectText: { fontSize: 10, fontWeight: '700' }, meta: { color: colors.muted, fontSize: 11 }, details: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  delete: { paddingHorizontal: 2, paddingVertical: 4 }, deleteText: { color: colors.delete, fontSize: 22, lineHeight: 22 },
});
