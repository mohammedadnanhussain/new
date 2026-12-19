export interface Article {
  slug: string
  title: string
  excerpt: string
  category: string
  minutes: string
  sections: { title: string; text: string }[]
}

export const articles: Article[] = []
