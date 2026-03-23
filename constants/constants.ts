import { Category, Channel } from './types';

export const CHANNELS: Channel[] = [
  {
    id: 'trt1',
    name: 'TRT 1',
    logo: require('../assets/logolar/trt1.png'),
    // Alternatif olarak daha stabil bir player linki kullanabilirsin:
    streamUrl: 'https://www.tabii.com/tr/watch/live/trt1?trackId=150005',
    websiteUrl: 'https://www.trt1.com.tr',
    category: Category.GENERAL,
    description: 'Türkiye\'nin ilk televizyon kanalı TRT 1 canlı yayın.'
  },
  {
    id: 'showtv',
    name: 'Show TV',
    logo: require('../assets/logolar/showtv.png'),
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=4&mobile=0',
    websiteUrl: 'https://www.showtv.com.tr',
    category: Category.GENERAL,
    description: 'Eğlence ve şov dünyasının adresi.'
  },

  {
    id: 'startv',
    name: 'Star TV',
    logo: require('../assets/logolar/startv.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=99&mobile=0',
    websiteUrl: 'https://www.startv.com.tr',
    category: Category.GENERAL,
    description: 'Türkiye’nin ilk özel televizyonu.'
  },
  {
    id: 'kanal7',
    name: 'Kanal 7',
    logo: require('../assets/logolar/kanal7.webp'),
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=9&mobile=0',
    websiteUrl: 'https://www.kanal7.com',
    category: Category.GENERAL,
    description: 'Hayatın tüm renkleri Kanal 7’de.'
  },
    {
    id: 'tv8',
    name: 'TV8',
    logo: require('../assets/logolar/tv8.png'),
    streamUrl: 'https://www.tv8.com.tr/canli-yayin',
    websiteUrl: 'https://www.tv8.com.tr',
    category: Category.GENERAL,
    description: 'MasterChef, Survivor gibi popüler yarışmaların adresi.'
  },
    {
    id: 'beyaztv',
    name: 'Beyaz TV',
    logo: require('../assets/logolar/beyaztv.png'),
    streamUrl: 'https://radyolar.top/beyaz-tv.html',
    websiteUrl: 'https://www.beyaztv.com.tr',
    category: Category.GENERAL,
    description: 'Beyaz TV canlı yayın.'
  },
  {
    id: 'tv360',
    name: '360 TV',
    logo: require('../assets/logolar/360tv.webp'),
    streamUrl: 'https://turkmedya-live.ercdn.net/tv360/tv360.m3u8',
    websiteUrl: 'https://www.tv360.com.tr',
    category: Category.GENERAL,
    description: '360 TV canlı yayın.'
  },
{
  id: 'trthaber',
  name: 'TRT Haber',
  logo: require('../assets/logolar/trthaber.png'),
  streamUrl: 'https://www.youtube.com/embed/EvlMtGiuNE4',
  websiteUrl: 'https://www.trthaber.com',
  category: Category.NEWS,
  description: 'TRT Haber canlı yayın.'
},
{
  id: 'cnnturk',
  name: 'CNN Türk',
  logo: require('../assets/logolar/cnnturk.png'),
  streamUrl: 'https://www.youtube.com/embed/6N8_r2uwLEc',
  websiteUrl: 'https://www.cnnturk.com',
  category: Category.NEWS,
  description: 'CNN Türk canlı yayın.'
},
{
  id: 'ntv',
  name: 'NTV',
  logo: require('../assets/logolar/ntv.png'),
  streamUrl: 'https://www.youtube.com/embed/pqq5c6k70kk',
  websiteUrl: 'https://www.ntv.com.tr',
  category: Category.NEWS,
  description: 'NTV canlı yayın.'
},
{
  id: 'sozcutv',
  name: 'Sözcü TV',
  logo: require('../assets/logolar/sozcutv.png'),
  streamUrl: 'https://www.youtube.com/embed/ztmY_cCtUl0',
  websiteUrl: 'https://www.sozcu.com.tr',
  category: Category.NEWS,
  description: 'Sözcü TV canlı yayın.'
},
{
  id: 'bloomberght',
  name: 'Bloomberg HT',
  logo: require('../assets/logolar/bloomberg.png'),
  streamUrl: 'https://www.youtube.com/embed/hHSmBJk6w0c',
  websiteUrl: 'https://www.bloomberght.com',
  category: Category.NEWS,
  description: 'Bloomberg HT canlı yayın.'
},
{
  id: 'tv100',
  name: 'TV100',
  logo: require('../assets/logolar/tv100.png'),
  streamUrl: 'https://www.youtube.com/embed/6g_DvD8e2T0',
  websiteUrl: 'https://www.tv100.com',
  category: Category.NEWS,
  description: 'TV100 canlı yayın.'
},
{
  id: 'haberglobal',
  name: 'Haber Global',
  logo: require('../assets/logolar/haberglobal.png'),
  streamUrl: 'https://www.youtube.com/embed/EqoCJ8BPxtE',
  websiteUrl: 'https://www.haberglobal.com.tr',
  category: Category.NEWS,
  description: 'Haber Global canlı yayın.'
},
{
  id: 'ekoturk',
  name: 'EkoTürk',
  logo: require('../assets/logolar/ekoturk.png'),
  streamUrl: 'https://www.youtube.com/embed/UbWmeyDLf6s',
  websiteUrl: 'https://www.ekoturk.com',
  category: Category.NEWS,
  description: 'EkoTürk canlı yayın.'
},
{
  id: 'tgrthaber',
  name: 'TGRT Haber',
  logo: require('../assets/logolar/tgrthaber.png'),
  streamUrl: 'https://www.youtube.com/embed/TsB0xYOH0AU',
  websiteUrl: 'https://www.tgrthaber.com.tr',
  category: Category.NEWS,
  description: 'TGRT Haber canlı yayın.'
},
{
  id: 'ahaber',
  name: 'A Haber',
  logo: require('../assets/logolar/ahaber.png'),
  streamUrl: 'https://www.youtube.com/embed/nmY9i63t6qo',
  websiteUrl: 'https://www.ahaber.com.tr',
  category: Category.NEWS,
  description: 'A Haber canlı yayın.'
},
{
  id: 'halktv',
  name: 'Halk TV',
  logo: require('../assets/logolar/halktv.png'),
  streamUrl: 'https://www.youtube.com/embed/na_jT2Q1rfA',
  websiteUrl: 'https://www.halktv.com.tr',
  category: Category.NEWS,
  description: 'Halk TV canlı yayın.'
},
{
  id: 'cnbce',
  name: 'CNBC-e',
  logo: require('../assets/logolar/cnbce.png'),
  streamUrl: 'https://www.youtube.com/embed/aZ3ycSbSYBA',
  websiteUrl: 'https://www.cnbce.com',
  category: Category.NEWS,
  description: 'CNBC-e canlı yayın.'
},
{
  id: 'tv24',
  name: '24 TV',
  logo: require('../assets/logolar/24tv.png'),
  streamUrl: 'https://www.youtube.com/embed/6B-nPOdP720',
  websiteUrl: 'https://www.yirmidort.tv',
  category: Category.NEWS,
  description: '24 TV canlı yayın.'
},
{
  id: 'tvnet',
  name: 'TVNET',
  logo: require('../assets/logolar/tvnet.png'),
  streamUrl: 'https://www.youtube.com/embed/0GVtv6xQGZE',
  websiteUrl: 'https://www.tvnet.com.tr',
  category: Category.NEWS,
  description: 'TVNET canlı yayın.'
},
{
  id: 'apara',
  name: 'A Para',
  logo: require('../assets/logolar/apara.jpg'),
  streamUrl: 'https://www.youtube.com/embed/6-Q8v_e-M2g',
  websiteUrl: 'https://www.apara.com.tr',
  category: Category.NEWS,
  description: 'A Para canlı yayın.'
},
{
  id: 'haberturk',
  name: 'Habertürk',
  logo: require('../assets/logolar/haberturk.png'),
  streamUrl: 'https://www.youtube.com/embed/RNVNlJSUFoE',
  websiteUrl: 'https://www.haberturk.com',
  category: Category.NEWS,
  description: 'Habertürk canlı yayın.'
},
{
  id: 'diyanettv',
  name: 'Diyanet TV',
  logo: require('../assets/logolar/diyanet.png'),
  streamUrl: 'https://www.youtube.com/embed/I372ZjvP1DE',
  websiteUrl: 'https://www.diyanet.tv',
  category: Category.GENERAL,
  description: 'Diyanet TV canlı yayın.'
},
  {
    id: 'atv',
    name: 'atv',
    logo: require('../assets/logolar/atv.jpg'),
    streamUrl: 'https://www.atv.com.tr/canli-yayin',
    websiteUrl: 'https://www.atv.com.tr',
    category: Category.GENERAL,
    description: 'Dizi ve eğlencenin adresi.'
  },

  {
    id: 'kanald',
    name: 'Kanal D',
    logo: require('../assets/logolar/kanald.png'),
    streamUrl: 'https://www.kanald.com.tr/canli-yayin',
    websiteUrl: 'https://www.kanald.com.tr',
    category: Category.GENERAL,
    description: 'Türkiye\'nin kanalında sevilen diziler ve programlar.'
  },
  {
    id: 'dream-turk',
    name: 'Dream Türk',
    logo: require('../assets/logolar/dreamturk.jpg'),
    streamUrl: 'https://www.dreamturk.com.tr/canli-yayin-izle',
    websiteUrl: 'https://www.dreamturk.com.tr',
    category: Category.MUSIC,
    description: 'En iyi Türkçe müzik klipleri ve programları.'
  },
  {
    id: 'trt-muzik',
    name: 'TRT Müzik',
    logo: require('../assets/logolar/trtmuzik.png'),
    streamUrl: 'https://www.tabii.com/tr/watch/live/trtmuzik?trackId=150033',
    websiteUrl: 'https://www.trtmuzik.net.tr',
    category: Category.MUSIC,
    description: 'TRT Müzik canlı yayın - Nostalji ve güncel müzik.'
  },
{
  id: 'htspor',
  name: 'HT Spor',
  logo: require('../assets/logolar/htspor.webp'),
  streamUrl: 'https://www.youtube.com/embed/ih2KAtA50I4',
  websiteUrl: 'https://www.haberturk.com/htspor',
  category: Category.SPORTS,
  description: 'HT Spor canlı yayın.'
},
{
  id: 'flashhaber',
  name: 'Flash Haber',
  logo: require('../assets/logolar/flashhaber.jpeg'),
  streamUrl: 'https://www.youtube.com/embed/5BN4UOUVOFw',
  websiteUrl: 'https://www.flashhaber.com.tr',
  category: Category.NEWS,
  description: 'Flash Haber canlı yayın.'
}
,

// --- KANALLAR ---
  {
    id: 'tgrteu',
    name: 'TGRT EU',
    logo: require('../assets/logolar/tgrteu.png'), // Örnek logo yolu
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=12402&mobile=0',
    websiteUrl: 'https://www.tgrteu.com',
    category: Category.GENERAL,
    description: 'TGRT EU canlı yayın.'
  },

  
  {
    id: 'trtturk',
    name: 'TRT Türk',
    logo: require('../assets/logolar/trtturk.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=11186&mobile=0',
    websiteUrl: 'https://www.trtturk.com.tr',
    category: Category.GENERAL,
    description: 'TRT Türk canlı yayın.'
  },
  {
    id: 'showmax',
    name: 'Show Max',
    logo: require('../assets/logolar/showmax.png'),
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=12646&mobile=0',
    websiteUrl: 'https://www.showmax.com.tr',
    category: Category.ENTERTAINMENT,
    description: 'Show Max canlı yayın.'
  },
  {
    id: 'tv4',
    name: 'TV4',
    logo: require('../assets/logolar/tv4.webp'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=12018&mobile=0',
    websiteUrl: 'https://www.tv4.com.tr',
    category: Category.ENTERTAINMENT,
    description: 'TV4 canlı yayın.'
  },
  {
    id: 'cartoonnetwork',
    name: 'Cartoon Network',
    logo: require('../assets/logolar/cartoonnetwork.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=11233&mobile=0',
    websiteUrl: 'https://www.cartoonnetwork.com.tr',
    category: Category.KIDS,
    description: 'En sevilen çizgi filmler.'
  },
  {
    id: 'trtcocuk',
    name: 'TRT Çocuk',
    logo: require('../assets/logolar/trtcocuk.png'),
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=86&mobile=0',
    websiteUrl: 'https://www.trtcocuk.net.tr',
    category: Category.KIDS,
    description: 'TRT Çocuk canlı yayın.'
  },
  {
    id: 'trtbelgesel',
    name: 'TRT Belgesel',
    logo: require('../assets/logolar/trtbelgesel.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=11106&mobile=0',
    websiteUrl: 'https://www.trtbelgesel.com.tr',
    category: Category.DOC,
    description: 'TRT Belgesel canlı yayın.'
  },
  {
    id: 'dmax',
    name: 'DMAX',
    logo: require('../assets/logolar/dmax.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=12979&mobile=0',
    websiteUrl: 'https://www.dmax.com.tr',
    category: Category.DOC,
    description: 'DMAX canlı yayın.'
  },
  {
    id: 'tlc',
    name: 'TLC',
    logo: require('../assets/logolar/tlc.png'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=11219&mobile=0',
    websiteUrl: 'https://www.tlctv.com.tr',
    category: Category.ENTERTAINMENT,
    description: 'TLC canlı yayın.'
  },
  {
    id: 'fbtv',
    name: 'FB TV',
    logo: require('../assets/logolar/FENERBAHCE.jpg'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=85&mobile=0',
    websiteUrl: 'https://www.fenerbahce.org/fbtv',
    category: Category.SPORTS,
    description: 'Fenerbahçe TV canlı yayın.'
  },
  {
    id: 'tivibuspor',
    name: 'Tivibu Spor',
    logo: require('../assets/logolar/tivibuspor.jpg'),
    streamUrl: 'https://www.canlitv.tel/player/index.php?id=12843&mobile=0',
    websiteUrl: 'https://www.tivibu.com.tr',
    category: Category.SPORTS,
    description: 'Tivibu Spor canlı yayın.'
  },
  {
    id: 'trtspor',
    name: 'TRT Spor',
    logo: require('../assets/logolar/trtspor.png'),
    streamUrl: 'https://www.canlitv.tel/player1/index.php?id=893&mobile=0',
    websiteUrl: 'https://www.trtspor.com.tr',
    category: Category.SPORTS,
    description: 'TRT Spor canlı yayın.'
  },

  {
    id: 'ulketv',
    name: 'Ülke TV',
    logo: require('../assets/logolar/ulketv.jpg'),
    streamUrl: 'https://www.youtube.com/embed/yIbNbhHaWXU',
    websiteUrl: 'https://www.ulketv.com.tr',
    category: Category.NEWS,
    description: 'Ülke TV canlı yayın.'
  },
  {
    id: 'beinsportshaber',
    name: 'beIN SPORTS HABER',
    logo: require('../assets/logolar/beinhaber.jpg'),
    streamUrl: 'https://www.youtube.com/embed/9xVXWLwT0vA',
    websiteUrl: 'https://beinsports.com.tr',
    category: Category.SPORTS,
    description: 'beIN SPORTS Haber canlı yayın.'
  },
  {
    id: 'tgrtbelgesel',
    name: 'TGRT Belgesel',
    logo: require('../assets/logolar/tgrtbelgesel.png'),
    streamUrl: 'https://www.youtube.com/embed/j9iJW9c04j4',
    websiteUrl: 'https://www.tgrtbelgesel.com.tr',
    category: Category.DOC,
    description: 'TGRT Belgesel canlı yayın.'
  },

  {
    id: 'a2tv',
    name: 'a2',
    logo: require('../assets/logolar/a2.webp'),
    streamUrl: 'https://www.atv.com.tr/a2tv/canli-yayin',
    websiteUrl: 'https://www.atv.com.tr/a2tv/canli-yayin',
    category: Category.ENTERTAINMENT,
    description: 'Efsane dizilerin adresi a2.'
  },
  {
    id: 'tv2',
    name: 'tv2',
    logo: require('../assets/logolar/tv2.jpeg'),
    streamUrl: 'https://www.tv2.com.tr/canli-yayin',
    websiteUrl: 'https://www.tv2.com.tr/canli-yayin',
    category: Category.ENTERTAINMENT,
    description: 'Kelime Oyunu ve popüler diziler tv2\'de.'
  },

  {
    id: 'powerturk-tv',
    name: 'Power Türk',
    logo: require('../assets/logolar/powerTurk.png'),
    streamUrl: 'https://livetv.powerapp.com.tr/powerturkTV/powerturkhd.smil/playlist.m3u8',
    websiteUrl: 'https://www.powerapp.com.tr',
    category: Category.MUSIC,
    description: 'En iyi Türkçe pop müzik klipleri.'
  },
  {
    id: 'powerturk-akustik',
    name: 'Power Türk Akustik',
    logo: require('../assets/logolar/powerTurk.png'), // Akustik özel logosu varsa değiştirilebilir
    streamUrl: 'https://livetv.powerapp.com.tr/pturkakustik/akustik.smil/playlist.m3u8',
    websiteUrl: 'https://www.powerapp.com.tr',
    category: Category.MUSIC,
    description: 'En sevilen şarkıların akustik performansları.'
  },
  {
    id: 'powerturk-slow',
    name: 'Power Türk Slow',
    logo: require('../assets/logolar/powerTurk.png'),
    streamUrl: 'https://livetv.powerapp.com.tr/pturkslow/slow.smil/playlist.m3u8',
    websiteUrl: 'https://www.powerapp.com.tr',
    category: Category.MUSIC,
    description: 'Türkçe müziğin en duygusal slow şarkıları.'
  },
  {
    id: 'powerturk-taptaze',
    name: 'Power Türk Taptaze',
    logo: require('../assets/logolar/powerTurk.png'),
    streamUrl: 'https://livetv.powerapp.com.tr/pturktaptaze/taptaze.smil/playlist.m3u8',
    websiteUrl: 'https://www.powerapp.com.tr',
    category: Category.MUSIC,
    description: 'En yeni çıkan Türkçe klipler ilk burada.'
  },
  {
    id: 'power-tv',
    name: 'Power TV',
    logo: require('../assets/logolar/powertv.png'),
    streamUrl: 'https://livetv.powerapp.com.tr/powerTV/powerhd.smil/playlist.m3u8',
    websiteUrl: 'https://www.powerapp.com.tr',
    category: Category.MUSIC,
    description: 'Dünya listelerinden en hit yabancı müzik klipleri.'
  },



  {
    id: 'nowtv',
    name: 'NOW TV',
    logo: require('../assets/logolar/now.png'),
    streamUrl: 'https://www.nowtv.com.tr/canli-yayin',
    websiteUrl: 'https://www.nowtv.com.tr',
    category: Category.GENERAL,
    description: 'En sevilen diziler ve güncel haberler NOW TV\'de.'
  },

  // --- PROGRAMLAR (Kategori olarak DRAMA veya ENTERTAINMENT kullanabilirsin) ---
  {
    id: 'kv-pusu',
    name: 'Kurtlar Vadisi Pusu',
    logo: require('../assets/logolar/dizi/kurtlarvadisipusu.jpg'),
    streamUrl: 'https://www.youtube.com/embed/OTBmnHGTG1M',
    websiteUrl: 'https://www.youtube.com/@KurtlarVadisiPusu',
    category: Category.DRAMA,
    description: 'Kurtlar Vadisi Pusu 7/24 canlı yayın.'
  },
  {
    id: 'tom-jerry',
    name: 'Tom ve Jerry',
    logo: require('../assets/logolar/dizi/tomvejerry.jpg'),
    streamUrl: 'https://www.youtube.com/embed/400k2SKoeh4',
    websiteUrl: 'https://www.youtube.com/@WarnerClassics',
    category: Category.KIDS,
    description: 'Tom and Jerry Golden Era Live Stream.'
  },
  {
    id: 'kurulus-osman',
    name: 'Kuruluş Osman',
    logo: require('../assets/logolar/dizi/kurulus.webp'),
    streamUrl: 'https://www.youtube.com/embed/PobdnBU-QQE',
    websiteUrl: 'https://www.atv.com.tr/kurulus-osman',
    category: Category.DRAMA,
    description: 'Kuruluş Osman 7/24 canlı yayın.'
  },
  {
    id: 'zkfo',
    name: 'Zengin Kız Fakir Oğlan',
    logo: require('../assets/logolar/dizi/zenginfakir.jpg'),
    streamUrl: 'https://www.youtube.com/embed/3kTcvGWaO3Q',
    websiteUrl: 'https://www.tr1.com.tr',
    category: Category.ENTERTAINMENT,
    description: 'Zengin Kız Fakir Oğlan tüm bölümler.'
  },
  {
    id: 'seksenler',
    name: 'Seksenler',
    logo: require('../assets/logolar/dizi/seksenler.webp'),
    streamUrl: 'https://www.youtube.com/embed/qGYlF1MiMxw',
    websiteUrl: 'https://www.trt1.com.tr/diziler/seksenler',
    category: Category.ENTERTAINMENT,
    description: 'Seksenler tüm bölümler canlı yayın.'
  },
  {
    id: 'arzu-film',
    name: 'Yeşilçam (Arzu Film)',
    logo: require('../assets/logolar/dizi/arzufilm.jpg'),
    streamUrl: 'https://www.youtube.com/embed/Z5ZfND5rfJM',
    websiteUrl: 'https://www.youtube.com/@ArzuFilm',
    category: Category.ENTERTAINMENT,
    description: 'Yeşilçam filmleri canlı yayını.'
  },
  {
    id: 'edho',
    name: 'Eşkıya Dünyaya Hükümdar Olmaz',
    logo: require('../assets/logolar/dizi/edho.jpg'),
    streamUrl: 'https://www.youtube.com/embed/F0yeYa-SSDc',
    websiteUrl: 'https://www.atv.com.tr/eskiya-dunyaya-hukumdar-olmaz',
    category: Category.DRAMA,
    description: 'EDHO tüm bölümler canlı yayın.'
  },
  {
    id: 'alemin-kirali',
    name: 'Alemin Kıralı',
    logo: require('../assets/logolar/dizi/aleminkirali.jpg'),
    streamUrl: 'https://www.youtube.com/embed/avDRwKKjeSI',
    websiteUrl: 'https://www.atv.com.tr/alemin-kirali',
    category: Category.ENTERTAINMENT,
    description: 'Alemin Kıralı canlı yayın.'
  },
  {
    id: 'kv-klasik',
    name: 'Kurtlar Vadisi (Klasik)',
    logo: require('../assets/logolar/dizi/kurtlarvadisi.jpg'),
    streamUrl: 'https://www.youtube.com/embed/NzbEHkjHn6g',
    websiteUrl: 'https://www.youtube.com/@KurtlarVadisi',
    category: Category.DRAMA,
    description: 'Kurtlar Vadisi efsanesi 7/24.'
  },
  {
    id: 'yedi-numara',
    name: 'Yedi Numara',
    logo: require('../assets/logolar/dizi/yedinumara.jpg'),
    streamUrl: 'https://www.youtube.com/embed/rS5dHYQsSxs',
    websiteUrl: 'https://www.trt1.com.tr/arsiv/yedi-numara',
    category: Category.ENTERTAINMENT,
    description: 'Yedi Numara tüm bölümler.'
  },
  {
    id: 'sakarya-firat',
    name: 'Sakarya Fırat',
    logo: require('../assets/logolar/dizi/sakaryafirat.jpg'),
    streamUrl: 'https://www.youtube.com/embed/LrXSGDCnmnQ',
    websiteUrl: 'https://www.trt1.com.tr/arsiv/sakarya-firat',
    category: Category.DRAMA,
    description: 'Sakarya Fırat tüm bölümler.'
  },
  {
    id: 'kemal-sunal',
    name: 'Kemal Sunal Filmleri',
    logo: require('../assets/logolar/dizi/KemalSunal.jpg'),
    streamUrl: 'https://www.youtube.com/embed/_pRHXDSK8sA',
    websiteUrl: 'https://www.youtube.com',
    category: Category.ENTERTAINMENT,
    description: 'Kemal Sunal sahneleri ve filmleri.'
  },
  {
    id: 'leyla-ile-mecnun',
    name: 'Leyla ile Mecnun',
    logo: require('../assets/logolar/dizi/leylailemecnun.jpg'),
    streamUrl: 'https://www.youtube.com/embed/3nlND4audLg',
    websiteUrl: 'https://www.trt1.com.tr/arsiv/leyla-ile-mecnun',
    category: Category.ENTERTAINMENT,
    description: 'Leyla ile Mecnun tüm bölümler.'
  },
  // --- DİZİLER & PROGRAMLAR ---
  {
    id: 'emret-komutanim',
    name: 'Emret Komutanım',
    logo: require('../assets/logolar/dizi/emretkomutanim.jpg'),
    streamUrl: 'https://www.youtube.com/embed/dly2P8wDvzc',
    websiteUrl: 'https://www.youtube.com/@EmretKomutanim',
    category: Category.DRAMA,
    description: 'Emret Komutanım dizisi 7/24 canlı yayını.'
  },
  {
    id: 'tasacak-bu-deniz',
    name: 'Taşacak Bu Deniz',
    logo: require('../assets/logolar/dizi/tasacakbudeniz.jpg'),
    streamUrl: 'https://www.youtube.com/embed/_xrjYfDRbxg',
    websiteUrl: 'https://www.youtube.com',
    category: Category.DRAMA,
    description: 'Tüm bölümler canlı yayın.'
  },
  {
    id: 'aski-memnu',
    name: 'Aşk-ı Memnu',
    logo: require('../assets/logolar/dizi/askimemnu.jpg'),
    streamUrl: 'https://www.youtube.com/embed/JpP13Wp1ke0',
    websiteUrl: 'https://www.kanald.com.tr/ask-i-memnu',
    category: Category.DRAMA,
    description: 'Aşk-ı Memnu efsanesi 7/24.'
  },
  {
    id: 'sihirli-annem',
    name: 'Sihirli Annem',
    logo: require('../assets/logolar/dizi/sihirliannem.jpg'),
    streamUrl: 'https://www.youtube.com/embed/swZASlT7HUY',
    websiteUrl: 'https://www.kanald.com.tr/sihirli-annem',
    category: Category.KIDS,
    description: 'Sihirli Annem canlı yayın.'
  },
  {
    id: 'cennet-mahallesi',
    name: 'Cennet Mahallesi',
    logo: require('../assets/logolar/dizi/cennetmahallesi.jpg'),
    streamUrl: 'https://www.youtube.com/embed/lf1NxAexRAE',
    websiteUrl: 'https://www.showtv.com.tr/dizi/tanitim/cennet-mahallesi/919',
    category: Category.ENTERTAINMENT,
    description: 'Cennet Mahallesi full bölümler.'
  },
  {
    id: 'selena',
    name: 'Selena',
    logo: require('../assets/logolar/dizi/selena.jpg'),
    streamUrl: 'https://www.youtube.com/embed/1lyLi6l74fs',
    websiteUrl: 'https://www.atv.com.tr/selena',
    category: Category.KIDS,
    description: 'Selena canlı yayın.'
  },
  {
    id: 'medcezir',
    name: 'Medcezir',
    logo: require('../assets/logolar/dizi/medcezir.jpg'),
    streamUrl: 'https://www.youtube.com/embed/xmKWKANmieA',
    websiteUrl: 'https://www.startv.com.tr/dizi/medcezir',
    category: Category.DRAMA,
    description: 'Medcezir tüm bölümler 7/24.'
  },
  {
    id: 'yaprak-dokumu',
    name: 'Yaprak Dökümü',
    logo: require('../assets/logolar/dizi/yaprakdokumu.jpg'),
    streamUrl: 'https://www.youtube.com/embed/crwxJBQKWj4',
    websiteUrl: 'https://www.kanald.com.tr/yaprak-dokumu',
    category: Category.DRAMA,
    description: 'Yaprak Dökümü canlı yayın.'
  },
  {
    id: 'cicek-taksi',
    name: 'Çiçek Taksi',
    logo: require('../assets/logolar/dizi/cicektaksi.jpg'),
    streamUrl: 'https://www.youtube.com/embed/h7AQN7Z3Zmg',
    websiteUrl: 'https://www.trt1.com.tr/arsiv/cicek-taksi',
    category: Category.ENTERTAINMENT,
    description: 'Çiçek Taksi tüm bölümler.'
  },
  {
    id: 'adanali',
    name: 'Adanalı',
    logo: require('../assets/logolar/dizi/adanali.jpg'),
    streamUrl: 'https://www.youtube.com/embed/sF1AgroEr60',
    websiteUrl: 'https://www.atv.com.tr/adanali',
    category: Category.DRAMA,
    description: 'Adanalı dizisi canlı izle.'
  },
  {
    id: 'avrupa-yakasi',
    name: 'Avrupa Yakası',
    logo: require('../assets/logolar/dizi/avrupayakasi.jpg'),
    streamUrl: 'https://www.youtube.com/embed/NGsjOrzwjZk',
    websiteUrl: 'https://www.atv.com.tr/avrupa-yakasi',
    category: Category.ENTERTAINMENT,
    description: 'Avrupa Yakası 7/24 canlı yayın.'
  },
  {
    id: 'bizimkiler',
    name: 'Bizimkiler',
    logo: require('../assets/logolar/dizi/bizimkiler.png'),
    streamUrl: 'https://www.youtube.com/embed/jvC6-s5exnI',
    websiteUrl: 'https://www.trt1.com.tr/arsiv/bizimkiler',
    category: Category.ENTERTAINMENT,
    description: 'TRT Nostalji: Bizimkiler.'
  },
  {
    id: 'yesil-deniz',
    name: 'Yeşil Deniz',
    logo: require('../assets/logolar/dizi/yesildeniz.jpg'),
    streamUrl: 'https://www.youtube.com/embed/OpbZ8q_hWLU',
    websiteUrl: 'https://www.trt1.com.tr/diziler/yesil-deniz',
    category: Category.ENTERTAINMENT,
    description: 'Yeşil Deniz tüm bölümler.'
  },
  {
    id: 'yalan-dunya',
    name: 'Yalan Dünya',
    logo: require('../assets/logolar/dizi/yalandunya.jpg'),
    streamUrl: 'https://www.youtube.com/embed/EkI4P-gPeRc',
    websiteUrl: 'https://www.kanald.com.tr/yalan-dunya',
    category: Category.ENTERTAINMENT,
    description: 'Yalan Dünya canlı izle.'
  },
  {
    id: 'bz-cukurova',
    name: 'Bir Zamanlar Çukurova',
    logo: require('../assets/logolar/dizi/birzamanlarcukurova.jpg'),
    streamUrl: 'https://www.youtube.com/embed/yq2QNxzcUUo',
    websiteUrl: 'https://www.atv.com.tr/bir-zamanlar-cukurova',
    category: Category.DRAMA,
    description: 'Çukurova efsanesi canlı.'
  },
  {
    id: 'kizilcik-serbeti',
    name: 'Kızılcık Şerbeti',
    logo: require('../assets/logolar/dizi/kizilcikserbeti.jpg'),
    streamUrl: 'https://www.youtube.com/embed/QXTh9Vqzc18',
    websiteUrl: 'https://www.showtv.com.tr/dizi/tanitim/kizilcik-serbeti/2875',
    category: Category.DRAMA,
    description: 'Kızılcık Şerbeti güncel bölümler.'
  },
  {
    id: 'cgh2',
    name: 'Çok Güzel Hareketler 2',
    logo: require('../assets/logolar/dizi/cghb2.jpg'),
    streamUrl: 'https://www.youtube.com/embed/gk-NicxMLjY',
    websiteUrl: 'https://www.kanald.com.tr/cok-guzel-hareketler-2',
    category: Category.ENTERTAINMENT,
    description: 'BKM Mutfak canlı yayın.'
  },
  {
    id: 'soz',
    name: 'Söz',
    logo: require('../assets/logolar/dizi/soz.jpg'),
    streamUrl: 'https://www.youtube.com/embed/Gne9UZesc8o',
    websiteUrl: 'https://www.startv.com.tr/dizi/soz',
    category: Category.DRAMA,
    description: 'Söz tüm bölümler.'
  },
  {
    id: 'kardeslerim',
    name: 'Kardeşlerim',
    logo: require('../assets/logolar/dizi/kardeslerim.jpg'),
    streamUrl: 'https://www.youtube.com/embed/-vVs9H5Qj6w',
    websiteUrl: 'https://www.atv.com.tr/kardeslerim',
    category: Category.DRAMA,
    description: 'Kardeşlerim canlı izle.'
  },
  {
    id: 'muhtesem-yuzyil',
    name: 'Muhteşem Yüzyıl',
    logo: require('../assets/logolar/dizi/muhtesemyuzyil.jpg'),
    streamUrl: 'https://www.youtube.com/embed/Z02dsrlBMmE',
    websiteUrl: 'https://www.startv.com.tr/dizi/muhtesem-yuzyil',
    category: Category.DRAMA,
    description: 'Muhteşem Yüzyıl 7/24.'
  },
  {
    id: 'saban-filmleri',
    name: 'Şaban Filmleri',
    logo: require('../assets/logolar/dizi/KemalSunal.jpg'),
    streamUrl: 'https://www.youtube.com/embed/pdyq7lixkPI',
    websiteUrl: 'https://www.youtube.com',
    category: Category.ENTERTAINMENT,
    description: 'En iyi Şaban filmleri 7/24.'
  },
  {
    id: 'yali-capkini',
    name: 'Yalı Çapkını',
    logo: require('../assets/logolar/dizi/yalicapkini.jpg'),
    streamUrl: 'https://www.youtube.com/embed/cIU3WEb-Eiw',
    websiteUrl: 'https://www.startv.com.tr/dizi/yali-capkini',
    category: Category.DRAMA,
    description: 'Yalı Çapkını tüm bölümler.'
  },
  {
    id: 'dirilis-ertugrul',
    name: 'Diriliş Ertuğrul',
    logo: require('../assets/logolar/dizi/dirilis.jpg'),
    streamUrl: 'https://www.youtube.com/embed/GOCHAfe2ZQ8',
    websiteUrl: 'https://www.trt1.com.tr/diziler/dirilis-ertugrul',
    category: Category.DRAMA,
    description: 'Diriliş Ertuğrul 7/24.'
  },
  {
    id: 'gonul-dagi',
    name: 'Gönül Dağı',
    logo: require('../assets/logolar/dizi/gonuldagi.jpg'),
    streamUrl: 'https://www.youtube.com/embed/DT2M4h17lGM',
    websiteUrl: 'https://www.trt1.com.tr/diziler/gonul-dagi',
    category: Category.DRAMA,
    description: 'Gönül Dağı tüm bölümler.'
  },
  {
    id: 'cocuklar-duymasin',
    name: 'Çocuklar Duymasın',
    logo: require('../assets/logolar/dizi/cocuklarduymasin.jpg'),
    streamUrl: 'https://www.youtube.com/embed/kWAJPqSWW50',
    websiteUrl: 'https://www.kanald.com.tr/cocuklar-duymasin',
    category: Category.ENTERTAINMENT,
    description: 'Çocuklar Duymasın canlı yayın.'
  },

  // --- YENİ ÇOCUK VE DİZİ İÇERİKLERİ ---
  {
    id: 'abi-dizi',
    name: 'A.B.İ.',
    logo: require('../assets/logolar/dizi/abi.jpg'), // Uygun bir logo ile değiştirilebilir
    streamUrl: 'https://www.youtube.com/embed/jhEx9jk3wuc',
    websiteUrl: 'https://www.youtube.com',
    category: Category.DRAMA,
    description: 'A.B.İ. canlı yayını.'
  },
  {
    id: 'dinoster',
    name: 'Dinoster',
    logo: require('../assets/logolar/dizi/minikago.jpg'), 
    streamUrl: 'https://www.youtube.com/embed/sg8pa5eGAFg',
    websiteUrl: 'https://www.youtube.com',
    category: Category.KIDS,
    description: 'Dinoster: Macera ve aksiyon dolu bölümler.'
  },
  {
    id: 'kaplan-daniel',
    name: 'Kaplan Daniel',
    logo: require('../assets/logolar/dizi/minikacocuk.jpg'),
    streamUrl: 'https://www.youtube.com/embed/i_3-bMkaqUQ',
    websiteUrl: 'https://www.youtube.com',
    category: Category.KIDS,
    description: 'Eğitici canlı yayın: Duygular ve paylaşmak.'
  },
  {
    id: 'kratt-kardesler',
    name: 'Kratt Kardeşler',
    logo: require('../assets/logolar/dizi/minika.jpg'),
    streamUrl: 'https://www.youtube.com/embed/DhXS1G0qlk0',
    websiteUrl: 'https://www.youtube.com',
    category: Category.KIDS,
    description: 'Hayvanları tanıyalım, doğayı keşfedelim.'
  },
  {
    id: 'kedicikler',
    name: 'Kedicikler',
    logo: require('../assets/logolar/dizi/minikago.jpg'),
    streamUrl: 'https://www.youtube.com/embed/B4bZGyQC128',
    websiteUrl: 'https://www.youtube.com',
    category: Category.KIDS,
    description: 'Kediciklerle eğlence dolu canlı yayın.'
  },
  {
    id: 'istanbul-muhafizlari',
    name: 'İstanbul Muhafızları',
    logo: require('../assets/logolar/dizi/istanbulmuhafiz.jpg'),
    streamUrl: 'https://www.youtube.com/embed/kjFVicM7nLo',
    websiteUrl: 'https://www.trtcocuk.net.tr',
    category: Category.KIDS,
    description: '24 saat kesintisiz İstanbul Muhafızları.'
  },
  {
    id: 'neseli-dunyam',
    name: 'Neşeli Dünyam',
    logo: require('../assets/logolar/dizi/neselidunyam.jpg'),
    streamUrl: 'https://www.youtube.com/embed/XZ1LjHefMYw',
    websiteUrl: 'https://www.youtube.com',
    category: Category.KIDS,
    description: '24 saat canlı çizgi film keyfi.'
  }

];
