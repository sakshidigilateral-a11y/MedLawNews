import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Share,
  TextInput,
  Linking,
  SafeAreaView,
} from 'react-native';
import { getNews } from '../../api/newsApi';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Swipeable } from 'react-native-gesture-handler';

function BookmarkSVG({ filled }: { filled: boolean }) {
  return (
    <View style={svgStyles.bookmarkOuter}>
      <View
        style={[svgStyles.bookmarkBody, filled && { backgroundColor: '#222' }]}
      />
      <View style={svgStyles.bookmarkNotch} />
    </View>
  );
}

function ShareSVG() {
  return (
    <View style={svgStyles.shareContainer}>
      <View style={svgStyles.lineTopLeft} />
      <View style={svgStyles.lineTopRight} />
      <View style={[svgStyles.dot, svgStyles.dotTopRight]} />
      <View style={[svgStyles.dot, svgStyles.dotBottomLeft]} />
      <View style={[svgStyles.dot, svgStyles.dotBottomRight]} />
    </View>
  );
}

export default function NewsScreen() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState<{ [key: string]: boolean }>({});
  const [filteredNews, setFilteredNews] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadNews();
  }, []);

  // const loadNews = async () => {
  //   const data = await getNews();
  //   setNews(data.articles || []);
  //   setLoading(false);
  // };

  const handleShare = async (item: any) => {
    await Share.share({
      message: item.title + '\n\n' + item.summary,
    });
  };

  const loadNews = async () => {
    const data = await getNews();
    setNews(data.articles || []);
    setFilteredNews(data.articles || []);
    setLoading(false);
  };

  const toggleBookmark = (id: string) => {
    setBookmarked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    setFilteredNews(
      news.filter(item =>
        item.title.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={filteredNews}
        ListHeaderComponent={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              margin: 12,
              paddingHorizontal: 14,
              paddingVertical: 10,
              backgroundColor: '#ebebeb',
              borderRadius: 12,
            }}
          >
            <Text style={{ fontSize: 15, marginRight: 8 }}>🔍</Text>
            <TextInput
              placeholder="Search news..."
              placeholderTextColor="#999"
              value={search}
              onChangeText={handleSearch}
              style={{ flex: 1, fontSize: 14, color: '#222' }}
            />
          </View>
        }
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20, paddingTop: 12 }}
        renderItem={({ item }) => (
          <Swipeable
            renderRightActions={() => (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 120,
                  backgroundColor: '#111',
                  borderRadius: 14,
                  marginBottom: 14,
                }}
              >
                <Text style={{ color: '#fff', fontWeight: '600' }}>
                  Open Website
                </Text>
              </View>
            )}
            onSwipeableOpen={() => Linking.openURL(item.url)}
          >
            <View style={styles.card}>
              {item.imageUrl ? (
                <View style={styles.imageContainer}>
                  <Image source={{ uri: item.imageUrl }} style={styles.image} />
                  {/* {item.source ? (
                    <View style={styles.imageOverlayBadge}>
                      <Text style={styles.imageOverlayText}>{item.source}</Text>
                    </View>
                  ) : null} */}
                </View>
              ) : null}

              <View style={styles.topRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>News</Text>
                </View>

                <View style={styles.iconRow}>
                  <TouchableOpacity
                    onPress={() => toggleBookmark(item.id)}
                    style={styles.iconButton}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <MaterialIcons
                      name={
                        bookmarked[item.id] ? 'bookmark' : 'bookmark-border'
                      }
                      size={22}
                      color="#333"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.iconButton, { marginLeft: 14 }]}
                    onPress={() => handleShare(item)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <MaterialIcons name="share" size={22} color="#333" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.summary}>{item.summary}</Text>
              <View style={styles.footer}>
                <Text style={styles.footerSource}>
                  {item.sourceName || item.source}
                </Text>

                <Text style={{ color: '#aaa', marginHorizontal: 6 }}>
                  • Swipe left to read full article
                </Text>

                {item.publishedAt ? (
                  <Text style={styles.footerDate}>{item.publishedAt}</Text>
                ) : null}
              </View>

              {/* <View style={styles.footer}>
                {item.source ? (
                  <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
                    <Text style={styles.footerSource}>
                      Swipe left on {item.source}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                <Text style={styles.footerDate}>
                  {item.sourceName ? ' : ' : ''}
                  {new Date(item.date).toDateString()}
                </Text>
              </View> */}
            </View>
          </Swipeable>
        )}
      />
    </SafeAreaView>
  );
}

const svgStyles = StyleSheet.create({
  bookmarkOuter: {
    width: 18,
    height: 22,
    alignItems: 'center',
  },
  bookmarkBody: {
    width: 18,
    height: 22,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: '#333',
    backgroundColor: 'transparent',
  },
  bookmarkNotch: {
    position: 'absolute',
    bottom: 0,
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#fff',
  },
  shareContainer: {
    width: 22,
    height: 18,
    position: 'relative',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: '#333',
    backgroundColor: '#fff',
    position: 'absolute',
  },
  dotTopRight: { top: 0, right: 0 },
  dotBottomLeft: { bottom: 0, left: 0 },
  dotBottomRight: { bottom: 0, right: 0 },
  lineTopLeft: {
    position: 'absolute',
    width: 14,
    height: 1.5,
    backgroundColor: '#555',
    top: 3,
    left: 2,
    transform: [{ rotate: '38deg' }],
  },
  lineTopRight: {
    position: 'absolute',
    width: 14,
    height: 1.5,
    backgroundColor: '#555',
    bottom: 3,
    left: 2,
    transform: [{ rotate: '-38deg' }],
  },
});

// ── Main Styles ───────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Card
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 14,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 6,
  },

  // Image
  imageContainer: {
    width: '100%',
    height: 190,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlayBadge: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  imageOverlayText: {
    backgroundColor: '#29bfc4',
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 4,
    overflow: 'hidden',
    letterSpacing: 0.3,
  },

  // Badge + icons
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 4,
  },
  badge: {
    backgroundColor: '#111',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 7,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 2,
  },

  // Text
  title: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111',
    lineHeight: 22,
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 2,
  },
  summary: {
    fontSize: 13.5,
    color: '#555',
    lineHeight: 20,
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 10,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingBottom: 12,
    alignItems: 'center',
  },
  footerSource: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
  },
  footerDate: {
    fontSize: 12,
    color: '#888',
  },
});
