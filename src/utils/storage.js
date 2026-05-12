import AsyncStorage from '@react-native-async-storage/async-storage';

const WISHLIST_KEY = '@garagem_wishlist';

export const saveWishlist = async (wishlist) => {
  try {
    const jsonValue = JSON.stringify(wishlist);
    await AsyncStorage.setItem(WISHLIST_KEY, jsonValue);
  } catch (error) {
    console.error('Erro ao salvar wishlist:', error);
  }
};

export const loadWishlist = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(WISHLIST_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Erro ao carregar wishlist:', error);
    return [];
  }
};

export const addToWishlist = async (currentWishlist, car) => {
  const exists = currentWishlist.some(item => item.id === car.id);
  if (!exists) {
    const newWishlist = [...currentWishlist, car];
    await saveWishlist(newWishlist);
    return newWishlist;
  }
  return currentWishlist;
};

export const removeFromWishlist = async (currentWishlist, carId) => {
  const newWishlist = currentWishlist.filter(car => car.id !== carId);
  await saveWishlist(newWishlist);
  return newWishlist;
};