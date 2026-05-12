import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions
} from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import * as Clipboard from 'expo-clipboard';

import CarCard from '../components/carCard';
import WishlistItem from '../components/WishlistItem';
import EmptyWishlist from '../components/EmptyWishlist';
import { carsData } from '../data/cars';
import { loadWishlist, addToWishlist, removeFromWishlist } from '../utils/storage';

const { width: screenWidth } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [wishlist, setWishlist] = useState([]);
  const toast = useToast();

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const savedWishlist = await loadWishlist();
    setWishlist(savedWishlist);
  };

  const handleAddToWishlist = async (car) => {
    const newWishlist = await addToWishlist(wishlist, car);
    setWishlist(newWishlist);
    
    if (newWishlist.length > wishlist.length) {
      toast.show(`${car.name} adicionado à lista de desejos!`, {
        type: 'success',
        placement: 'top',
        duration: 2000,
        animationType: 'slide-in',
      });
    } else {
      toast.show(`${car.name} já está na sua lista de desejos!`, {
        type: 'warning',
        placement: 'top',
        duration: 2000,
        animationType: 'slide-in',
      });
    }
  };

  const handleRemoveFromWishlist = async (carId) => {
    const removedCar = wishlist.find(car => car.id === carId);
    const newWishlist = await removeFromWishlist(wishlist, carId);
    setWishlist(newWishlist);
    
    toast.show(`${removedCar?.name} removido da lista de desejos`, {
      type: 'warning',
      placement: 'top',
      duration: 2000,
      animationType: 'slide-in',
    });
  };

  const handleCopyName = async (carName) => {
    await Clipboard.setStringAsync(carName);
    toast.show(`"${carName}" copiado para a área de transferência!`, {
      type: 'info',
      placement: 'top',
      duration: 2000,
      animationType: 'slide-in',
    });
  };

  const handleViewDetails = (car) => {
    navigation.navigate('CarDetail', { car });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Garagem dos Sonhos</Text>
        <Text style={styles.subtitle}>Explore os carros</Text>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* Horizontal List Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}> Carros em Destaque</Text>
          
          {/* Listagem horizontal corrigida */}
          <FlatList
            data={carsData}
            renderItem={({ item }) => (
              <CarCard
                car={item}
                onAddToWishlist={handleAddToWishlist}
                onCopyName={handleCopyName}
                onViewDetails={handleViewDetails}
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={true}
            contentContainerStyle={styles.horizontalListContainer}
            style={styles.horizontalFlatList}
            decelerationRate="fast"
            snapToInterval={Platform.OS === 'web' ? 296 : screenWidth * 0.65 + 16}
            snapToAlignment="start"
          />
        </View>

        {/* Wishlist Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}> Minha Lista de Desejos</Text>
          <Text style={styles.wishlistCount}>
            {wishlist.length} {wishlist.length === 1 ? 'carro' : 'carros'} na lista
          </Text>
          
          {wishlist.length === 0 ? (
            <EmptyWishlist />
          ) : (
            wishlist.map((car) => (
              <WishlistItem
                key={car.id}
                car={car}
                onRemove={handleRemoveFromWishlist}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingVertical: Platform.OS === 'web' ? 30 : 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: Platform.OS === 'web' ? 32 : 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: Platform.OS === 'web' ? 16 : 14,
    color: '#ecf0f1',
    textAlign: 'center',
    marginTop: 5,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: Platform.OS === 'web' ? 22 : 20,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  wishlistCount: {
    fontSize: 14,
    color: '#7f8c8d',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  horizontalListContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  horizontalFlatList: {
    flexGrow: 0,
  },
});

export default HomeScreen;