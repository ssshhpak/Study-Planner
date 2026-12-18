import { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useAppTheme } from '../context/ThemeContext';

export default function AccountScreen({ navigation, route }) {
  const { user, register, login, logout, updateEmail, updatePhone, changePassword } = useAuth();
  const { t } = useLanguage();
  const { colors, dark } = useAppTheme();
  const styles = makeStyles(colors);
  const [mode, setMode] = useState(route.params?.authMode || 'login');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [currentEmailPassword, setCurrentEmailPassword] = useState('');
  const [nextEmail, setNextEmail] = useState('');
  const [currentPhonePassword, setCurrentPhonePassword] = useState('');
  const [nextPhone, setNextPhone] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [nextPassword, setNextPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (route.params?.authMode && !user) {
      setMode(route.params.authMode);
      setStatus(null);
    }
  }, [route.params?.authMode, user]);

  const run = async (operation, success = 'account.saved') => {
    setBusy(true); setStatus(null);
    try { await operation(); setStatus({ ok: true, key: success }); }
    catch (error) { setStatus({ ok: false, key: `auth.error.${error.code || 'server_error'}` }); }
    finally { setBusy(false); }
  };

  const submitAuth = () => run(async () => {
    if (mode === 'register') await register({ email, phone, password });
    else await login({ email, password });
    setPassword('');
    if (route.params?.returnTo === 'AddTask') navigation.navigate('AddTask');
  });

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.kicker}>{t('account.kicker')}</Text>
          <Text style={styles.title}>{t('account.title')}</Text>

          {!user ? <>
            <View style={styles.segment}>
              <ModeButton label={t('account.signIn')} selected={mode === 'login'} onPress={() => { setMode('login'); setStatus(null); }} styles={styles} />
              <ModeButton label={t('account.register')} selected={mode === 'register'} onPress={() => { setMode('register'); setStatus(null); }} styles={styles} />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{mode === 'register' ? t('account.register') : t('account.signIn')}</Text>
              {route.params?.returnTo === 'AddTask' ? <Text style={styles.helper}>{t('account.gatePrompt')}</Text> : null}
              <Field label={t('account.email')} value={email} onChangeText={setEmail} placeholder={t('account.emailPlaceholder')} keyboardType="email-address" keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              {mode === 'register' ? <Field label={t('account.phoneOptional')} value={phone} onChangeText={setPhone} placeholder={t('account.phonePlaceholder')} keyboardType="phone-pad" keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} /> : null}
              <Field label={t('account.password')} value={password} onChangeText={setPassword} placeholder={t('account.passwordPlaceholder')} secureTextEntry keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <ActionButton label={mode === 'register' ? t('account.create') : t('account.login')} onPress={submitAuth} busy={busy} colors={colors} styles={styles} />
              <Text style={styles.helper}>{t('account.testInfo')}</Text>
            </View>
          </> : <>
            <View style={styles.profile}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{user.email.slice(0, 1).toUpperCase()}</Text></View>
              <View style={styles.profileCopy}><Text style={styles.profileEmail}>{user.email}</Text><Text style={styles.profilePhone}>{user.phone || t('account.phoneOptional')}</Text></View>
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{t('account.emailSection')}</Text>
              <Field label={t('account.email')} value={nextEmail} onChangeText={setNextEmail} placeholder={t('account.emailPlaceholder')} keyboardType="email-address" keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <Field label={t('account.currentPassword')} value={currentEmailPassword} onChangeText={setCurrentEmailPassword} secureTextEntry keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <ActionButton label={t('account.saveEmail')} onPress={() => run(() => updateEmail({ email: nextEmail, currentPassword: currentEmailPassword }))} busy={busy} colors={colors} styles={styles} />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{t('account.phoneSection')}</Text>
              <Field label={t('account.phone')} value={nextPhone} onChangeText={setNextPhone} placeholder={t('account.phonePlaceholder')} keyboardType="phone-pad" keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <Field label={t('account.currentPassword')} value={currentPhonePassword} onChangeText={setCurrentPhonePassword} secureTextEntry keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <ActionButton label={t('account.savePhone')} onPress={() => run(() => updatePhone({ phone: nextPhone, currentPassword: currentPhonePassword }))} busy={busy} colors={colors} styles={styles} />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{t('account.passwordSection')}</Text>
              <Field label={t('account.currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <Field label={t('account.newPassword')} value={nextPassword} onChangeText={setNextPassword} placeholder={t('account.passwordPlaceholder')} secureTextEntry keyboardAppearance={dark ? 'dark' : 'light'} colors={colors} styles={styles} />
              <ActionButton label={t('account.savePassword')} onPress={() => run(async () => { await changePassword({ currentPassword, newPassword: nextPassword }); setCurrentPassword(''); setNextPassword(''); })} busy={busy} colors={colors} styles={styles} />
            </View>
            <Pressable accessibilityRole="button" disabled={busy} onPress={() => run(logout)} style={styles.logout}><Text style={styles.logoutText}>{t('account.logout')}</Text></Pressable>
          </>}

          {status ? <Text accessibilityRole="alert" style={[styles.status, status.ok ? styles.success : styles.error]}>{t(status.key)}</Text> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ModeButton({ label, selected, onPress, styles }) {
  return <Pressable onPress={onPress} style={[styles.modeButton, selected && styles.modeButtonSelected]}><Text style={[styles.modeText, selected && styles.modeTextSelected]}>{label}</Text></Pressable>;
}

function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType = 'default', keyboardAppearance, colors, styles }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder || ''} placeholderTextColor={colors.muted} selectionColor={colors.accent} keyboardType={keyboardType} keyboardAppearance={keyboardAppearance} autoCapitalize="none" autoCorrect={false} secureTextEntry={secureTextEntry} style={styles.input} />
    </View>
  );
}

