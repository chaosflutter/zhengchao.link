export type BattleCitySpriteId =
  | 'brick'
  | 'terrain'
  | 'helmet'
  | 'eagle'
  | 'star'
  | 'broken'

export interface BattleCityChannel {
  id: 'writings' | 'topics' | 'projects' | 'about'
  label: string
  href: string
  sprite: BattleCitySpriteId
  description: string
}

export const BATTLE_CITY_CHANNELS: BattleCityChannel[] = [
  {
    id: 'writings',
    label: 'writings',
    href: '/posts',
    sprite: 'brick',
    description:
      '一砖一瓦记录前端工程、编辑器工具链，以及听播客与阅读留下的「余味」。',
  },
  {
    id: 'topics',
    label: 'topics',
    href: '/topics',
    sprite: 'terrain',
    description: '按主题地形图索引所有技术探索与个人思考。',
  },
  {
    id: 'projects',
    label: 'projects',
    href: '/projects',
    sprite: 'star',
    description: '独立开发项目、工具链与实验作品。',
  },
  {
    id: 'about',
    label: 'about',
    href: '/about',
    sprite: 'eagle',
    description: '始于 2014 年的程序员大本营与出没信号。',
  },
]
