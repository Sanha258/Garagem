import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  Dimensions
} from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import * as Clipboard from 'expo-clipboard';

const { width } = Dimensions.get('window');

const CarDetailScreen = ({ route, navigation }) => {
  const { car } = route.params;
  const toast = useToast();

  const handleCopyName = async () => {
    await Clipboard.setStringAsync(car.name);
    toast.show(`"${car.name}" copiado para a área de transferência!`, {
      type: 'info',
      placement: 'top',
      duration: 2000,
      animationType: 'slide-in',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem do carro */}
        <Image source={{ uri: car.image }} style={styles.image} />
        
        {/* Botão voltar */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>

        {/* Conteúdo */}
        <View style={styles.content}>
          <Text style={styles.name}>{car.name}</Text>
          <Text style={styles.brand}>{car.brand}</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.year}>Ano: {car.year}</Text>
            <Text style={styles.price}>{car.price}</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{car.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Especificações</Text>
          <View style={styles.specsContainer}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Potência</Text>
              <Text style={styles.specValue}>+600 cv</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>0-100 km/h</Text>
              <Text style={styles.specValue}>&lt; 3.0s</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Velocidade Máx</Text>
              <Text style={styles.specValue}>&gt; 320 km/h</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Botões de ação */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, styles.copyButton]} 
              onPress={handleCopyName}
            >
              <Text style={styles.buttonText}>📋 Copiar Nome</Text>
            </TouchableOpacity>
          </View>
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
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 20 : 40,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: Platform.OS === 'web' ? 32 : 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  brand: {
    fontSize: Platform.OS === 'web' ? 20 : 18,
    color: '#666',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  year: {
    fontSize: 16,
    color: '#666',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  specsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  specItem: {
    alignItems: 'center',
  },
  specLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  specValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3498db',
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 30,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  copyButton: {
    backgroundColor: '#a6b616ff',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CarDetailScreen;