import { SCENE_SURFACES } from '../components/zen/sceneSurfaces'
import type { FC } from 'react'
import '../components/zen/theme-scenes.css'
import '../components/zen/nature-scenes.css'
import '../components/zen/seasonal-scenes.css'
import { WindowTheme, WindowPreview } from '../components/zen/WindowTheme'
import { ContoursTheme, ContoursPreview } from '../components/zen/ContoursTheme'
import { MoonTheme, MoonPreview } from '../components/zen/MoonTheme'
import { WavesTheme, WavesPreview } from '../components/zen/WavesTheme'
import { MistTheme, MistPreview } from '../components/zen/MistTheme'
import { ConstellationTheme, ConstellationPreview } from '../components/zen/ConstellationTheme'
import { PaperTheme } from '../components/zen/PaperTheme'
import { RipplesTheme, RipplesPreview } from '../components/zen/RipplesTheme'
import { MountainsTheme, MountainsPreview } from '../components/zen/MountainsTheme'
import { BambooTheme, BambooPreview } from '../components/zen/BambooTheme'
import { OceanTheme, OceanPreview } from '../components/zen/OceanTheme'
import { RainbowTheme, RainbowPreview } from '../components/zen/RainbowTheme'
import { SolarTheme, SolarPreview } from '../components/zen/SolarTheme'
import { SnowTheme, SnowPreview } from '../components/zen/SnowTheme'
import { FirefliesTheme, FirefliesPreview } from '../components/zen/FirefliesTheme'
import { MapleTheme, MaplePreview } from '../components/zen/MapleTheme'
import { SakuraTheme, SakuraPreview } from '../components/zen/SakuraTheme'

import { CampfireTheme, CampfirePreview } from '../components/zen/CampfireTheme'

export const RANDOM_THEME_HISTORY_KEY = 'zen-random-theme-history'
/** How many recent random picks a new Random tab avoids repeating. */
export const RANDOM_THEME_HISTORY_SIZE = 5

/** Recently picked Random themes, newest first. */
export function readRandomThemeHistory(): string[] {
  try {
    const raw = localStorage.getItem(RANDOM_THEME_HISTORY_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

/** A uniform pick from every theme missing from the recent history, so
 *  consecutive Random tabs stop repeating the same backdrop. */
export function pickRandomThemeId(history: string[], random: () => number = Math.random): string {
  const candidates = ZEN_THEMES.filter((theme) => !history.includes(theme.id))
  const pool = candidates.length > 0 ? candidates : ZEN_THEMES
  return pool[Math.floor(random() * pool.length)].id
}

/** Record a Random pick, keeping only the most recent few. */
export function recordRandomTheme(id: string): void {
  try {
    const history = readRandomThemeHistory()
    localStorage.setItem(RANDOM_THEME_HISTORY_KEY, JSON.stringify([id, ...history.filter((entry) => entry !== id)].slice(0, RANDOM_THEME_HISTORY_SIZE)))
  } catch { /* Variety is a nicety, not a guarantee. */ }
}

export interface ZenTheme {
  id: string
  name: string
  surface: string
  swatch?: string
  Preview?: FC
  Backdrop: FC
  dark?: boolean
}

export const ZEN_THEMES: ZenTheme[] = [
  { id: 'window', name: 'Dapple', surface: 'linear-gradient(145deg, #e8e7ec 0%, #dfdee6 100%)', Preview: WindowPreview, Backdrop: WindowTheme },
  {
    id: 'waves',
    name: 'Waves',
    surface: 'linear-gradient(180deg, #eef6f3 0%, #e9f2ee 55%, #e3eee9 100%)',
    Preview: WavesPreview,
    Backdrop: WavesTheme,
  },
  {
    id: 'contours',
    name: 'Contours',
    surface: 'linear-gradient(180deg, #f4eee1 0%, #ebe3d1 100%)',
    Preview: ContoursPreview,
    Backdrop: ContoursTheme,
  },
  {
    id: 'paper',
    name: 'Paper',
    surface: '#f6efe0',
    swatch: '#eee4cc',
    Backdrop: PaperTheme,
  },
  {
    id: 'mist',
    name: 'Mist',
    surface: SCENE_SURFACES.mist,
    Preview: MistPreview,
    Backdrop: MistTheme,
  },
  {
    id: 'solar',
    name: 'Solar',
    surface: 'linear-gradient(180deg, #c2dcef 0%, #f4f6ee 72%, #e6ecdf 100%)',
    Preview: SolarPreview,
    Backdrop: SolarTheme,
  },
  {
    id: 'rainbow',
    name: 'After rain',
    surface: SCENE_SURFACES.rainbow,
    Preview: RainbowPreview,
    Backdrop: RainbowTheme,
  },
  {
    id: 'ripples',
    name: 'Ripples',
    surface: SCENE_SURFACES.ripples,
    Preview: RipplesPreview,
    Backdrop: RipplesTheme,
  },
  {
    id: 'ocean',
    name: 'Ocean',
    surface: SCENE_SURFACES.ocean,
    Preview: OceanPreview,
    Backdrop: OceanTheme,
  },
  {
    id: 'mountains',
    name: 'Mountains',
    surface: 'linear-gradient(180deg, #f6e9d4 0%, #e9e1cd 100%)',
    Preview: MountainsPreview,
    Backdrop: MountainsTheme,
  },
  {
    id: 'bamboo',
    name: 'Bamboo',
    surface: SCENE_SURFACES.bamboo,
    Preview: BambooPreview,
    Backdrop: BambooTheme,
  },
  {
    id: 'sakura',
    name: 'Sakura',
    surface: SCENE_SURFACES.sakura,
    Preview: SakuraPreview,
    Backdrop: SakuraTheme,
  },
  {
    id: 'maple',
    name: 'Maple',
    surface: SCENE_SURFACES.maple,
    Preview: MaplePreview,
    Backdrop: MapleTheme,
  },
  {
    id: 'snow',
    name: 'Snow',
    surface: 'linear-gradient(180deg, #e8edf1 0%, #eef1f3 100%)',
    Preview: SnowPreview,
    Backdrop: SnowTheme,
  },
  {
    id: 'moon',
    name: 'Moon',
    surface: 'linear-gradient(180deg, #0b111d 0%, #131b2c 52%, #0e1523 66%)',
    Preview: MoonPreview,
    Backdrop: MoonTheme,
    dark: true,
  },
  {
    id: 'constellation',
    name: 'Stars',
    surface: 'linear-gradient(180deg, #0e1320 0%, #1b2236 50%, #161a28 100%)',
    Preview: ConstellationPreview,
    Backdrop: ConstellationTheme,
    dark: true,
  },
  {
    id: 'fireflies',
    name: 'Fireflies',
    surface: 'linear-gradient(180deg, #0d1a15 0%, #14251c 55%, #0a1410 100%)',
    Preview: FirefliesPreview,
    Backdrop: FirefliesTheme,
    dark: true,
  },
  {
    id: 'campfire',
    name: 'Campfire',
    surface: SCENE_SURFACES.campfire,
    Preview: CampfirePreview,
    Backdrop: CampfireTheme,
    dark: true,
  },
]
