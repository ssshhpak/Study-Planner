import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { useAppTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { language, setLanguage, t } = useLanguage();
  const { mode, setMode, colors, shadow } = useAppTheme();
  const styles = makeStyles(colors);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.kicker}>{t('settings.kicker')}</Text>
        <Text style={styles.title}>{t('settings.title')}</Text>
        <View style={[styles.card, shadow]}>
          <View style={styles.heading}>
            <View style={styles.icon}><Text style={styles.iconText}>文</Text></View>
            <View style={styles.headingCopy}><Text style={styles.label}>{t('settings.language')}</Text><Text style={styles.hint}>{t('settings.languageHint')}</Text></View>
          </View>
          <Option label={t('settings.russian')} selected={language === 'ru'} onPress={() => setLanguage('ru')} styles={styles} />
          <Option label={t('settings.english')} selected={language === 'en'} onPress={() => setLanguage('en')} styles={styles} />
          <View style={styles.divider} />
          <View style={styles.heading}>
            <View style={styles.icon}><Text style={styles.iconText}>{mode === 'dark' ? '☾' : '☼'}</Text></View>
            <View style={styles.headingCopy}><Text style={styles.label}>{t('settings.appearance')}</Text><Text style={styles.hint}>{t('settings.appearanceHint')}</Text></View>
          </View>
          <Option label={t('settings.white')} selected={mode === 'light'} onPress={() => setMode('light')} styles={styles} />
          <Option label={t('settings.black')} selected={mode === 'dark'} onPress={() => setMode('dark')} styles={styles} />
          <Text style={styles.saved}>{t('settings.saved')}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function Option({ label, selected, onPress, styles }) {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={onPress} style={[styles.option, selected && styles.optionSelected]}>
      <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>{label}</Text>
      <View style={[styles.radio, selected && styles.radioSelected]}>{selected ? <View style={styles.radioDot} /> : null}</View>
    </Pressable>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background }, content: { flex: 1, paddingHorizontal: 20, paddingTop: 17 },
  kicker: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: colors.text, fontSize: 28, fontWeight: '800', marginTop: 5, marginBottom: 17 },
  card: { backgroundColor: colors.card, borderRadius: 22, padding: 20, borderWidth: 1, borderColor: colors.cardBorder }, heading: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 }, icon: { width: 44, height: 44, borderRadius: 15, backgroundColor: colors.accentSoft, alignItems: 'center', justifyContent: 'center' }, iconText: { color: colors.accent, fontWeight: '800', fontSize: 19 }, headingCopy: { flex: 1, gap: 4 }, label: { color: colors.text, fontWeight: '800', fontSize: 15 }, hint: { color: colors.muted, fontSize: 12 },
  option: { minHeight: 52, borderWidth: 1, borderColor: colors.border, borderRadius: 13, paddingHorizontal: 14, marginBottom: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, optionSelected: { backgroundColor: colors.accentSoft, borderColor: colors.accent }, optionLabel: { color: colors.text, fontWeight: '600', fontSize: 14 }, optionLabelSelected: { color: colors.accent, fontWeight: '800' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: colors.radioBorder, alignItems: 'center', justifyContent: 'center' }, radioSelected: { borderColor: colors.accent }, radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent }, saved: { color: colors.muted, fontSize: 11, marginTop: 7 }, divider: { height: 1, backgroundColor: colors.border, marginVertical: 17 },
});
