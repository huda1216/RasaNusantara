import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const favorites = [
  {
    title: 'Sate Maranggi',
    region: 'Purwakarta',
    image: 'https://picsum.photos/id/1011/240/200',
  },
  {
    title: 'Ikan Woku',
    region: 'Manado',
    image: 'https://picsum.photos/id/1015/240/200',
  },
];

const badges = ['Pionir Rempah', 'Raja Pedas', 'Ahli Bakar'];

export default function ProfilScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
  const avatarSize = isWide ? 84 : 72;
  const favoriteImageSize = isWide ? 80 : 70;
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
          <Text style={styles.header}>Profil Dapur</Text>

          <View style={styles.profileCard}>
            <Image
              source={{ uri: 'https://picsum.photos/id/1005/200/200' }}
              style={[
                styles.avatar,
                {
                  width: avatarSize,
                  height: avatarSize,
                  borderRadius: avatarSize / 2,
                },
              ]}
            />
            <View style={styles.profileText}>
              <Text style={styles.profileName}>Dapur Sari</Text>
              <Text style={styles.profileMeta}>Yogyakarta</Text>
              <Text style={styles.profileDesc}>
                Mengolah resep rumahan dengan rempah lembut.
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>48</Text>
              <Text style={styles.statLabel}>Resep</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Favorit</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>9</Text>
              <Text style={styles.statLabel}>Disimpan</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Resep Favorit</Text>
          {favorites.map((item) => (
            <View key={item.title} style={styles.favoriteCard}>
              <Image
                source={{ uri: item.image }}
                style={[
                  styles.favoriteImage,
                  { width: favoriteImageSize, height: favoriteImageSize },
                ]}
              />
              <View style={styles.favoriteText}>
                <Text style={styles.favoriteTitle}>{item.title}</Text>
                <Text style={styles.favoriteRegion}>{item.region}</Text>
              </View>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Lencana</Text>
          <View style={styles.badgeRow}>
            {badges.map((badge) => (
              <View key={badge} style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            ))}
          </View>

          <Pressable style={styles.actionButton}>
            <Text style={styles.actionText}>Buat Resep Baru</Text>
          </Pressable>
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
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#FCE3CD',
    top: -90,
    right: -70,
    opacity: 0.9,
  },
  blobTwo: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#F7D6BE',
    bottom: -120,
    left: -80,
    opacity: 0.85,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
    flexGrow: 1,
  },
  contentWide: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 34,
    maxWidth: 980,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#D35400',
    fontFamily: 'serif',
    marginBottom: 12,
  },
  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  profileText: {
    marginLeft: 12,
    flex: 1,
    flexShrink: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4B2E1E',
  },
  profileMeta: {
    marginTop: 2,
    color: '#8A624C',
    fontSize: 12,
  },
  profileDesc: {
    marginTop: 6,
    color: '#6D4A36',
    fontSize: 13,
  },
  statsRow: {
    marginTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    flexGrow: 1,
    flexBasis: 100,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#FFF1E5',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0D7C3',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4B2E1E',
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11,
    color: '#9A6A4B',
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#4B2E1E',
    fontFamily: 'serif',
  },
  favoriteCard: {
    flexDirection: 'row',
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
  favoriteImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  favoriteText: {
    marginLeft: 10,
    justifyContent: 'center',
  },
  favoriteTitle: {
    fontWeight: '700',
    color: '#4B2E1E',
  },
  favoriteRegion: {
    marginTop: 2,
    fontSize: 12,
    color: '#8A624C',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: '#FCE3CD',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0CDB2',
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginRight: 8,
    marginBottom: 8,
  },
  badgeText: {
    color: '#7A4A2B',
    fontSize: 12,
    fontWeight: '600',
  },
  actionButton: {
    marginTop: 18,
    backgroundColor: '#D35400',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  actionText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
