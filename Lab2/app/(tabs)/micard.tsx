import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

type FormState = {
  name: string;
  job: string;
  phone: string;
  email: string;
  avatar: string;
};

const palette = {
  primary: '#4F46E5',
  primaryDark: '#3730A3',
  accent: '#22C55E',
  background: '#f4f6ff',
  card: '#ffffff',
  border: '#E5E7EB',
  text: '#0F172A',
  muted: '#6B7280',
  error: '#DC2626',
};

const initialForm: FormState = {
  name: '',
  job: '',
  phone: '',
  email: '',
  avatar: '',
};

export default function MicardScreen() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const updateField = <K extends keyof FormState>(key: K, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Please allow photo access to choose an avatar.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets?.length) {
      updateField('avatar', result.assets[0].uri);
    }
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.job.trim()) nextErrors.job = 'Role or job title is required.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  const renderInput = (
    key: keyof FormState,
    label: string,
    placeholder: string,
    options?: {
      keyboardType?: 'default' | 'email-address' | 'phone-pad';
      autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
      autoComplete?: 'email' | 'name' | 'tel';
    },
  ) => (
    <View style={styles.inputGroup}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {errors[key] ? <Text style={styles.error}>{errors[key]}</Text> : null}
      </View>
      <TextInput
        value={form[key]}
        onChangeText={text => updateField(key, text)}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        style={[styles.input, errors[key] && styles.inputError]}
        keyboardType={options?.keyboardType}
        autoCapitalize={options?.autoCapitalize ?? 'none'}
        autoComplete={options?.autoComplete}
        accessibilityLabel={label}
        accessibilityHint={`Enter your ${label.toLowerCase()}`}
        returnKeyType="next"
      />
    </View>
  );

  return (
    <LinearGradient colors={['#f8fbff', '#e0e7ff']} style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.outer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Personal Card</Text>
          <Text style={styles.heroSubtitle}>
            Craft a clean, accessible contact card and preview it instantly.
          </Text>
        </View>

        {!submitted ? (
          <View style={styles.formBox}>
            <View style={styles.avatarSection}>
              <Image
                source={form.avatar ? { uri: form.avatar } : require('../../assets/images/react-logo.png')}
                style={styles.avatar}
                accessible
                accessibilityLabel="Avatar preview"
              />
              {Platform.OS === 'web' ? (
                <View style={styles.avatarWeb}>
                  <Text style={styles.label}>Avatar URL (optional)</Text>
                  <TextInput
                    value={form.avatar}
                    onChangeText={text => updateField('avatar', text)}
                    placeholder="Paste an image link"
                    placeholderTextColor={palette.muted}
                    style={styles.input}
                    autoCapitalize="none"
                    autoComplete="off"
                    accessibilityLabel="Avatar URL input"
                    accessibilityHint="Paste a direct link to your profile image"
                  />
                </View>
              ) : (
                <TouchableOpacity style={styles.avatarPicker} onPress={pickImage} activeOpacity={0.9}>
                  <Text style={styles.pickText}>Pick an avatar photo</Text>
                  <Text style={styles.pickHint}>Square images look best</Text>
                </TouchableOpacity>
              )}
            </View>

            {renderInput('name', 'Full name', 'Enter your full name', {
              autoCapitalize: 'words',
              autoComplete: 'name',
            })}
            {renderInput('job', 'Role / Job title', 'What do you do?', { autoCapitalize: 'words' })}
            {renderInput('phone', 'Phone number', 'e.g. +1 555 123 4567', {
              keyboardType: 'phone-pad',
              autoComplete: 'tel',
            })}
            {renderInput('email', 'Email', 'name@company.com', {
              keyboardType: 'email-address',
              autoCapitalize: 'none',
              autoComplete: 'email',
            })}

            <Pressable
              onPress={handleSubmit}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
              accessibilityLabel="Preview your contact card"
              accessibilityHint="Validates your details and opens the preview card"
            >
              <Text style={styles.primaryButtonText}>Preview card</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.cardWrapper}>
            <LinearGradient colors={['#1e1b4b', '#312e81']} style={styles.cardGradient}>
              <View style={styles.cardTopRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Verified contact</Text>
                </View>
              </View>
              <View style={styles.cardContent}>
                <Image
                  source={form.avatar ? { uri: form.avatar } : require('../../assets/images/react-logo.png')}
                  style={styles.cardAvatar}
                  accessible
                  accessibilityLabel="Avatar preview"
                />
                <Text style={styles.name}>{form.name}</Text>
                <Text style={styles.job}>{form.job}</Text>
                <View style={styles.divider} />
                <Text style={styles.info} accessibilityLabel={`Phone ${form.phone}`}>
                  📞 {form.phone}
                </Text>
                <Text style={styles.info} accessibilityLabel={`Email ${form.email}`}>
                  ✉️ {form.email}
                </Text>
              </View>
            </LinearGradient>
            <Pressable
              onPress={handleEdit}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
              accessibilityLabel="Edit details"
              accessibilityHint="Return to the form to update your information"
            >
              <Text style={styles.secondaryButtonText}>Edit details</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.helperText}>
          Tips: keep contrast high, add a square avatar, and double-check contact details for accuracy.
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  outer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 32,
  },
  hero: {
    alignItems: 'center',
    marginBottom: 18,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
    textAlign: 'center',
  },
  heroSubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: palette.muted,
    textAlign: 'center',
  },
  formBox: {
    width: '100%',
    backgroundColor: palette.card,
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5,
    gap: 12,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: palette.border,
    backgroundColor: '#f8fafc',
  },
  avatarWeb: {
    width: '100%',
    alignItems: 'center',
  },
  avatarPicker: {
    backgroundColor: '#EEF2FF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  pickText: {
    color: palette.primary,
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
  pickHint: {
    color: palette.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  inputGroup: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.text,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: palette.border,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#f9fafb',
    color: palette.text,
  },
  inputError: {
    borderColor: palette.error,
  },
  error: {
    fontSize: 12,
    color: palette.error,
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: palette.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  primaryButtonPressed: {
    backgroundColor: palette.primaryDark,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  cardWrapper: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  cardGradient: {
    width: '100%',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  badge: {
    backgroundColor: 'rgba(34,197,94,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.45)',
  },
  badgeText: {
    color: '#A7F3D0',
    fontWeight: '700',
    fontSize: 12,
  },
  cardContent: {
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  cardAvatar: {
    width: 110,
    height: 110,
    borderRadius: 16,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: '#111827',
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F9FAFB',
    textAlign: 'center',
  },
  job: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    width: '80%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 12,
  },
  info: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: palette.card,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: palette.border,
    width: '100%',
    alignItems: 'center',
  },
  secondaryButtonPressed: {
    backgroundColor: '#f3f4f6',
  },
  secondaryButtonText: {
    color: palette.text,
    fontWeight: '700',
    fontSize: 15,
  },
  helperText: {
    marginTop: 12,
    textAlign: 'center',
    color: palette.muted,
    fontSize: 13,
  },
});