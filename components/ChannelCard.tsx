import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Pressable, Animated } from 'react-native';
import { Play } from 'lucide-react-native';
import { Channel } from '../constants/types';

interface ChannelCardProps {
  channel: Channel;
  onClick: (channel: Channel) => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onClick }) => {
  const [isFocused, setIsFocused] = useState(false);
  // Animasyon değerini useRef ile tutuyoruz
  const scaleAnim = useRef(new Animated.Value(1)).current;

const getImageSource = (logo: any) => {
  if (!logo) return null;

  if (typeof logo === 'string' && (logo.startsWith('http://') || logo.startsWith('https://'))) {
    return { uri: logo };
  }

  // Local require edilmiş logo zaten uygun
  return logo;
};




  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.15 : 1, // Büyüme oranı arttırıldı (Daha belirgin)
      useNativeDriver: true,
      friction: 4,
      tension: 40
    }).start();
  }, [isFocused]);

  return (
    <Animated.View style={[
      styles.container, 
      { transform: [{ scale: scaleAnim }], zIndex: isFocused ? 999 : 1 } // Odaklanılan kart en öne gelir
    ]}>
      <Pressable
        onPress={() => onClick(channel)}
        onFocus={() => setIsFocused(true)} // TV Kumandası geldiğinde
        onBlur={() => setIsFocused(false)} // TV Kumandası gittiğinde
        style={({ pressed }) => [
          styles.pressable,
          isFocused && styles.focusedBorder, // Odaklanınca kırmızı çerçeve
          pressed && styles.pressedState
        ]}
      >
        <View style={styles.imageContainer}>
          <Image
            source={getImageSource(channel.logo)}
            style={styles.logo}
            resizeMode="contain"
          />
          {isFocused && (
            <View style={styles.overlay}>
              <View style={styles.playIconBg}>
                <Play size={28} color="#FFF" fill="#FFF" />
              </View>
            </View>
          )}
        </View>

        <View style={[styles.infoContainer, isFocused && styles.infoContainerFocused]}>
          <Text style={[styles.title, isFocused && styles.textFocused]} numberOfLines={1}>
            {channel.name}
          </Text>
          <Text style={styles.category}>{channel.category}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Grid içinde esnek olması için
    margin: 10,
    aspectRatio: 16 / 9, // TV ekran formatına uygun oran
    maxWidth: 240, 
    height: 160,
  },
  pressable: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    elevation: 5, // Android gölgesi
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  focusedBorder: {
    borderColor: '#ff0000', // Parlak kırmızı çerçeve
    borderWidth: 4, // Çerçeve kalınlığı
    backgroundColor: '#334155', // Arkaplan biraz açılır
  },
  pressedState: {
    opacity: 0.8
  },
  imageContainer: {
    flex: 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  logo: {
    width: '150%',
    height: '150%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIconBg: {
    backgroundColor: '#dc2626',
    padding: 12,
    borderRadius: 50,
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    backgroundColor: '#1e293b',
  },
  infoContainerFocused: {
    backgroundColor: '#334155',
  },
  title: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 4,
  },
  textFocused: {
    color: '#ffffff',
  },
  category: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  }
});

export default ChannelCard;