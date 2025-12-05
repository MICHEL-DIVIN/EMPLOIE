import React, { useMemo, useState } from 'react';
import { FlatList, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { JobKey, useEmployees } from '@/context/employees';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const { employees, jobStats, lastCreatedJob } = useEmployees();
  const [selectedJob, setSelectedJob] = useState<JobKey>(() => {
    if (lastCreatedJob) {
      return lastCreatedJob;
    }
    if (jobStats.length > 0) {
      return jobStats[0].key as JobKey;
    }
    return 'chauffeur';
  });

  const filteredEmployees = useMemo(
    () => employees.filter((emp) => emp.job === selectedJob),
    [employees, selectedJob],
  );

  const handleOpenWhatsApp = (phone: string) => {
    const cleaned = phone.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleaned}`;
    Linking.openURL(url).catch(() => {});
  };

  const bgColor = Colors[colorScheme].background;

  return (
    <View style={[styles.screen, { backgroundColor: bgColor }]}> 
      <Text style={styles.title}>Tableau de bord</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.jobsRow}
      >
        {jobStats.map((job) => {
          const isActive = job.key === selectedJob;
          return (
            <TouchableOpacity
              key={job.key}
              style={[styles.jobBubble, isActive && styles.jobBubbleActive]}
              onPress={() => setSelectedJob(job.key)}
            >
              <Text style={styles.jobCount}>{job.count}</Text>
              <Text style={styles.jobLabel}>{job.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {selectedJob === 'chauffeur' ? 'Chauffeur' : selectedJob === 'menagere' ? 'Ménagère' : 'Sentinelle'}
        </Text>
      </View>

      {filteredEmployees.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Aucun employé pour ce poste</Text>
          <Text style={styles.emptySubtitle}>Ajoutez un employé depuis l’écran d’inscription pour le voir apparaître ici.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredEmployees}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.avatarPlaceholder} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardName}>{item.firstName} {item.lastName}</Text>
                <Text style={styles.cardLine}>Nationalité : {item.nationality}</Text>
                <Text style={styles.cardLine}>Domicile : {item.address}</Text>
                <Text style={styles.cardLine}>Tel : {item.phone}</Text>
              </View>
              <TouchableOpacity
                style={styles.whatsAppButton}
                onPress={() => handleOpenWhatsApp(item.phone)}
              >
                <Ionicons name="logo-whatsapp" size={28} color="#25D366" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 32,
  },
  jobsRow: {
    columnGap: 20,
    paddingBottom: 12,
  },
  jobBubble: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1E3A5F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobBubbleActive: {
    backgroundColor: '#2B5A9E',
  },
  jobCount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  jobLabel: {
    marginTop: 6,
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '400',
  },
  sectionHeader: {
    marginTop: 32,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 40,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2C',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#D1D1D6',
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardName: {
    fontSize: 14,
    fontWeight: '400',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  cardLine: {
    fontSize: 14,
    fontWeight: '400',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  whatsAppButton: {
    marginLeft: 12,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});