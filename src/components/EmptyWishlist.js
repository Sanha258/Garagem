import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

const EmptyWishlist = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}></Text>
      <Text style={styles.title}>Nenhum item selecionado ainda</Text>
      <Text style={styles.subtitle}>
        Explore os carros acima e adicione seus favoritos à lista de desejos!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Platform.OS === 'web' ? 80 : 60,
    paddingHorizontal: 20,
  },
  emoji: {
    fontSize: Platform.OS === 'web' ? 80 : 64,
    marginBottom: 16,
  },
  title: {
    fontSize: Platform.OS === 'web' ? 20 : 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: Platform.OS === 'web' ? 16 : 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: Platform.OS === 'web' ? 24 : 20,
    maxWidth: Platform.OS === 'web' ? 500 : '100%',
  },
});

export default EmptyWishlist;