import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import JelajahScreen from './src/screens/JelajahScreen';
import DetailResepScreen from './src/screens/DetailResepScreen';
import ProfilScreen from './src/screens/ProfilScreen';

// Component Card Vertical
const RecipeCard = ({ title, description, image, imageHeight }) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: image }}
        style={[styles.image, imageHeight && { height: imageHeight }]}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </View>
  );
};

// Component Card Horizontal
const HorizontalCard = ({ title, image, width, imageHeight }) => {
  return (
    <View style={[styles.hCard, width && { width }]}>
      <Image
        source={{ uri: image }}
        style={[styles.hImage, imageHeight && { height: imageHeight }]}
      />
      <Text style={styles.hTitle}>{title}</Text>
    </View>
  );
};

const TABS = [
  { key: 'home', label: 'Beranda' },
  { key: 'jelajah', label: 'Jelajah' },
  { key: 'detail', label: 'Detail' },
  { key: 'profil', label: 'Profil' },
];

const HomeScreen = ({ recipes, recommended }) => {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const cardHeight = isWide ? 220 : 180;
  const hCardWidth = isWide ? 180 : 140;
  const hImageHeight = isWide ? 120 : 100;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.homeContent, isWide && styles.homeContentWide]}
    >
      <Text style={styles.header}>🍜 Rasa Nusantara</Text>

      {/* Horizontal */}
      <Text style={styles.sectionTitle}>🔥 Rekomendasi</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommended.map((item, index) => (
          <HorizontalCard
            key={index}
            title={item.title}
            image={item.image}
            width={hCardWidth}
            imageHeight={hImageHeight}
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
          imageHeight={cardHeight}
        />
      ))}
    </ScrollView>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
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

  const renderScreen = () => {
    switch (activeTab) {
      case 'jelajah':
        return <JelajahScreen />;
      case 'detail':
        return <DetailResepScreen />;
      case 'profil':
        return <ProfilScreen />;
      case 'home':
      default:
        return <HomeScreen recipes={recipes} recommended={recommended} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.screen}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  tabBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
    backgroundColor: '#FFF1E5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0D7C3',
    justifyContent: 'center',
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: '#F7E1D3',
    marginRight: 8,
    marginBottom: 6,
  },
  tabButtonActive: {
    backgroundColor: '#D35400',
  },
  tabText: {
    color: '#7A4A2B',
    fontWeight: '700',
    fontSize: 12,
  },
  tabTextActive: {
    color: '#fff',
  },
  screen: {
    flex: 1,
  },
  homeContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 6,
  },
  homeContentWide: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
    maxWidth: 980,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 16,
    textAlign: 'center',
    color: '#D35400',
    fontFamily: 'serif',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#4B2E1E',
    fontFamily: 'serif',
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
    color: '#4B2E1E',
  },

  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4B2E1E',
  },
  desc: {
    fontSize: 14,
    color: '#555',
  },
});