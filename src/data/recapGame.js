import { ALBUMS } from './albums.js'

const findAlbum = (id, fallbackIndex = 0) =>
  ALBUMS.find((album) => album.id === id) || ALBUMS[fallbackIndex] || ALBUMS[0]

const toTimelineHighlight = (albumId, fallbackIndex) => {
  const album = findAlbum(albumId, fallbackIndex)
  const firstImage = album.items?.find((item) => item.type === 'image')
  return {
    title: album.title,
    date: album.date,
    fileId: album.coverId || firstImage?.id || '',
    caption: '[Cerita Singkat]',
  }
}

const toFavoritePhoto = (albumId, fallbackIndex, itemIndex = 0) => {
  const album = findAlbum(albumId, fallbackIndex)
  const images = (album.items || []).filter((item) => item.type === 'image')
  const chosen = images[itemIndex] || images[0]
  return {
    fileId: chosen?.id || album.coverId || '',
    title: album.title,
    date: chosen?.date || album.date,
    caption: '[Cerita Singkat]',
  }
}

const pickFeaturedVideo = () => {
  const anniversary = findAlbum('album-35', ALBUMS.length - 1)
  const preferredAlbums = [anniversary, ...ALBUMS]

  for (const album of preferredAlbums) {
    const video = album?.items?.find((item) => item.type === 'video')
    if (video) {
      return {
        fileId: video.id,
        albumTitle: album.title,
        date: video.date || album.date,
        caption: '[Cerita Singkat]',
      }
    }
  }

  return {
    fileId: '',
    albumTitle: anniversary?.title || 'Anniversary',
    date: anniversary?.date || '[Tanggal]',
    caption: '[Cerita Singkat]',
  }
}

export const RECAP_GAME_DATA = {
  title: 'How We Became Us',
  year: '2026',
  subtitle: '[Rentang Waktu 1 Tahun]',
  hubStatus: {
    coupleName: 'OCIL & UNGIL',
    levelLabel: 'LV. SOULBOUND',
    hearts: 3,
    stars: ALBUMS.length,
  },
  players: {
    ocil: {
      key: 'ocil',
      name: 'OCIL',
      playerId: 'P1-OCIL-2026',
      avatar: './assets/chars/ocil.webp',
      role: '[Role OCIL]',
      tagline: '[Cerita Singkat]',
      stats: [
        { label: 'Clinginess', value: 88, note: '[Catatan Singkat]' },
        { label: 'Jealousy', value: 72, note: '[Catatan Singkat]' },
        { label: 'Communication', value: 94, note: '[Catatan Singkat]' },
        { label: 'Patience', value: 85, note: '[Catatan Singkat]' },
        { label: 'Overthinking', value: 78, note: '[Catatan Singkat]' },
      ],
    },
    ungil: {
      key: 'ungil',
      name: 'UNGIL',
      playerId: 'P2-UNGIL-2026',
      avatar: './assets/chars/ungil.webp',
      role: '[Role UNGIL]',
      tagline: '[Cerita Singkat]',
      stats: [
        { label: 'Clinginess', value: 82, note: '[Catatan Singkat]' },
        { label: 'Jealousy', value: 68, note: '[Catatan Singkat]' },
        { label: 'Communication', value: 90, note: '[Catatan Singkat]' },
        { label: 'Patience', value: 92, note: '[Catatan Singkat]' },
        { label: 'Overthinking', value: 74, note: '[Catatan Singkat]' },
      ],
    },
  },
  story: {
    warningTitle: 'Sebelum Memulai Cerita',
    warningText:
      '[Peringatan Singkat — Siapkan hati yang hangat sebelum menelusuri perjalanan satu tahun kita.]',
    forestCaption:
      '[Cerita Singkat — Malam ketika langkah kecil mulai berjalan searah.]',
    vinylTitle: '[Judul Lagu Kenangan]',
    vinylLyrics: [
      '[Baris Lirik 1]',
      '[Baris Lirik 2]',
      '[Baris Lirik 3]',
      '[Baris Lirik 4]',
    ],
    timelinePages: [
      {
        pageTitle: 'Bab I — Awal & Eksplorasi',
        items: [
          toTimelineHighlight('album-01', 0),
          toTimelineHighlight('album-06', 5),
          toTimelineHighlight('album-18', 17),
        ],
      },
      {
        pageTitle: 'Bab II — Tumbuh & Hari Spesial',
        items: [
          toTimelineHighlight('album-29', 28),
          toTimelineHighlight('album-31', 30),
          toTimelineHighlight('album-35', 34),
        ],
      },
    ],
    replayHeadline: 'REPLAY MEMORY',
    replayText:
      '[Cerita Singkat — Setiap momen kecil layak diputar ulang.]',
    featuredVideo: pickFeaturedVideo(),
  },
  missions: {
    targetExp: 10000,
    mainQuests: [
      { id: 'main-1', title: '[Misi Utama 1]', detail: '[Cerita Singkat]', exp: 1200 },
      { id: 'main-2', title: '[Misi Utama 2]', detail: '[Cerita Singkat]', exp: 1200 },
      { id: 'main-3', title: '[Misi Utama 3]', detail: '[Cerita Singkat]', exp: 1200 },
      { id: 'main-4', title: '[Misi Utama 4]', detail: '[Cerita Singkat]', exp: 1200 },
      { id: 'main-5', title: '[Misi Utama 5]', detail: '[Cerita Singkat]', exp: 1200 },
    ],
    sideQuests: [
      { id: 'side-1', title: '[Misi Sampingan 1]', detail: '[Cerita Singkat]', exp: 800 },
      { id: 'side-2', title: '[Misi Sampingan 2]', detail: '[Cerita Singkat]', exp: 800 },
      { id: 'side-3', title: '[Misi Sampingan 3]', detail: '[Cerita Singkat]', exp: 800 },
      { id: 'side-4', title: '[Misi Sampingan 4]', detail: '[Cerita Singkat]', exp: 800 },
      { id: 'side-5', title: '[Misi Sampingan 5]', detail: '[Cerita Singkat]', exp: 800 },
    ],
    unlockReward: {
      badge: 'NEXT STORYLINE UNLOCKED!',
      title: 'Bab 2027 Menanti',
      message:
        '[Pesan Kejutan — Terima kasih sudah menyelesaikan seluruh misi tahun pertama bersama.]',
    },
  },
  secretFolders: [
    {
      id: 'attachment',
      title: 'ATTACHMENT REPORT',
      subtitle: 'Arsip Catatan 01',
      updatedAt: '[Tanggal]',
      body: ['[Paragraf Laporan 1]', '[Paragraf Laporan 2]'],
    },
    {
      id: 'future',
      title: 'FUTURE VERSION',
      subtitle: 'Arsip Rencana 02',
      updatedAt: '[Tanggal]',
      body: ['[Paragraf Harapan 1]', '[Paragraf Harapan 2]'],
    },
    {
      id: 'memories',
      title: 'MY FAVORITE MEMORIES',
      subtitle: 'Kolase Pilihan 03',
      updatedAt: '[Tanggal]',
      photos: [
        toFavoritePhoto('album-02', 1, 0),
        toFavoritePhoto('album-14', 13, 0),
        toFavoritePhoto('album-15', 14, 0),
        toFavoritePhoto('album-28', 27, 0),
        toFavoritePhoto('album-32', 31, 0),
        toFavoritePhoto('album-33', 32, 0),
      ],
    },
  ],
  ending: {
    headline: 'end of CHAPTER',
    subtitle:
      '[Cerita Singkat — Sampai jumpa di bab berikutnya bersama OCIL & UNGIL.]',
  },
}
