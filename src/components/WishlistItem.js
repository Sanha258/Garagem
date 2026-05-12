import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform
} from 'react-native';

const WishlistItem = ({ car, onRemove }) => {
  return (
    <View style={styles.item}>
      <View style={styles.info}>
        <Text style={styles.name}>{car.name}</Text>
        <Text style={styles.brand}>{car.brand} - {car.year}</Text>
        <Text style={styles.price}>{car.price}</Text>
      </View>
      
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => onRemove(car.id)}
      >
        <Text style={styles.removeText}>
          {Platform.OS === 'web' ? 'Remover' : '🗑️'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: Platform.OS === 'web' ? 20 : 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: Platform.OS === 'web' ? 18 : 16,
    fontWeight: 'bold',
    color: '#333',
  },
  brand: {
    fontSize: Platform.OS === 'web' ? 14 : 13,
    color: '#666',
    marginTop: 2,
  },
  price: {
    fontSize: Platform.OS === 'web' ? 15 : 14,
    fontWeight: '600',
    color: '#2ecc71',
    marginTop: 2,
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: Platform.OS === 'web' ? 16 : 12,
    paddingVertical: Platform.OS === 'web' ? 10 : 8,
    borderRadius: 6,
    minWidth: Platform.OS === 'web' ? 80 : 60,
    alignItems: 'center',
  },
  removeText: {
    color: '#fff',
    fontSize: Platform.OS === 'web' ? 14 : 12,
    fontWeight: '600',
  },
});

export default WishlistItem;