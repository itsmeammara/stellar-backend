import 'dotenv/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });

const projects = [
  {
    slug: 'one-soho-square',
    titleEn: 'One Soho Square',
    titleFr: 'One Soho Square',
    descriptionEn:
      'A landmark 15-story creative office and flagship retail destination bridging SoHo and Hudson Square with expansive floorplates and landscaped rooftop terraces.',
    descriptionFr:
      'Un immeuble emblématique de 15 étages mêlant bureaux créatifs et commerces phares entre SoHo et Hudson Square, doté de vastes plateaux et de terrasses paysagées.',
    category: 'Commercial & Retail',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
  },
  {
    slug: 'the-paris-upper-west-side',
    titleEn: 'The Paris on the Upper West Side',
    titleFr: 'The Paris sur l’Upper West Side',
    descriptionEn:
      'Historic 1920s Art Deco residential tower along West End Avenue offering restored pre-war residences, private fitness amenities, and views of the Hudson River.',
    descriptionFr:
      'Tour résidentielle Art Déco historique des années 1920 sur West End Avenue, offrant des appartements restaurés d’avant-guerre et des vues sur l’Hudson.',
    category: 'Residential',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=85',
  },
  {
    slug: '220-riverside-boulevard',
    titleEn: '220 Riverside Boulevard',
    titleFr: '220 Riverside Boulevard',
    descriptionEn:
      'Luxury waterfront condominium and rental residences overlooking Riverside Park South with classical limestone architecture, private courtyard gardens, and 24-hour concierge.',
    descriptionFr:
      'Résidences de luxe en bord de fleuve surplombant Riverside Park South, dotées d’une architecture en pierre calcaire, de jardins privés et d’une conciergerie 24h/24.',
    category: 'Waterfront Residential',
    imageUrl:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
  },
  {
    slug: '156-william-street',
    titleEn: '156 William Street',
    titleFr: '156 William Street',
    descriptionEn:
      'Boutique Lower Manhattan commercial and headquarters building in the Financial District featuring modernized loft interiors, high ceilings, and direct transit access.',
    descriptionFr:
      'Immeuble de bureaux et siège social au cœur du Financial District à Lower Manhattan, alliant lofts modernisés, grande hauteur sous plafond et accès direct aux transports.',
    category: 'Commercial',
    imageUrl:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1600&q=85',
  },
];

const SHARED_GALLERY = [
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1400&q=85',
];

const FLOOR_PLAN_IMAGE =
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=85';

