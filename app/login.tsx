import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { COUNTRY_DIAL_CODES } from '@/constants/countries';
import { PhoneInput } from '@/components/PhoneInput';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function LoginScreen() {
  const router = useRouter();
  const [selectedCountryCode, setSelectedCountryCode] = useState('CM');
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const [phone, setPhone] = useState('');

  const selectedCountry = useMemo(
    () => COUNTRY_DIAL_CODES.find((c) => c.code === selectedCountryCode) ?? COUNTRY_DIAL_CODES[0],
    [selectedCountryCode],
  );

  const phoneNumeric = phone.replace(/[^0-9]/g, '');
  const fullPhone = `${selectedCountry.dialCode}${phoneNumeric}`;
  const isPhoneValid = phoneNumeric.length >= 8;
  const showError = phoneNumeric.length > 0 && !isPhoneValid;

  const handleLogin = () => {
    if (!isPhoneValid) {
      return;
    }

    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* TITRE */}
        <Text style={styles.title}>Connexion</Text>
        <Text style={styles.subtitle}>Entrez votre numéro de téléphone pour accéder à la plateforme.</Text>

        {/* INPUT */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Numéro de téléphone</Text>
          <PhoneInput
            value={phone}
            onChangeValue={setPhone}
            selectedCountryCode={selectedCountryCode}
            onChangeCountryCode={(code) => {
              setSelectedCountryCode(code);
              setCountryMenuOpen(false);
            }}
            showDropdown={countryMenuOpen}
            onToggleDropdown={() => setCountryMenuOpen((prev) => !prev)}
          />
        </View>

        {showError && (
          <Text style={styles.errorText}>Numéro de téléphone invalide (minimum 8 chiffres).</Text>
        )}

        {/* BUTTON */}
        <PrimaryButton
          label="Connexion"
          onPress={handleLogin}
          disabled={!isPhoneValid}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#0D0D0D',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 32,
  },

  fieldGroup: {
    marginBottom: 16,
  },

  label: {
    color: '#D1D5DB',
    fontSize: 14,
    marginBottom: 8,
  },

  errorText: {
    color: '#F87171',
    fontSize: 13,
    marginBottom: 12,
  },
});
