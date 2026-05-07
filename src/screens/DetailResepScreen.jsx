import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useWindowDimensions,
} from 'react-native';

const ingredients = [
  '300 g ayam suwir',
  '2 siung bawang putih',
  '1 batang serai',
  '2 lembar daun jeruk',
  '1 sdm gula merah',
  '1 sdt garam',
];

const steps = [
  'Tumis bumbu halus hingga harum.',
  'Masukkan ayam suwir, aduk rata.',
  'Tambahkan santan, kecilkan api.',
  'Masak hingga bumbu meresap.',
];

export default function DetailResepScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const heroHeight = isWide ? 240 : 200;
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
          <View style={styles.heroCard}>
            <Image
              source={{ uri: 'https://picsum.photos/id/1057/900/500' }}
              style={[styles.heroImage, { height: heroHeight }]}
            />
            <View style={styles.heroLabel}>
              <Text style={styles.heroLabelText}>Resep Spesial</Text>
            </View>
          </View>

          <Text style={styles.title}>Ayam Rempah Santan</Text>
          <Text style={styles.subtitle}>
            Aroma serai dan daun jeruk dengan kuah santan ringan.
          </Text>

          <View style={styles.infoRow}>
            <View style={styles.infoPill}>
              <Text style={styles.infoLabel}>Waktu</Text>
              <Text style={styles.infoValue}>45 Menit</Text>
            </View>
            <View style={styles.infoPill}>
              <Text style={styles.infoLabel}>Porsi</Text>
              <Text style={styles.infoValue}>4 Orang</Text>
            </View>
            <View style={styles.infoPill}>
              <Text style={styles.infoLabel}>Level</Text>
              <Text style={styles.infoValue}>Sedang</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Bahan</Text>
          {ingredients.map((item) => (
            <View key={item} style={styles.listRow}>
              <View style={styles.bullet} />
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Langkah</Text>
          {steps.map((item, index) => (
            <View key={item} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{item}</Text>
            </View>
          ))}

          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>Tips Dapur</Text>
            <Text style={styles.tipText}>
              Gunakan santan segar agar kuah lebih wangi dan tidak pecah.
            </Text>
          </View>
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
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#FCE0C8',
    top: -110,
    left: -70,
    opacity: 0.85,
  },
  blobTwo: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#F7D6BE',
    bottom: -130,
    right: -80,
    opacity: 0.8,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
    flexGrow: 1,
  },
  contentWide: {
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 32,
    maxWidth: 980,
    alignSelf: 'center',
    width: '100%',
  },
  heroCard: {
    borderRadius: 18,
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
    height: 200,
  },
  heroLabel: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(211, 84, 0, 0.9)',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  heroLabelText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    marginTop: 14,
    fontSize: 24,
    fontWeight: '700',
    color: '#4B2E1E',
    fontFamily: 'serif',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6D4A36',
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  infoPill: {
    flexGrow: 1,
    flexBasis: 110,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#FFF1E5',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0D7C3',
  },
  infoLabel: {
    fontSize: 11,
    color: '#9A6A4B',
  },
  infoValue: {
    marginTop: 2,
    fontWeight: '700',
    color: '#4B2E1E',
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#4B2E1E',
    fontFamily: 'serif',
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D35400',
    marginRight: 10,
  },
  listText: {
    color: '#5E3C2A',
    flexShrink: 1,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#D35400',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  stepText: {
    flex: 1,
    color: '#5E3C2A',
    lineHeight: 20,
    flexShrink: 1,
  },
  tipCard: {
    marginTop: 18,
    marginBottom: 24,
    backgroundColor: '#FFF1E5',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F0D7C3',
  },
  tipTitle: {
    fontWeight: '700',
    color: '#D35400',
  },
  tipText: {
    marginTop: 6,
    color: '#6D4A36',
  },
});
