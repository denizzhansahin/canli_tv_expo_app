import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Search, Tv } from 'lucide-react-native';
import { CHANNELS } from '../constants/constants';
import { Category, Channel } from '../constants/types';
import ChannelCard from '../components/ChannelCard';

export default function HomeScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);

  const filteredChannels = useMemo(() => {
    return CHANNELS.filter((channel) => {
      const matchesSearch = channel.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === Category.ALL || channel.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleChannelPress = (channel: Channel) => {
    router.push({
      pathname: "/player",
      params: { channelId: channel.id }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Tv color="#dc2626" size={32} />
          <Text style={styles.logoText}>Canlı<Text style={{color: '#dc2626'}}>TV</Text></Text>
        </View>
        
        {/* Header 
        <View style={styles.searchContainer}>
          <Search color="#94a3b8" size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Kanal ara..."
            placeholderTextColor="#94a3b8"
            value={searchTerm}
            onChangeText={setSearchTerm}
            enterKeyHint="search"
          />
        </View>
        */}
      </View>
      

{/* Kategoriler    
      <View style={{ height: 60 }}>
        <FlatList
          horizontal
          data={Object.values(Category)}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryList}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              // 1. TIKLAMA (Dokunmatik veya OK tuşu için)
              onPress={() => setSelectedCategory(item)}
              
              // 2. ODAKLANMA (Kumanda ile üzerine gelince çalışır)
              onFocus={() => setSelectedCategory(item)}
              
              // 3. Stil Mantığı (Odaklanınca ve seçilince nasıl görüneceği)
              style={({ focused }) => [
                styles.categoryChip, // Varsayılan stil (Gri)
                
                // Eğer bu kategori seçiliyse Kırmızı yap
                selectedCategory === item && styles.categoryChipActive,
                
                // Eğer kumanda şu an bunun üzerindeyse Kenarlık ekle ve Büyüt
                focused && styles.categoryChipFocused 
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item && styles.categoryTextActive
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )}
        />
      </View>
 */}

      {/* Kanal Listesi */}
      <FlatList
        data={filteredChannels}
        keyExtractor={(item) => item.id}
        numColumns={4}
        removeClippedSubviews={false} 
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={{ gap: 20 }}
        renderItem={({ item }) => (
          <ChannelCard
            channel={item}
            onClick={handleChannelPress}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  logoContainer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', backgroundColor: '#1e293b', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 50, alignItems: 'center', width: 300 },
  searchInput: { flex: 1, color: 'white', marginLeft: 10, height: 40 },
  
  categoryList: { paddingHorizontal: 20, paddingVertical: 10, gap: 10 },
  
  // Kategori Butonu (Dış Kapsayıcı)
  categoryChip: { 
    backgroundColor: '#1e293b', 
    paddingHorizontal: 20, 
    paddingVertical: 8, 
    borderRadius: 20, 
    borderWidth: 2, // Kenarlık kalınlığını artırdık ki focus belli olsun
    borderColor: 'transparent', // Normalde kenarlık görünmez
    marginRight: 10 ,
    justifyContent: 'center',
    alignItems: 'center'
  },
  
  // Kategori Seçiliyken (Örn: Haberler seçili)
  categoryChipActive: { 
    backgroundColor: '#dc2626', 
    borderColor: '#dc2626' 
  },
  
// Kumanda İmleci Üzerindeyken (Focus)
  categoryChipFocused: { 
    borderColor: '#ffffff', // Beyaz kalın kenarlık
    backgroundColor: '#ef4444', // Seçiliyse daha parlak kırmızı, değilse gri kalır ama biz selection'ı onFocus'a bağladığımız için hep kırmızı olacak.
    transform: [{ scale: 1.1 }], // %10 Büyüme efekti (Pop-up hissi verir)
    shadowColor: "#dc2626", // Hafif bir kırmızı gölge (TV'de şık durur)
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 10, // Android TV için gölge
    zIndex: 999 // Diğerlerinin önüne geçsin
  },

  // Kategori Yazısı
  categoryText: {
    color: '#cbd5e1',
    fontWeight: '600'
  },
  
  // Kategori Seçiliyken Yazı Rengi
  categoryTextActive: {
    color: 'white'
  },

  gridContainer: { padding: 20, paddingBottom: 50 },
});