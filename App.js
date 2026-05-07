import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, SafeAreaView } from 'react-native';

// Component Card Vertical
const RecipeCard = ({ title, description, image }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </View>
  );
};

// Component Card Horizontal
const HorizontalCard = ({ title, image }) => {
  return (
    <View style={styles.hCard}>
      <Image source={{ uri: image }} style={styles.hImage} />
      <Text style={styles.hTitle}>{title}</Text>
    </View>
  );
};

export default function App() {
  const [recipes] = useState([
    {
      title: 'Nasi Goreng',
      description: 'Nasi goreng khas Indonesia.',
      image: 'https://picsum.photos/id/10/400/300',
    },
    {
      title: 'Rendang',
      description: 'Daging sapi dengan rempah.',
      image: 'https://picsum.photos/id/20/400/300',
    },
    {
      title: 'Sate Ayam',
      description: 'Sate dengan bumbu kacang.',
      image: 'https://picsum.photos/id/30/400/300',
    },
    {
      title: 'Bakso',
      description: 'Kuah gurih dengan bola daging.',
      image: 'https://picsum.photos/id/40/400/300',
    },
  ]);

  const [recommended] = useState([
    {
      title: 'Mie Goreng',
      image: 'https://picsum.photos/id/50/200/200',
    },
    {
      title: 'Soto Ayam',
      image: 'https://picsum.photos/id/60/200/200',
    },
    {
      title: 'Ayam Penyet',
      image: 'https://picsum.photos/id/70/200/200',
    },
    {
      title: 'Pempek',
      image: 'https://picsum.photos/id/80/200/200',
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Text style={styles.header}>🍜 Rasa Nusantara</Text>

        {/* Horizontal */}
        <Text style={styles.sectionTitle}>🔥 Rekomendasi</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {recommended.map((item, index) => (
            <HorizontalCard
              key={index}
              title={item.title}
              image={item.image}
            />
          ))}
        </ScrollView>

        {/* Vertical */}
        <Text style={styles.sectionTitle}>📋 Semua Resep</Text>
        {recipes.map((item, index) => (
          <RecipeCard
            key={index}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 16,
    textAlign: 'center',
    color: '#D35400',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },

  hCard: {
    width: 140,
    marginRight: 12,
  },
  hImage: {
    width: '100%',
    height: 100,
    borderRadius: 10,
  },
  hTitle: {
    marginTop: 6,
    fontWeight: 'bold',
  },

  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  desc: {
    fontSize: 14,
    color: '#555',
  },
});