function ActionButton({ label, onPress, busy, colors, styles }) {
  return (
    <Pressable accessibilityRole="button" disabled={busy} onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.pressed, busy && styles.disabled]}>
      {busy ? <ActivityIndicator color={colors.accentText} /> : <Text style={styles.buttonText}>{label}</Text>}
    </Pressable>
  );
}

const makeStyles = (colors) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background }, flex: { flex: 1 }, content: { paddingHorizontal: 20, paddingTop: 17, paddingBottom: 30, gap: 14 },
  kicker: { color: colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: colors.text, fontSize: 28, fontWeight: '800', marginTop: -9, marginBottom: 3 },
  segment: { flexDirection: 'row', backgroundColor: colors.surfaceAlt, padding: 4, borderRadius: 14 }, modeButton: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 42, borderRadius: 11, paddingHorizontal: 6 }, modeButtonSelected: { backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 1 }, elevation: 1 }, modeText: { color: colors.muted, fontSize: 12, fontWeight: '700', textAlign: 'center' }, modeTextSelected: { color: colors.accent, fontWeight: '800' },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, borderRadius: 20, padding: 17, gap: 12 }, sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '800', marginBottom: 2 }, field: { gap: 7 }, label: { color: colors.text, fontSize: 12, fontWeight: '700' }, input: { minHeight: 48, backgroundColor: colors.input, borderColor: colors.border, borderWidth: 1, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 10, color: colors.text, fontSize: 14 },
  button: { minHeight: 48, borderRadius: 13, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', marginTop: 2 }, buttonText: { color: colors.accentText, fontSize: 13, fontWeight: '800' }, pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] }, disabled: { opacity: 0.65 }, helper: { color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 1 },
  profile: { backgroundColor: colors.accentSoft, borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 12 }, avatar: { width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accent }, avatarText: { color: colors.accentText, fontSize: 18, fontWeight: '800' }, profileCopy: { flex: 1, gap: 4 }, profileEmail: { color: colors.text, fontSize: 14, fontWeight: '800' }, profilePhone: { color: colors.muted, fontSize: 12 },
  logout: { minHeight: 48, borderRadius: 13, alignItems: 'center', justifyContent: 'center', borderColor: colors.border, borderWidth: 1, backgroundColor: colors.card }, logoutText: { color: colors.danger, fontSize: 13, fontWeight: '800' }, status: { fontSize: 12, lineHeight: 17, marginBottom: 4 }, success: { color: colors.green }, error: { color: colors.danger },
});