const propertiesSeed = [
  {
    slug: '1795-riverside-drive',
    title: '1795 Riverside Drive',
    neighborhood: 'Upper Manhattan',
    address: '1795 Riverside Drive, New York, NY 10034',
    priceLabel: '$3,239+',
    bedsLabel: '2-4 beds',
    availableCount: 3,
    specialOffer: 'Up to 1 Month Free on select 2- to 4-bedroom residences.',
    heroImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Overlooking Fort Tryon Park and the Hudson River, 1795 Riverside Drive blends classic pre-war proportions with thoughtfully renovated modern interiors.',
    amenities: [
      'Live-in Superintendent',
      'Elevator',
      'Laundry Room',
      'Package Room',
      'Bike Storage',
      'Pet Friendly',
      '24/7 Emergency Maintenance',
      'Online Resident Portal',
    ],
    features: [
      'Hardwood Floors',
      'Stainless Steel Appliances',
      'Quartz Countertops',
      'Dishwasher',
      'High Ceilings',
      'Generous Closet Space',
      'Oversized Windows',
      'In-Unit Washer/Dryer (Select Units)',
    ],
    subways: [
      'A — Dyckman St (3 min walk)',
      '1 — Dyckman St (5 min walk)',
      'C — 168th St (10 min)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '09NR',
        beds: 3,
        baths: 2,
        price: 3850,
        sqft: 1240,
        leaseTerm: '12 or 24 months • 1 month free on 13-month lease',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
      {
        unitNumber: '4B',
        beds: 2,
        baths: 1,
        price: 3239,
        sqft: 960,
        leaseTerm: '12 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
      {
        unitNumber: '12A',
        beds: 4,
        baths: 2,
        price: 4895,
        sqft: 1520,
        leaseTerm: '12 or 24 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: 'ip-collection',
    title: 'IP Collection',
    neighborhood: 'Lower Manhattan',
    address: '310 Greenwich Street, New York, NY 10013',
    priceLabel: '$6,095',
    bedsLabel: '1 bed',
    availableCount: 1,
    specialOffer: 'Complimentary 3-Month Fitness Club Membership for new leases.',
    heroImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Set in the heart of Tribeca, IP Collection delivers contemporary downtown living with private balconies, sweeping river views, and curated resident lounges.',
    amenities: [
      '24-Hour Attended Lobby',
      'Fitness Center',
      'Landscaped Courtyard',
      'Resident Lounge',
      'Package Concierge',
      'Bike Room',
      'Laundry Facility',
      'Pet Friendly',
    ],
    features: [
      'Private Balcony (Select Units)',
      'Wide-Plank Oak Floors',
      'Stainless Steel Appliances',
      'Dishwasher',
      'Central Air',
      'Marble Bath',
      'Custom Closets',
      'River Views',
    ],
    subways: [
      '1 — Franklin St (2 min walk)',
      '2 — Chambers St (4 min walk)',
      '3 — Chambers St (4 min walk)',
      'A — Chambers St (5 min walk)',
      'C — Chambers St (5 min walk)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '14C',
        beds: 1,
        baths: 1,
        price: 6095,
        sqft: 785,
        leaseTerm: '12 or 24 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: 'embassy-house',
    title: 'Embassy House',
    neighborhood: 'Midtown Manhattan',
    address: '301 East 47th Street, New York, NY 10017',
    priceLabel: '$3,800+',
    bedsLabel: 'Studio-2 beds',
    availableCount: 2,
    specialOffer: null,
    heroImage:
      'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Positioned steps from the United Nations and Grand Central, Embassy House offers serene full-service residences in Turtle Bay.',
    amenities: [
      '24-Hour Doorman',
      'Landscaped Roof Deck',
      'On-Site Garage',
      'Elevator',
      'Laundry Room',
      'Live-in Super',
      'Package Room',
      'Pet Friendly',
    ],
    features: [
      'Hardwood Flooring',
      'Renovated Kitchen',
      'Dishwasher',
      'Ample Closets',
      'Through-Wall A/C',
      'Double-Pane Windows',
    ],
    subways: [
      'E — Lexington Ave / 53rd St (5 min)',
      'M — Lexington Ave / 53rd St (5 min)',
      '6 — 51st St (6 min)',
      '4 — Grand Central (7 min)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '6D',
        beds: 0,
        baths: 1,
        price: 3800,
        sqft: 520,
        leaseTerm: '12 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
      {
        unitNumber: '11A',
        beds: 2,
        baths: 2,
        price: 5950,
        sqft: 1120,
        leaseTerm: '12 or 24 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: 'windermere-west-end',
    title: 'Windermere West End',
    neighborhood: 'Upper West Side',
    address: '666 West End Avenue, New York, NY 10025',
    priceLabel: '$10,995',
    bedsLabel: '3 beds',
    availableCount: 1,
    specialOffer: 'Special offer: Up to 1 Month Free + Reduced Security Deposit.',
    heroImage:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'A landmark pre-war address on West End Avenue, Windermere West End pairs timeless Beaux-Arts craftsmanship with bespoke modern residences.',
    amenities: [
      '24-Hour Concierge',
      'Fitness Studio',
      'Children’s Playroom',
      'Landscaped Roof Terrace',
      'Bike Storage',
      'Cold Storage',
      'Live-in Resident Manager',
      'Pet Spa',
    ],
    features: [
      'In-Unit Washer & Dryer',
      'Bosch & Sub-Zero Appliances',
      'Herringbone Oak Floors',
      'Central Air Conditioning',
      'Marble Bathrooms',
      'Soaring 10ft Ceilings',
      'Custom Walk-In Closets',
      '3D Virtual Tour Available',
    ],
    subways: [
      '1 — 96th St (2 min walk)',
      '2 — 96th St (2 min walk)',
      '3 — 96th St (2 min walk)',
      'B — 96th St (6 min walk)',
      'C — 96th St (6 min walk)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '09NR',
        beds: 3,
        baths: 3,
        price: 10995,
        sqft: 1840,
        leaseTerm: '12 or 24 months • 1 month free on 14-month lease',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: 'the-paris',
    title: 'The Paris',
    neighborhood: 'Upper West Side',
    address: '752 West End Avenue, New York, NY 10025',
    priceLabel: '$6,850',
    bedsLabel: '2 beds',
    availableCount: 1,
    specialOffer: null,
    heroImage:
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Built in 1925 and thoughtfully restored, The Paris offers classic Upper West Side elegance with modern conveniences and park views.',
    amenities: ['24-Hour Doorman', 'Fitness Center', 'Roof Deck', 'Laundry Room', 'Bike Room'],
    features: ['Hardwood Floors', 'Stainless Steel Appliances', 'High Ceilings', 'Dishwasher'],
    subways: [
      '1 — 96th St (1 min walk)',
      '2 — 96th St (1 min walk)',
      '3 — 96th St (1 min walk)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '7E',
        beds: 2,
        baths: 2,
        price: 6850,
        sqft: 1180,
        leaseTerm: '12 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: '167-175-west-81st-street',
    title: '167-175 West 81st Street',
    neighborhood: 'Upper West Side',
    address: '167 West 81st Street, New York, NY 10024',
    priceLabel: '$4,450',
    bedsLabel: '1 bed',
    availableCount: 1,
    specialOffer: null,
    heroImage:
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Intimate brownstone-inspired residences nestled on a quiet, tree-lined block just steps from the American Museum of Natural History.',
    amenities: ['Virtual Doorman', 'Laundry Room', 'Live-in Super', 'Pet Friendly'],
    features: ['Exposed Brick', 'Hardwood Floors', 'Quartz Kitchen', 'Dishwasher'],
    subways: [
      'B — 81st St – Museum of Natural History (2 min)',
      'C — 81st St – Museum of Natural History (2 min)',
      '1 — 79th St (4 min)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '3A',
        beds: 1,
        baths: 1,
        price: 4450,
        sqft: 710,
        leaseTerm: '12 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
  {
    slug: '50-west-97th-street',
    title: '50 West 97th Street',
    neighborhood: 'Upper West Side',
    address: '50 West 97th Street, New York, NY 10025',
    priceLabel: '$5,800',
    bedsLabel: '2 beds',
    availableCount: 1,
    specialOffer: null,
    heroImage:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1500&q=85',
    galleryImages: SHARED_GALLERY,
    about:
      'Modern high-rise residences near Central Park West offering expansive floor plans, private terraces, and full-service amenities.',
    amenities: ['24-Hour Doorman', 'Fitness Room', 'Courtyard Garden', 'On-Site Parking', 'Laundry'],
    features: [
      'Private Terrace (Select Units)',
      'Stainless Steel Appliances',
      'Abundant Closets',
      'Central A/C',
    ],
    subways: [
      'B — 96th St (2 min walk)',
      'C — 96th St (2 min walk)',
      '1 — 96th St (4 min walk)',
      '2 — 96th St (4 min walk)',
      '3 — 96th St (4 min walk)',
    ],
    agentName: 'Ria Hutson',
    agentPhone: '(212) 595-1666',
    units: [
      {
        unitNumber: '15D',
        beds: 2,
        baths: 2,
        price: 5800,
        sqft: 1090,
        leaseTerm: '12 months',
        available: true,
        images: SHARED_GALLERY,
        floorPlanImage: FLOOR_PLAN_IMAGE,
      },
    ],
  },
];

async function main() {
  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  let unitCount = 0;
  for (const prop of propertiesSeed) {
    const {
      units,
      galleryImages,
      amenities,
      features,
      subways,
      ...restProperty
    } = prop;
    const propertyPayload = {
      ...restProperty,
      galleryImages: JSON.stringify(galleryImages),
      amenities: JSON.stringify(amenities),
      features: JSON.stringify(features),
      subways: JSON.stringify(subways),
    };
    const savedProperty = await prisma.property.upsert({
      where: { slug: propertyPayload.slug },
      update: propertyPayload,
      create: propertyPayload,
    });

    for (const unit of units) {
      const unitPayload = {
        ...unit,
        images: JSON.stringify(unit.images),
      };
      await prisma.unit.upsert({
        where: {
          propertyId_unitNumber: {
            propertyId: savedProperty.id,
            unitNumber: unit.unitNumber,
          },
        },
        update: unitPayload,
        create: {
          ...unitPayload,
          propertyId: savedProperty.id,
        },
      });
      unitCount += 1;
    }
  }

  console.log(
    `Upserted ${projects.length} projects, ${propertiesSeed.length} properties, and ${unitCount} units.`,
  );
}

main()
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
