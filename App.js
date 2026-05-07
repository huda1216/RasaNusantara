import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🍜 Rasa Nusantara</Text>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Nasi Goreng */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://picsum.photos/200/300?random=1' }}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>Nasi Goreng</Text>
            <Text style={styles.desc}>
              Nasi goreng khas Indonesia dengan bumbu rempah yang kaya rasa.
            </Text>
          </View>
        </View>

        {/* Rendang */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://picsum.photos/200/300?random=2' }}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>Rendang</Text>
            <Text style={styles.desc}>
              Daging sapi dimasak dengan santan dan rempah hingga empuk.
            </Text>
          </View>
        </View>

        {/* Sate Ayam */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://picsum.photos/200/300?random=3' }}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>Sate Ayam</Text>
            <Text style={styles.desc}>
              Sate ayam dengan bumbu kacang khas yang gurih dan manis.
            </Text>
          </View>
        </View>

        {/* Gado-Gado */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://picsum.photos/200/300?random=4' }}
            style={styles.image}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>Gado-Gado</Text>
            <Text style={styles.desc}>
              Salad khas Indonesia dengan saus kacang yang creamy.
            </Text>
          </View>
        </View>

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
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 16,
    textAlign: 'center',
    color: '#D35400',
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
  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  desc: {
    fontSize: 14,
    color: '#555',
  },
});