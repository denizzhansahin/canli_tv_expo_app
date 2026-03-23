import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  BackHandler,
  Text
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { VideoView, useVideoPlayer } from 'expo-video';
import { WebView } from 'react-native-webview';
import YoutubePlayer from 'react-native-youtube-iframe';
import { CHANNELS } from '@/constants/constants';


import KeyEvent from 'react-native-keyevent';


/* 🔍 STREAM TESPİTİ */
function isWebStream(url: string) {
  const u = url.toLowerCase();

  // 1. YouTube ise kesinlikle WebView/YoutubePlayer moduna geç
  if (u.includes('youtube') || u.includes('youtu.be')) {
    return true;
  }

  // 2. Eğer linkin içinde '.m3u8' veya '.mp4' geçiyorsa bu Native Player (VideoView) işidir.
  // Bu durumda 'false' döndürerek VideoView'in devreye girmesini sağlıyoruz.
  if (u.includes('.m3u8') || u.includes('.mp4')) {
    return false;
  }

  // 3. Yukarıdakiler değilse (Canva, haber siteleri, embed kodları, .php sayfaları vb.)
  // Hepsini web sitesi olarak kabul et.
  return true;
}

/* 🆔 SAĞLAM YOUTUBE ID AYIKLAYICI */
const getYoutubeId = (url: string) => {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export default function PlayerScreen() {
  const router = useRouter();
  const { channelId } = useLocalSearchParams();

  const activeChannel =
    CHANNELS.find(c => c.id === channelId) || CHANNELS[0];


  


  /* 🎬 YouTube state */
  const [playing, setPlaying] = useState(true);

  const web = isWebStream(activeChannel.streamUrl);
  const isYoutube =
    activeChannel.streamUrl.includes('youtube') ||
    activeChannel.streamUrl.includes('youtu.be');

  /* 🎥 VideoView player ref */
  const playerRef = useRef<any>(null);

  const player = useVideoPlayer(
    web ? undefined : activeChannel.streamUrl,
    p => {
      p?.play();
      playerRef.current = p;
    }
  );

  /* 🔙 BACK = çık ve cleanup */
  useEffect(() => {

    // Component unmount olduğunda tüm player’ları durdur
    return () => {
      setPlaying(false); // YouTube

      try {
        playerRef.current?.pause(); // VideoView
      } catch (e) {
        console.log('Video player already released', e);
      }
    };
  }, []);

 



  return (
    <View style={styles.container}>
      <View
        style={styles.fullscreen}
      >
        {web ? (
          isYoutube ? (
            getYoutubeId(activeChannel.streamUrl) ? (
              <YoutubePlayer
                height="100%"
                width="100%"
                 play={playing}
                videoId={getYoutubeId(activeChannel.streamUrl)!} // artık safe
                forceAndroidAutoplay
                webViewProps={{
                  allowsFullscreenVideo: true,
                }}
              />
            ) : (
              <View style={[styles.video, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: 'white' }}>Geçersiz YouTube URL'si</Text>
              </View>
            )
          ) : (
            <WebView
              key={activeChannel.streamUrl} // key sayesinde unmount ve reload
              source={{ uri: activeChannel.streamUrl }}
              style={styles.video}
              javaScriptEnabled
              domStorageEnabled
              allowsFullscreenVideo
              mediaPlaybackRequiresUserAction={false}
              scrollEnabled={false}
              originWhitelist={['*']}
              mixedContentMode="always"
              backgroundColor="#000000"
            />
          )
        ) : (


            <VideoView
              player={player}
              style={styles.video}
              nativeControls={false}
            />
          
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  fullscreen: {
    flex: 1,
  },
  video: {
    width: '100%',
    height: '100%',
    backgroundColor: 'black',
  },
});
