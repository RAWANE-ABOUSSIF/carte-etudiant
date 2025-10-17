import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Bloc supérieur : logo + texte */}
      <View style={styles.header}>
        <Image
           source={require('./assets/emsi.png')}
           style={styles.logo}
           resizeMode="contain"
        />  
        <View>
          <Text style={styles.title}>Student Card App</Text>
          <Text style={styles.schoolName}>EMSI CENTRE</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>ABOUSSIF</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>RAWANE</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  schoolName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#065f46',
  },
  info: {
    alignItems: 'flex-start',
    marginTop: 30,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 6,
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
