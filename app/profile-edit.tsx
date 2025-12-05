import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';

import { useUserProfile } from '@/context/user-profile';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function ProfileEditScreen() {
  const router = useRouter();
  const { user, update } = useUserProfile();
  const [fullName, setFullName] = useState('');
  const [nationality, setNationality] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setNationality(user.nationality);
      setAddress(user.address);
      setPhone(user.phone);
    }
  }, [user]);

  const handleSave = async () => {
    if (!fullName) return;

    await update({ fullName, nationality, address, phone });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Modifier le profil</Text>
        <Text style={styles.subtitle}>Mettez à jour vos informations personnelles pour garder votre profil à jour.</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Nom complet :</Text>
          <TextInput
            style={styles.input}
            placeholder="Nom et prénom"
            placeholderTextColor="#6B7280"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Nationalité :</Text>
          <TextInput
            style={styles.input}
            placeholder="Nationalité"
            placeholderTextColor="#6B7280"
            value={nationality}
            onChangeText={setNationality}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Domicile :</Text>
          <TextInput
            style={styles.input}
            placeholder="Ville / Quartier"
            placeholderTextColor="#6B7280"
            value={address}
            onChangeText={setAddress}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Téléphone :</Text>
          <TextInput
            style={styles.input}
            placeholder="Numéro WhatsApp"
            placeholderTextColor="#6B7280"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <PrimaryButton
          label="Enregistrer"
          onPress={handleSave}
          disabled={!fullName}
          style={{ marginTop: 32 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#1C1C1E',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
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
    marginBottom: 18,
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
});
