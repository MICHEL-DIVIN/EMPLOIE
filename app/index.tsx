import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter();

  const handleCreateAccount = () => {
    router.push('/register');
  };

  const handleLogin = () => {
    router.push('/login');
  };

  const handleOpenPrivacy = () => {
    router.push('/privacy');
  };

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Text style={styles.title}>Bienvenue</Text>
        <Text style={styles.subtitle}>Plateforme de gestion et de suivi de vos employés à domicile.</Text>
        
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleCreateAccount}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>⊕</Text>
            <Text style={styles.primaryButtonText}>Créer un compte</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>🔓</Text>
            <Text style={styles.secondaryButtonText}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={handleOpenPrivacy} activeOpacity={0.7} style={styles.privacyContainer}>
        <Text style={styles.privacyText}>Politique & Confidentialité</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0B0D',
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: '400',
    color: '#FFFFFF',
    marginBottom: 12,
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 340,
    gap: 14,
  },
  primaryButton: {
    backgroundColor: '#2E3A4A',
    borderRadius: 28,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  secondaryButton: {
    backgroundColor: '#1E2530',
    borderRadius: 28,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  buttonIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  privacyContainer: {
    alignItems: 'center',
  },
  privacyText: {
    fontSize: 13,
    color: '#6B7280',
    letterSpacing: 0.2,
  },
});