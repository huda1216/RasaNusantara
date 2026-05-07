import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const recipes = [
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
];

const recommended = [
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
];

const RecipeCard = ({ title, description, image, imageHeight, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{ uri: image }}
        style={[styles.image, imageHeight && { height: imageHeight }]}
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </Pressable>
  );
};

const HorizontalCard = ({ title, image, width, imageHeight, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.hCard,
        width && { width },
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{ uri: image }}
        style={[styles.hImage, imageHeight && { height: imageHeight }]}
      />
      <Text style={styles.hTitle}>{title}</Text>
    </Pressable>
  );
};

export default function HomeScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const cardHeight = isWide ? 220 : 180;
  const hCardWidth = isWide ? 180 : 140;
  const hImageHeight = isWide ? 120 : 100;

  const openDetail = () => {
    navigation.navigate('Detail');
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.homeContent,
        isWide && styles.homeContentWide,
      ]}
    >
      <Text style={styles.header}>Rasa Nusantara</Text>

      <Text style={styles.sectionTitle}>Rekomendasi</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommended.map((item) => (
          <HorizontalCard
            key={item.title}
            title={item.title}
            image={item.image}
            width={hCardWidth}
            imageHeight={hImageHeight}
            onPress={openDetail}
          />
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Semua Resep</Text>
      {recipes.map((item) => (
        <RecipeCard
          key={item.title}
          title={item.title}
          description={item.description}
          image={item.image}
          imageHeight={cardHeight}
          onPress={openDetail}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
  cardPressed: {
    opacity: 0.9,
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
