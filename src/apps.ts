import type { ImageMetadata } from 'astro'
import vellum from './assets/vellum.jpg'
import daiminchiri from './assets/daiminchiri.jpg'
import suikeichuzu from './assets/suikeichuzu.jpg'
import epidemic from './assets/epidemic.png'

export type Lang = 'ja' | 'en'
type Text = Record<Lang, string>

export interface App {
  /** Where the card leads, per language. */
  href: Text
  title: Text
  body: Text
  image: ImageMetadata
  /** CSS object-position: which part of the image the 16:9 crop keeps. */
  position?: string
  /** Set when the English version still has Japanese text. */
  partlyJa?: boolean
}

// To add an application, add one entry here and its image in src/assets/.
export const apps: App[] = [
  {
    href: { ja: '/app/vellum/ja/', en: '/app/vellum/en/' },
    title: { ja: 'ヴェラム文書総合データベース', en: 'Vellum Contract Document Database (VCDD)' },
    body: {
      ja: '東洋文庫が所蔵する16〜19世紀モロッコのヴェラム（皮紙）契約文書15点について、アラビア語校訂テキスト、英文解題、注釈、参考文献を関連づけたデータベースです。',
      en: 'Fifteen vellum contract documents from Morocco, sixteenth to nineteenth centuries, held by the Toyo Bunko. Links the Arabic texts with English descriptions, photographs and diagrams.',
    },
    image: vellum,
    position: '50% 30%',
  },
  {
    href: { ja: '/app/suikeichuzu/', en: '/app/suikeichuzu/en/' },
    title: { ja: '水経注図データベース', en: 'Suijing Zhu Map Database' },
    body: {
      ja: '東洋文庫が所蔵する水経注図の画像を公開し、図中の地名や記述を検索できるデータベースです。',
      en: 'Images of the Suijing Zhu maps (Suikeichuzu) held by the Toyo Bunko, with a search of the place names and notes written on them.',
    },
    image: suikeichuzu,
  },
  {
    href: { ja: '/app/daiminchiri/', en: '/app/daiminchiri/en/' },
    title: { ja: '大明地理之図データベース', en: 'Map of Great Ming Geography Database' },
    body: {
      ja: '東洋文庫が所蔵する大明地理之図の画像を公開し、図に書き込まれた地名等の情報（全3,897件）を検索できるデータベースです。',
      en: 'Images of the Daimin Chiri no Zu, a map of Ming China held by the Toyo Bunko, with a search of the 3,897 place names and notes written on it.',
    },
    image: daiminchiri,
    position: '50% 35%',
    partlyJa: true,
  },
  {
    href: { ja: '/app/epidemic/ja/', en: '/app/epidemic/en/' },
    title: { ja: '疫病年表データベース', en: 'Epidemic Chronology Database' },
    body: {
      ja: '19世紀末〜20世紀初の中国における感染症流行のデータベースです。Medical Reports（海関医報）の記録を年表と地図で閲覧できます。',
      en: 'Epidemic outbreaks in China in the late nineteenth and early twentieth centuries, drawn from the Medical Reports of the Chinese Maritime Customs Service and shown by date and on a map.',
    },
    image: epidemic,
  },
]
