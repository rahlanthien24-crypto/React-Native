
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Switch,
  StyleSheet,
  StatusBar,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@thien_settings_v1';

const DEFAULT_SETTINGS = {
  name: 'Rah Lan Thiên',
  email: '',
  language: 'vi',
  fontSize: 'medium',
  darkMode: true,
  notifications: true,
};

const COLORS = {
  dark: {
    bg: '#091526',
    card: '#14243B',
    input: '#20344E',
    text: '#FFFFFF',
    sub: '#A6B6CE',
    border: '#2E4766',
    accent: '#62B6FF',
  },
  light: {
    bg: '#F1F6FC',
    card: '#FFFFFF',
    input: '#EAF1FA',
    text: '#17283F',
    sub: '#63758C',
    border: '#D3E0EE',
    accent: '#1676D2',
  },
};

const WORDS = {
  vi: {
    profile: 'THÔNG TIN CÁ NHÂN',
    name: 'Họ và tên',
    email: 'Địa chỉ email',
    preferences: 'TÙY CHỈNH ỨNG DỤNG',
    language: 'Ngôn ngữ',
    font: 'Cỡ chữ',
    appearance: 'GIAO DIỆN & THÔNG BÁO',
    dark: 'Giao diện tối',
    notification: 'Nhận thông báo',
    save: 'Lưu cài đặt',
    reset: 'Khôi phục mặc định',
    saved: 'Đã lưu cài đặt thành công!',
    subtitle: 'Trung tâm cài đặt cá nhân',
    small: 'Nhỏ',
    medium: 'Vừa',
    large: 'Lớn',
    note: 'Dữ liệu được lưu trên thiết bị',
    confirm: 'Bạn có muốn khôi phục cài đặt mặc định?',
    cancel: 'Hủy',
    accept: 'Đặt lại',
    error: 'Không thể lưu hoặc đọc dữ liệu.',
    invalid: 'Vui lòng nhập họ tên và email hợp lệ.',
    success: 'Thành công',
  },
  en: {
    profile: 'PERSONAL INFORMATION',
    name: 'Full name',
    email: 'Email address',
    preferences: 'APP PREFERENCES',
    language: 'Language',
    font: 'Font size',
    appearance: 'APPEARANCE & NOTIFICATIONS',
    dark: 'Dark mode',
    notification: 'Notifications',
    save: 'Save settings',
    reset: 'Restore defaults',
    saved: 'Settings saved successfully!',
    subtitle: 'Personal settings center',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    note: 'Settings are stored on this device',
    confirm: 'Restore all settings to default?',
    cancel: 'Cancel',
    accept: 'Reset',
    error: 'Unable to save or read settings.',
    invalid: 'Please enter a valid name and email.',
    success: 'Success',
  },
};

function SettingCard({ title, children, theme }) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
      ]}
    >
      <Text style={[styles.sectionTitle, { color: theme.accent }]}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function SettingInput({ label, value, onChange, theme, fontSize, email }) {
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: theme.sub }]}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor={theme.sub}
        keyboardType={email ? 'email-address' : 'default'}
        autoCapitalize={email ? 'none' : 'words'}
        autoCorrect={!email}
        style={[
          styles.input,
          {
            backgroundColor: theme.input,
            borderColor: theme.border,
            color: theme.text,
            fontSize,
          },
        ]}
      />
    </View>
  );
}

