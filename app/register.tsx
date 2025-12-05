import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';

import { JobKey, useEmployees } from '@/context/employees';
import { JOB_OPTIONS } from '@/constants/jobs';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function RegisterScreen() {
  const router = useRouter();
  const { addEmployee, isLoading } = useEmployees();
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [nationality, setNationality] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [job, setJob] = useState<JobKey>(JOB_OPTIONS[0]?.key ?? '');
  const [jobMenuOpen, setJobMenuOpen] = useState(false);

  const jobOptionsLimited = useMemo(() => JOB_OPTIONS.slice(0, 50), []);

  const phoneNumeric = phone.replace(/[^0-9]/g, '');
  const isPhoneValid = phoneNumeric.length >= 8;
  const isFormValid =
    lastName.trim().length > 0 &&
    firstName.trim().length > 0 &&
    phoneNumeric.length > 0 &&
    isPhoneValid &&
    job.trim().length > 0;

  const showGlobalError =
    (lastName.trim().length > 0 ||
      firstName.trim().length > 0 ||
      phoneNumeric.length > 0 ||
      job.trim().length > 0) &&
    !isFormValid;

  const handleSubmit = async () => {
    if (!isFormValid || isLoading) {
      return;
    }

    await addEmployee({
      lastName,
      firstName,
      nationality: nationality || 'Non renseignée',
      phone,
      address,
      job,
    });

    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Créer un compte</Text>
        <Text style={styles.subtitle}>Enregistrez un employé avec ses informations complètes.</Text>
        <View style={styles.formGroup}>
          <Text style={styles.label}>NOM :</Text>
          <TextInput
            style={styles.input}
            placeholder="Entrez votre nom"
            placeholderTextColor="#6B7280"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Prénom :</Text>
          <TextInput
            style={styles.input}
            placeholder="Entrez votre prénom"
            placeholderTextColor="#6B7280"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nationalité :</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Camerounaise"
            placeholderTextColor="#6B7280"
            value={nationality}
            onChangeText={setNationality}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Tel :</Text>
          <TextInput
            style={styles.input}
            placeholder="Numéro WhatsApp"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Emploi / Fonction :</Text>
          <TouchableOpacity
            style={styles.jobSelect}
            activeOpacity={0.8}
            onPress={() => setJobMenuOpen((prev) => !prev)}
          >
            <Text style={styles.jobSelectText}>
              {jobOptionsLimited.find((opt) => opt.key === job)?.label ?? 'Sélectionner un emploi'}
            </Text>
            <Text style={styles.jobSelectArrow}>{jobMenuOpen ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {jobMenuOpen && (
            <View style={styles.jobDropdown}>
              <ScrollView style={{ maxHeight: 220 }}>
                {jobOptionsLimited.map((opt) => (
                  <TouchableOpacity
                    key={opt.key}
                    style={styles.jobDropdownItem}
                    onPress={() => {
                      setJob(opt.key);
                      setJobMenuOpen(false);
                    }}
                  >
                    <Text style={styles.jobDropdownItemText}>{opt.label}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
        {showGlobalError && (
          <Text style={styles.errorText}>
            Veuillez renseigner le nom, le prénom, l’emploi et un numéro de téléphone valide (au moins 8 chiffres).
          </Text>
        )}
        <PrimaryButton
          label={isLoading ? 'Enregistrement...' : 'Valider'}
          onPress={handleSubmit}
          disabled={!isFormValid}
          loading={isLoading}
          style={{ marginTop: 32 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#050608',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
    backgroundColor: '#050608',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 28,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#D1D5DB',
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    borderRadius: 8,
    backgroundColor: '#111827',
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
  },
  errorText: {
    marginTop: 12,
    color: '#F87171',
    fontSize: 13,
  },
  jobSelect: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    backgroundColor: '#111827',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 4,
  },
  jobSelectText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  jobSelectArrow: {
    color: '#9CA3AF',
    fontSize: 12,
    marginLeft: 8,
  },
  jobDropdown: {
    marginTop: 6,
    borderRadius: 8,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#374151',
    overflow: 'hidden',
  },
  jobDropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  jobDropdownItemText: {
    color: '#E5E7EB',
    fontSize: 13,
  },
});
