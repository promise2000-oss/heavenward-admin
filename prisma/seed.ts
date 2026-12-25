import { Prisma } from '@prisma/client'

async function main() {
  // --- Properties (first 2) ---
  const prop1 = await prisma.property.create({
    data: {
      id: 'prop_azure',
      slug: 'the-azure-residence-victoria-island',
      name: 'The Azure Residence',
      type: 'Executive Suite',
      shortDescription: 'A light-filled executive suite on Victoria Island with skyline views.',
      description: 'The Azure Residence sits on the quieter edge of Victoria Island, a short drive from the business district and the Lagos–Ikeja corridor. The suite pairs a calm, contemporary interior with the practical details corporate guests rely on: a dedicated work desk, redundant power, fibre‑ready connectivity and 24‑hour security.',
      area: 'Victoria Island',
      city: 'Lagos',
      state: 'Lagos',
      country: 'Nigeria',
      priceKobo: 18500000,
      bedrooms: 1,
      bathrooms: 1,
      maxGuests: 2,
      sizeSqM: 62,
      yearBuilt: 2021,
      amenities: ['Fibre broadband', 'Dedicated work desk', 'King-size bed', 'Fully fitted kitchen', 'Air conditioning', 'Smart TV', 'Backup power & inverter', '24‑hour security', 'CCTV coverage', 'Secure parking', 'Laundry & ironing', 'Water treatment'],
      houseRules: ['No smoking inside the apartment', 'No parties or events without written approval', 'Quiet hours from 10:00 PM to 7:00 AM', 'Valid government‑issued ID required before check-in', 'Guests beyond the registered maximum are not permitted'],
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
            alt: 'Bright executive suite living area with floor-to-ceiling windows and city skyline view',
            isCover: true,
            sortOrder: 1,
          },
        ],
      },
      isActive: true,
      isFeatured: true,
    },
  })
  console.log('Seeded property:', prop1.id)

  const prop2 = await prisma.property.create({
    data: {
      id: 'prop_mariner',
      slug: 'the-mariner-suite-ikoyi',
      name: 'The Mariner Suite',
      type: 'Serviced Apartment',
      shortDescription: 'A two‑bedroom serviced suite in Ikoyi, built for longer corporate assignments.',
      description: 'The Mariner Suite is designed for guests who stay a month or more. Two bedrooms, a separate study and a generous living area make it comfortable for a relocating executive, an audit team or a visiting consultant.',
      area: 'Ikoyi',
      city: 'Lagos',
      state: 'Lagos',
      country: 'Nigeria',
      priceKobo: 26500000,
      bedrooms: 2,
      bathrooms: 2,
      maxGuests: 4,
      sizeSqM: 108,
      yearBuilt: 2020,
      amenities: ['Fibre broadband', 'Two bedrooms', 'Dedicated study', 'Full kitchen with washing machine', 'Air conditioning', 'Smart TV', 'Backup power & inverter', '24‑hour security', 'CCTV coverage', 'Two secure parking bays', 'Laundry & ironing', 'Elevator access', 'Water treatment'],
      houseRules: ['No smoking inside the apartment', 'No parties or events without written approval', 'Quiet hours from 10:00 PM to 7:00 AM', 'Valid government‑issued ID required before check-in', 'Pets are not permitted'],
      images: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80',
            alt: 'Spacious two‑bedroom serviced apartment living room in Ikoyi',
            isCover: true,
            sortOrder: 1,
          },
        ],
      },
      isActive: true,
      isFeatured: true,
    },
  })
  console.log('Seeded property:', prop2.id)

  // --- Insight posts (first 2) ---
  const post1 = await prisma.insightPost.create({
    data: {
      id: 'post_1',
      slug: 'what-corporate-housing-should-solve-for-a-relocating-team',
      title: 'What Corporate Housing Should Actually Solve for a Relocating Team',
      excerpt: 'Relocation fails on the small things. Here is the operational checklist we use when housing a team arriving in Lagos, and why standard hotels fall short after week two.',
      category: 'corporate-housing',
      tags: ['Corporate Housing', 'Relocation', 'Operations'],
      coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      author: 'Heavenward Place',
      authorRole: 'Hospitality Team',
      status: 'PUBLISHED',
      readingTimeMinutes: 6,
      seoTitle: 'Corporate Housing for Relocating Teams in Lagos | Heavenward Place',
      seoDescription: 'A practical checklist for housing a relocating team in Lagos: connectivity, power, security, kitchen facilities and the operational details hotels miss.',
      publishedAt: new Date('2026-08-18T09:00:00.000Z'),
      body: [
        { kind: 'paragraph', text: 'A hotel is designed around a single night. Corporate housing has to survive a single night, a fortnight and a quarter — and the failure mode is almost never the first night. It is week two, when the guest has stopped treating the room as temporary and starts needing it to work like a home.' },
        { kind: 'heading', level: 2, text: 'The four things that actually decide satisfaction' },
        {
          kind: 'list',
          style: 'numbered',
          items: [
            'Power and connectivity that behave. Unstable power and weak fibre are the two complaints that appear in almost every first-week feedback note. Backup supply and a proper work surface matter more than the view.',
            'A kitchen that is genuinely usable. A team on assignment cooks. A kettle and two mugs is not a kitchen.',
            'Security that is designed, not decorative. Controlled access, working CCTV, a resident manager and a clear escalation path for incidents.',
            'Servicing on a predictable rhythm. Guests do not want to chase a cleaner. They want to know what happens on which day.',
          ],
        },
        {
          kind: 'callout',
          tone: 'info',
          title: 'Our standard',
          text: 'Every Heavenward Place residence is inspected against a fixed corporate-housing checklist before it is listed. Residences that cannot meet the power, connectivity and security standard are not listed at all.',
        },
        { kind: 'heading', level: 2, text: 'Why the first week is generous and the second is not' },
        { kind: 'paragraph', text: 'Hotels invest heavily in the arrival experience and almost nothing in the second week. Corporate housing inverts that. We treat check‑in as a formality and spend the effort on the period when a guest actually needs the residence to perform — laundry, restocking, maintenance response, a chef when the working week gets compressed.' },
        { kind: 'paragraph', text: 'That is also why our long‑stay benefits are tied to duration. From seven nights, pickup is arranged and private‑chef meals are included, because at that point the guest has stopped treating the neighbourhood as unfamiliar and started needing it to work around them.' },
        { kind: 'paragraph', text: 'If you are housing a team in Lagos and want a specific arrangement designed around your programme, use the assisted search on our Stay page and tell us what you need. We will come back with what is actually available.' },
      ] as any,
    },
  })
  console.log('Seeded insight post:', post1.id)

  const post2 = await prisma.insightPost.create({
    data: {
      id: 'post_2',
      slug: 'due-diligence-before-you-commit-funds',
      title: 'Due Diligence Before You Commit Funds to an Opportunity',
      excerpt: 'A plain-language guide to the questions worth asking before money moves — and why the answers should arrive in writing.',
      category: 'investment-education',
      tags: ['Due Diligence', 'Education', 'Risk'],
      coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80',
      author: 'Heavenward Place',
      authorRole: 'Business & Investment Team',
      status: 'PUBLISHED',
      readingTimeMinutes: 7,
      seoTitle: 'Due Diligence Checklist Before Committing Funds | Heavenward Place',
      seoDescription: 'A plain-language due-diligence guide: the questions to ask, the answers that should arrive in writing, and the warning signs worth stopping for.',
      publishedAt: new Date('2026-08-04T09:00:00.000Z'),
      body: [
        { kind: 'paragraph', text: 'Opportunity presentations are, by their nature, incomplete. They are designed to start a conversation, not to close one. The gap between the two is where due diligence lives, and most avoidable losses happen in that gap.' },
        { kind: 'heading', level: 2, text: 'Start with the structure, not the return' },
        { kind: 'paragraph', text: 'Ask what the structure actually is before asking what it produces. Where does the money go, who operates it, what are the reporting obligations, and what happens if it does not perform. If those four questions are answered clearly, the rest of the conversation is productive. If they are vague, no figure quoted afterwards should be relied upon.' },
        { kind: 'heading', level: 2, text: 'Require the answers in writing' },
        {
          kind: 'list',
          style: 'bullet',
          items: [
            'The definitive agreement, reviewed by your own lawyer, not only theirs.',
            'Verification of any asset, holding, title or title claim by an independent party.',
            'A clear statement of what happens to your capital if the venture fails.',
            'The fee structure, including anything payable to the party introducing the opportunity.',
          ],
        },
        {
          kind: 'callout',
          tone: 'warning',
          title: 'Heavenward Place does not manage your funds',
          text: 'Heavenward Place does not take custody of, hold, pool or manage customer investment funds through this website. We introduce opportunities and facilitate discussions. No returns are guaranteed, and no one should represent otherwise.',
        },
        { kind: 'heading', level: 2, text: 'Walk away from pressure' },
        { kind: 'paragraph', text: 'A legitimate opportunity survives a request for more time. Urgency, exclusivity framing, capped availability and "returning this once only" are all reasons to slow down rather than speed up.' },
        {
          kind: 'quote',
          text: 'If an opportunity cannot survive careful questioning, it is not an opportunity. It is a deadline.',
          attribution: 'Heavenward Place — Business & Investment Team',
        },
      ] as any,
    },
  })
  console.log('Seeded insight post:', post2.id)

  // --- Opportunity categories (first 2) ---
  const cat1 = await prisma.opportunityCategory.create({
    data: {
      id: 'cat_agro',
      slug: 'agro-real-estate',
      name: 'Agro Real Estate Opportunities',
      order: 1,
      icon: 'sprout',
      shortDescription: 'Agro Real Estate Opportunities. Opportunities in agricultural land and productive agricultural assets.',
      description: 'Agro real estate covers agricultural land, produce‑processing facilities and storage assets positioned along identified food‑production corridors.',
      riskNotice: 'Opportunity performance depends on the specific business, market conditions, structure and applicable agreement. Capital is at risk. Conduct your own due diligence and obtain independent professional advice before committing funds. No returns are guaranteed.',
      kind: 'INVESTMENT',
      imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      isActive: true,
    },
  })
  console.log('Seeded category:', cat1.id)

  const cat2 = await prisma.opportunityCategory.create({
    data: {
      id: 'cat_rental',
      slug: 'rental-income-property',
      name: 'Rental Income Property Opportunities',
      order: 2,
      icon: 'building',
      shortDescription: 'Rental Income Property Opportunities. Explore property opportunities designed to generate rental income.',
      description: 'Rental income opportunities are income‑producing properties — serviced residential units, commercial space and mixed‑use assets — presented for consideration with an identified letting profile and market context.',
      riskNotice: 'Opportunity performance depends on the specific business, market conditions, structure and applicable agreement. Capital is at risk. Conduct your own due diligence and obtain independent professional advice before committing funds. No returns are guaranteed.',
      kind: 'INVESTMENT',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      isActive: true,
    },
  })
  console.log('Seeded category:', cat2.id)

  // --- Opportunities (first 2) ---
  const opp1 = await prisma.opportunity.create({
    data: {
      id: 'opp_agro_1',
      category: { connect: { slug: 'agro-real-estate' } },
      slug: 'lekki-agri-hub-processing-site',
      title: 'Agri‑Hub Processing Site — Lekki Agricultural Corridor',
      summary: 'A processing and storage site positioned within an established agricultural production corridor, with an identified operating partner and produce offtake interest.',
      description: 'This proposition concerns a processing and storage site within an established agricultural production corridor. The asset sits close to production volumes rather than at the edge of the corridor, which is the main operational argument for the site.',
      locationMarket: 'Across Nigeria',
      structure: 'Long‑term ground lease or participation in the operating entity, subject to the definitive agreement. Terms are set privately and are indicative only until documented.',
      capitalRangeLabel: 'Indicative range from ₦25,000,000',
      capitalRangeMin: 2500000000,
      capitalRangeMax: 25000000000,
      riskNotice: 'Opportunity performance depends on the specific business, market conditions, structure and applicable agreement. Capital is at risk. Conduct your own due diligence and obtain independent professional advice before committing funds. No returns are guaranteed.',
      kind: 'INVESTMENT',
      status: 'PUBLISHED',
      documentsPubliclyDownloadable: false,
      imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 1,
    },
  })
  console.log('Seeded opportunity:', opp1.id)

  const opp2 = await prisma.opportunity.create({
    data: {
      id: 'opp_rental_1',
      category: { connect: { slug: 'rental-income-property' } },
      slug: 'leki-phase-1-serviced-residences',
      title: 'Serviced Residences — Lekki Phase 1',
      summary: 'A block of serviced residential units in an established Lagos market with a corporate letting profile.',
      description: 'A residential block in Lekki Phase 1 offered for long‑let occupancy. The corporate and expatriate rental market in this corridor is well established, which is the core of the letting case.',
      locationMarket: 'Across Nigeria',
      structure: 'Long‑let purchase or ground lease subject to the definitive agreement. Indicative only.',
      capitalRangeLabel: 'Indicative range from ₦100,000,000',
      capitalRangeMin: 10000000000,
      capitalRangeMax: 90000000000,
      riskNotice: 'Opportunity performance depends on the specific business, market conditions, structure and applicable agreement. Capital is at risk. Conduct your own due diligence and obtain independent professional advice before committing funds. No returns are guaranteed.',
      kind: 'INVESTMENT',
      status: 'PUBLISHED',
      documentsPubliclyDownloadable: false,
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      sortOrder: 1,
    },
  })
  console.log('Seeded opportunity:', opp2.id)
}

main()
  .then(() => console.log('Seed script finished'))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })