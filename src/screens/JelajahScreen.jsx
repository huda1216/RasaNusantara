import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useWindowDimensions,
} from 'react-native';

const categories = ['Pedas', 'Gurih', 'Manis', 'Berkuah', 'Bakar', 'Kudapan'];

const seasonal = [
  {
    title: 'Bumbu Pesisir',
    meta: '4 resep baru',
    image: 'https://picsum.photos/id/1060/320/200',
  },
  {
    title: 'Nusantara Tengah',
    meta: '6 resep pilihan',
    image: 'https://picsum.photos/id/1080/320/200',
  },
  {
    title: 'Sajian Malam',
    meta: '3 menu hangat',
    image: 'https://picsum.photos/id/1035/320/200',
  },
];

const picks = [
  {
    title: 'Ayam Rica Raja',
    desc: 'Perpaduan cabai segar dan rempah hangat.',
    image: 'https://picsum.photos/id/1070/200/200',
  },
  {
    title: 'Sayur Lodeh Sultan',
    desc: 'Kuah santan ringan, wangi daun salam.',
    image: 'https://picsum.photos/id/1025/200/200',
  },
];

export default function JelajahScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const heroHeight = isWide ? 240 : 180;
  return (
    <View style={styles.container}>
      <View style={styles.backgroundLayer}>
        <View style={styles.blobOne} />
        <View style={styles.blobTwo} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, isWide && styles.contentWide]}
      >
        <Text style={styles.header}>Jelajah Rasa</Text>
        <Text style={styles.subheader}>
          Temukan resep khas dari berbagai daerah.
        </Text>

        <View style={styles.heroCard}>
          <Image
            source={{ uri: 'https://picsum.photos/id/1040/700/420' }}
            style={[styles.heroImage, { height: heroHeight }]}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Koleksi Rasa Pesisir</Text>
            <Text style={styles.heroMeta}>6 resep baru minggu ini</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchPlaceholder}>
            Cari resep, bahan, atau daerah
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Kategori</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {categories.map((item) => (
            <View key={item} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Koleksi Musiman</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {seasonal.map((item) => (
            <View
              key={item.title}
              style={[styles.seasonCard, isWide && styles.seasonCardWide]}
            >
              <Image source={{ uri: item.image }} style={styles.seasonImage} />
              <Text style={styles.seasonTitle}>{item.title}</Text>
              <Text style={styles.seasonMeta}>{item.meta}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Pilihan Editor</Text>
        {picks.map((item) => (
          <View key={item.title} style={styles.pickRow}>
            <Image
              source={{ uri: item.image }}
              style={[styles.pickImage, isWide && styles.pickImageWide]}
            />
            <View style={styles.pickText}>
              <Text style={styles.pickTitle}>{item.title}</Text>
              <Text style={styles.pickDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  blobOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#FCE3CD',
    top: -90,
    right: -60,
    opacity: 0.9,
  },
  blobTwo: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#F7D6BE',
    bottom: -120,
    left: -90,
    opacity: 0.85,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 12,
  },
  contentWide: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30,
    maxWidth: 980,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#D35400',
    fontFamily: 'serif',
  },
  subheader: {
    marginTop: 6,
    fontSize: 14,
    color: '#6D4A36',
  },
  heroCard: {
    marginTop: 14,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  heroImage: {
    width: '100%',
    height: 180,
  },
  heroOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'serif',
  },
  heroMeta: {
    marginTop: 2,
    fontSize: 12,
    color: '#FCEBD9',
  },
  searchBox: {
    marginTop: 16,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0D7C3',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  searchPlaceholder: {
    color: '#9A6A4B',
    fontSize: 13,
  },
  sectionTitle: {
    marginTop: 18,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '700',
    color: '#4B2E1E',
    fontFamily: 'serif',
  },
  chipRow: {
    paddingVertical: 4,
  },
  chip: {
    backgroundColor: '#FCE3CD',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0CDB2',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  chipText: {
    color: '#7A4A2B',
    fontWeight: '600',
    fontSize: 12,
  },
  seasonCard: {
    width: 160,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  seasonCardWide: {
    width: 200,
    padding: 12,
  },
  seasonImage: {
    width: '100%',
    height: 90,
    borderRadius: 10,
    marginBottom: 8,
  },
  seasonTitle: {
    fontWeight: '700',
    color: '#4B2E1E',
  },
  seasonMeta: {
    marginTop: 2,
    fontSize: 12,
    color: '#8A624C',
  },
  pickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  pickImage: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },
  pickImageWide: {
    width: 72,
    height: 72,
  },
  pickText: {
    marginLeft: 10,
    flex: 1,
  },
  pickTitle: {
    fontWeight: '700',
    color: '#4B2E1E',
  },
  pickDesc: {
    marginTop: 2,
    fontSize: 12,
    color: '#7B5A45',
  },
});
