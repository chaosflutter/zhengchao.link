import type React from 'react'
import type { BattleCitySpriteId } from '~/data/battleCityNav'
import type { CommentConfigType } from './components'
import type {
  AuthorFrontMatter,
  BlogFrontMatter,
  SnippetFrontMatter,
} from './mdx'
import type { PaginationType } from './server'

export interface AuthorLayoutProps {
  children: React.ReactNode
  frontMatter: BlogFrontMatter
}

export interface ListLayoutProps {
  posts: BlogFrontMatter[]
  title: string
  description?: string
  sprite?: BattleCitySpriteId
  backLink?: {
    href: string
    label: string
  }
  initialDisplayPosts?: BlogFrontMatter[]
  pagination?: PaginationType
}

export interface PostSimpleLayoutProps {
  frontMatter: BlogFrontMatter
  type: string
  children: React.ReactNode
  authorDetails: AuthorFrontMatter[]
  commentConfig: CommentConfigType
  page: number
  prev?: BlogFrontMatter | null
  next?: BlogFrontMatter | null
}

export interface SnippetLayoutProps {
  snippets: SnippetFrontMatter[]
  description: string
}
