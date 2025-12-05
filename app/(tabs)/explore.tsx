import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useUserProfile } from '@/context/user-profile';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, remove } = useUserProfile();

  const handleEdit = () => {
    router.push('/profile-edit');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Supprimer le compte',
      'Cette action est définitive. Confirmer la suppression ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            await remove();
            router.replace('/');
          },
        },
      ],
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <Text style={styles.editButtonText}>Modifier</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={60} color="#9CA3AF" />
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Nom : <Text style={styles.infoValue}>{user?.fullName ?? '—'}</Text></Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Nationalité : <Text style={styles.infoValue}>{user?.nationality ?? '—'}</Text></Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Domicile : <Text style={styles.infoValue}>{user?.address ?? '—'}</Text></Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
        <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
        <Text style={styles.deleteButtonText}>Supprimer ce compte</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#D1D1D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    backgroundColor: '#2A2A2C',
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 15,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30',
    borderRadius: 25,
    paddingVertical: 16,
    marginTop: 24,
    gap: 8,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});