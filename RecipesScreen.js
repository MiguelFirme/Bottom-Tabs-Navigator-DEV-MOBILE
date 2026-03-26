import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RecipesScreen() {
  const recipes = [
    { id: '1', name: 'Pasta Carbonara', time: '30 min', rating: 4.5, image: 'https://via.placeholder.com/100' },
    { id: '2', name: 'Salada Caesar', time: '15 min', rating: 4.2, image: 'https://via.placeholder.com/100' },
    { id: '3', name: 'Bife com Batatas', time: '45 min', rating: 4.8, image: 'https://via.placeholder.com/100' },
    { id: '4', name: 'Sopa de Legumes', time: '25 min', rating: 4.0, image: 'https://via.placeholder.com/100' },
  ];

  const renderRecipe = ({ item }) => (
    <TouchableOpacity style={styles.recipeCard}>
      <Image source={{ uri: item.image }} style={styles.recipeImage} />
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeName}>{item.name}</Text>
        <View style={styles.recipeDetails}>
          <Ionicons name="time-outline" size={16} color="#666" />
          <Text style={styles.recipeTime}>{item.time}</Text>
          <Ionicons name="star" size={16} color="#FFD700" />
          <Text style={styles.recipeRating}>{item.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Receitas</Text>
      <FlatList
        data={recipes}
        renderItem={renderRecipe}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  recipeCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeImage: {
    width: 100,
    height: 100,
  },
  recipeInfo: {
    flex: 1,
    padding: 15,
  },
  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  recipeDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recipeTime: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
    marginRight: 15,
  },
  recipeRating: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
});