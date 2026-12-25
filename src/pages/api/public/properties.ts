import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/prisma/client'

type PropertyResponse = {
  id: string
  name: string
  slug: string
  type: string
  area: string
  city: string
  bedrooms: number
  bathrooms: number
  sizeSqM: number
  baseNightlyPrice: number
  currency: string
  images: { url: string; alt: string; isCover: boolean }[]
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const properties = await prisma.property.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        slug: true,
        type: true,
        area: true,
        city: true,
        bedrooms: true,
        bathrooms: true,
        sizeSqM: true,
        baseNightlyPrice: true,
        currency: true,
        images: {
          where: { isCover: true },
          select: { url: true, alt: true, isCover: true },
        },
      },
    })

    const simplified = properties.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      type: p.type,
      area: p.area,
      city: p.city,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      sizeSqM: p.sizeSqM,
      baseNightlyPrice: p.baseNightlyPrice,
      currency: p.currency,
      images: p.images.map((i) => ({
        url: i.url,
        alt: i.alt,
        isCover: i.isCover,
      })),
    }))

    res.status(200).json(simplified)
  } catch (error) {
    console.error('Error fetching properties:', error)
    res.status(500).json({ error: 'Failed to fetch properties' })
  }
}