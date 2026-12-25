import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/prisma/client'

type InsightResponse = {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  coverImage: string
  author: string
  readingTimeMinutes: number
  seoTitle: string
  seoDescription: string
  publishedAt: string
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const posts = await prisma.insightPost.findMany({
      where: { status: 'PUBLISHED' },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true,
        coverImage: true,
        author: true,
        readingTimeMinutes: true,
        seoTitle: true,
        seoDescription: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: 'desc' },
      take: 6,
    })

    const simplified = posts.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      category: p.category,
      coverImage: p.coverImage,
      author: p.author,
      readingTimeMinutes: p.readingTimeMinutes,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      publishedAt: p.publishedAt.toISOString(),
    }))

    res.status(200).json(simplified)
  } catch (error) {
    console.error('Error fetching insights:', error)
    res.status(500).json({ error: 'Failed to fetch insights' })
  }
}