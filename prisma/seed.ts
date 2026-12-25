import { Prisma, Property, InsightPost, OpportunityCategory, Opportunity } from '@prisma/client'
import { properties as seedProperties } from '@/seed-data/properties'
import { insightPosts as seedInsights } from '@/seed-data/insights'
import { opportunityCategories as seedCategories, opportunities as seedOpps } from '@/seed-data/opportunities'

async function main() {
  // ---- Properties ----
  for (const prop of seedProperties) {
    await prisma.property.create({
      data: {
        id: prop.id,
        slug: prop.slug,
        name: prop.name,
        type: prop.type,
        area: prop.area,
        city: prop.city,
        state: prop.state,
        country: prop.country,
        description: prop.description,
        priceKobo: prop.baseNightlyPrice,
        bedrooms: prop.bedrooms,
        bathrooms: prop.bathrooms,
        maxGuests: prop.maxGuests,
        sizeSqM: prop.sizeSqM,
        yearBuilt: prop.yearBuilt,
        amenities: prop.amenities as Prisma.InputJsonValue,
        houseRules: prop.houseRules as Prisma.InputJsonValue,
        images: {
          createMany: {
            data: prop.images.map((img: any) => ({
              url: img.url,
              alt: img.alt,
              isCover: img.isCover,
              sortOrder: img.sortOrder ?? 0,
            })),
          },
        },
        isActive: prop.isActive,
        isFeatured: prop.isFeatured,
        // seed complimentary / paidAddOns etc. omitted for brevity
      },
    })
  }
  console.log(`Seeded ${seedProperties.length} properties`)

  // ---- Insight posts ----
  for (const post of seedInsights) {
    await prisma.insightPost.create({
      data: {
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        tags: post.tags,
        coverImage: post.coverImage,
        author: post.author,
        authorRole: post.authorRole,
        status: post.status as any,
        readingTimeMinutes: post.readingTimeMinutes,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        publishedAt: post.publishedAt ? new Date(post.publishedAt) : new Date(),
        body: post.body as any,
      },
    })
  }
  console.log(`Seeded ${seedInsights.length} insight posts`)

  // ---- Opportunity categories ----
  for (const cat of seedCategories) {
    await prisma.opportunityCategory.create({
      data: {
        id: cat.id,
        slug: cat.slug,
        name: cat.name,
        order: cat.order,
        icon: cat.icon,
        shortDescription: cat.shortDescription,
        description: cat.description,
        riskNotice: cat.riskNotice,
        kind: cat.kind,
        imageUrl: cat.imageUrl,
        isActive: cat.isActive,
      },
    })
  }
  console.log(`Seeded ${seedCategories.length} opportunity categories`)

  // ---- Opportunities ----
  for (const opp of seedOpps) {
    await prisma.opportunity.create({
      data: {
        id: opp.id,
        category: {
          connect: { slug: opp.categorySlug }
        },
        slug: opp.slug,
        title: opp.title,
        summary: opp.summary,
        description: opp.description,
        locationMarket: opp.locationMarket,
        structure: opp.structure,
        capitalRangeLabel: opp.capitalRangeLabel,
        capitalRangeMin: opp.capitalRangeMin,
        capitalRangeMax: opp.capitalRangeMax,
        riskNotice: opp.riskNotice,
        kind: opp.kind,
        status: opp.status as any,
        documentsPubliclyDownloadable: opp.documentsPubliclyDownloadable,
        imageUrl: opp.imageUrl,
        sortOrder: opp.sortOrder,
      },
    })
  }
  console.log(`Seeded ${seedOpps.length} opportunities`)
}

main()
  .then(() => console.log('Seed finished'))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })