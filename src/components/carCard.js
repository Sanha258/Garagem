import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const CarCard = ({ car, onAddToWishlist, onCopyName, onViewDetails }) => {
  // Card responsivo
  const cardWidth = Platform.OS === 'web' ? 280 : screenWidth * 0.65;
  
  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Image source={{ uri: car.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{car.name}</Text>
        <Text style={styles.brand}>{car.brand}</Text>
        <Text style={styles.year}>{car.year}</Text>
        <Text style={styles.price}>{car.price}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {car.description}
        </Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.addButton]}
            onPress={() => onAddToWishlist(car)}
          >
            <Text style={styles.buttonText}> Adicionar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.copyButton]}
            onPress={() => onCopyName(car.name)}
          >
            <Text style={styles.whiteButtonText}> Copiar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.viewButton]}
            onPress={() => onViewDetails(car)}
          >
            <Text style={styles.whiteButtonText}> Ver</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 8,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  brand: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  year: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginTop: 4,
  },
  description: {
    fontSize: 11,
    color: '#777',
    marginTop: 6,
    lineHeight: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 6,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    backgroundColor: '#014401ff',
  },
  copyButton: {
    backgroundColor: '#ecf0f1',
  },
  viewButton: {
    backgroundColor: '#ecf0f1',
  },
  buttonText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  whiteButtonText: {
    color: '#333',
    fontSize: 11,
    fontWeight: '600',
  },
});

export default CarCard;