function OptionSelector({ options, value, onChange, theme, fontSize }) {
  return (
    <View style={styles.optionRow}>
      {options.map((item) => {
        const active = value === item.value;
        return (
          <Pressable
            key={item.value}
            onPress={() => onChange(item.value)}
            style={[
              styles.option,
              {
                backgroundColor: active ? theme.accent : theme.input,
                borderColor: active ? theme.accent : theme.border,
              },
            ]}
          >
            <Text
              style={{
                color: active ? '#071526' : theme.text,
                fontSize: Math.max(12, fontSize - 2),
                fontWeight: active ? '800' : '500',
                textAlign: 'center',
              }}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function SwitchSetting({ label, value, onChange, theme, fontSize }) {
  return (
    <View style={styles.switchRow}>
      <Text style={{ color: theme.text, fontSize, flex: 1 }}>
        {label}
      </Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#708098', true: '#2EAB8B' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  const theme = settings.darkMode ? COLORS.dark : COLORS.light;
  const t = WORDS[settings.language] || WORDS.vi;

  const fontSize =
    settings.fontSize === 'small'
      ? 14
      : settings.fontSize === 'large'
      ? 19
      : 16;

  const update = (key, value) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
    setStatus('');
  };

  // Khôi phục cấu hình khi ứng dụng mở
  useEffect(() => {
    async function loadSettings() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setSettings({ ...DEFAULT_SETTINGS, ...data });
        }
      } catch (error) {
        setStatus(WORDS.vi.error);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  // Tự động lưu mỗi khi cấu hình thay đổi
  useEffect(() => {
    if (loading) return;

    async function autoSave() {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings)
        );
      } catch (error) {
        setStatus(t.error);
      }
    }

    autoSave();
  }, [settings, loading]);

  async function saveSettings() {
    const name = settings.name.trim();
    const email = settings.email.trim();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus(t.invalid);
      return;
    }

    try {
      const next = { ...settings, name, email };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSettings(next);
      setStatus(t.saved);
    } catch (error) {
      setStatus(t.error);
    }
  }

  async function resetSettings() {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
      );
      setSettings({ ...DEFAULT_SETTINGS });
      setStatus(WORDS.vi.saved);
    } catch (error) {
      setStatus(t.error);
    }
  }

  function confirmReset() {
    if (Platform.OS === 'web') {
      if (window.confirm(t.confirm)) {
        resetSettings();
      }
    } else {
      Alert.alert(t.reset, t.confirm, [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.accept,
          style: 'destructive',
          onPress: resetSettings,
        },
      ]);
    }
  }

  if (loading) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.accent} />
        <Text style={{ color: theme.text, marginTop: 12 }}>
          Loading settings...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={settings.darkMode ? 'light-content' : 'dark-content'}
      />
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>⚙</Text>
          </View>
          <Text style={[styles.kicker, { color: theme.accent }]}>
            SETTINGS APP
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            THIÊN SETTINGS
          </Text>
          <Text style={[styles.subtitle, { color: theme.sub }]}>
            {t.subtitle}
          </Text>
        </View>

        <SettingCard title={t.profile} theme={theme}>
          <SettingInput
            label={t.name}
            value={settings.name}
            onChange={(value) => update('name', value)}
            theme={theme}
            fontSize={fontSize}
          />
          <SettingInput
            label={t.email}
            value={settings.email}
            onChange={(value) => update('email', value)}
            theme={theme}
            fontSize={fontSize}
            email
          />
        </SettingCard>

        <SettingCard title={t.preferences} theme={theme}>
          <Text style={[styles.label, { color: theme.text, fontSize }]}>
            {t.language}
          </Text>
          <OptionSelector
            options={[
              { label: 'Tiếng Việt', value: 'vi' },
              { label: 'English', value: 'en' },
            ]}
            value={settings.language}
            onChange={(value) => update('language', value)}
            theme={theme}
            fontSize={fontSize}
          />

          <Text
            style={[
              styles.label,
              { color: theme.text, fontSize, marginTop: 18 },
            ]}
          >
            {t.font}
          </Text>
          <OptionSelector
            options={[
              { label: t.small, value: 'small' },
              { label: t.medium, value: 'medium' },
              { label: t.large, value: 'large' },
            ]}
            value={settings.fontSize}
            onChange={(value) => update('fontSize', value)}
            theme={theme}
            fontSize={fontSize}
          />
        </SettingCard>

        <SettingCard title={t.appearance} theme={theme}>
          <SwitchSetting
            label={t.dark}
            value={settings.darkMode}
            onChange={(value) => update('darkMode', value)}
            theme={theme}
            fontSize={fontSize}
          />
          <View
            style={{
              height: 1,
              backgroundColor: theme.border,
              marginVertical: 8,
            }}
          />
          <SwitchSetting
            label={t.notification}
            value={settings.notifications}
            onChange={(value) => update('notifications', value)}
            theme={theme}
            fontSize={fontSize}
          />
        </SettingCard>

        <Pressable
          style={[styles.saveButton, { backgroundColor: theme.accent }]}
          onPress={saveSettings}
        >
          <Text style={styles.saveText}>💾  {t.save}</Text>
        </Pressable>

        <Pressable
          style={[styles.resetButton, { borderColor: '#DE7083' }]}
          onPress={confirmReset}
        >
          <Text style={styles.resetText}>↺  {t.reset}</Text>
        </Pressable>

        {!!status && (
          <Text
            style={[
              styles.status,
              {
                color:
                  status === t.saved || status === WORDS.vi.saved
                    ? '#33B98E'
                    : '#E77783',
              },
            ]}
          >
            {status}
          </Text>
        )}

        <Text style={[styles.footer, { color: theme.sub }]}>
          Rah Lan Thiên | CD-CNTT18A
        </Text>
        <Text style={[styles.footer, { color: theme.sub }]}>
          {t.note}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    paddingHorizontal: 18,
    paddingTop: 30,
    paddingBottom: 45,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#24456B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logoText: {
    fontSize: 31,
    color: '#FFFFFF',
  },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 3,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    marginTop: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
  },
  card: {
    borderWidth: 1,
    borderRadius: 19,
    padding: 17,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 17,
  },
  field: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    marginBottom: 7,
  },
  input: {
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
  },
  label: {
    marginBottom: 12,
    fontWeight: '600',
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    flex: 1,
    minHeight: 43,
    paddingHorizontal: 6,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 46,
  },
  saveButton: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 13,
    marginTop: 5,
  },
  saveText: {
    color: '#071526',
    fontWeight: '800',
    fontSize: 16,
  },
  resetButton: {
    borderWidth: 1,
    borderRadius: 13,
    padding: 15,
    alignItems: 'center',
    marginTop: 12,
  },
  resetText: {
    color: '#DE7083',
    fontSize: 15,
    fontWeight: '700',
  },
  status: {
    textAlign: 'center',
    marginTop: 15,
    fontWeight: '600',
  },
  footer: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
  },
});
