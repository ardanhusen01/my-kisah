import { ALBUMS } from './albums.js'

const SPECIAL_MILESTONE_CONFIGS = [
  {
    id: 'valentine',
    order: 1,
    albumId: 'album-31',
    preset: 'valentine',
    palette: {
      primary: '#C97A7E',
      secondary: '#D8A47F',
      glow: '#F7EAE2',
    },
  },
  {
    id: 'my-22-birthday',
    order: 2,
    albumId: 'album-32',
    preset: 'birthday-him',
    palette: {
      primary: '#C87D55',
      secondary: '#D6AD66',
      glow: '#F6EFE2',
    },
  },
  {
    id: 'my-girls-21-birthday',
    order: 3,
    albumId: 'album-33',
    preset: 'birthday-her',
    palette: {
      primary: '#D68C8E',
      secondary: '#E0B680',
      glow: '#FAF2EB',
    },
  },
  {
    id: 'anniversary',
    order: 4,
    albumId: 'album-35',
    preset: 'anniversary',
    palette: {
      primary: '#CFA35A',
      secondary: '#B5654D',
      glow: '#FAF6F0',
    },
  },
]

const specialAlbumsById = new Map(
  ALBUMS.filter((album) => album.isSpecial).map((album) => [album.id, album])
)

export const SPECIAL_DATES = SPECIAL_MILESTONE_CONFIGS.reduce((acc, config) => {
  const album = specialAlbumsById.get(config.albumId)
  if (!album) {
    return acc
  }

  acc.push({
    id: config.id,
    order: config.order,
    albumId: album.id,
    album,
    title: album.title,
    subtitle: album.summary || '[Cerita Singkat]',
    date: album.date,
    location: album.location,
    preset: config.preset,
    palette: config.palette,
  })

  return acc
}, [])
