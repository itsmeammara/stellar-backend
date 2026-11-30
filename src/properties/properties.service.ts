import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface PropertyQuery {
  neighborhood?: string;
  beds?: string;
  minPrice?: string;
  maxPrice?: string;
}

function safeJsonParse(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

@Injectable()
export class PropertiesService {
  constructor(private readonly prisma: PrismaService) {}

  private serializeProperty(
    row: Awaited<ReturnType<PrismaService['property']['findUnique']>> & {
      units: Array<{
        id: number;
        unitNumber: string;
        propertyId: number;
        beds: number;
        baths: number;
        price: number;
        sqft: number | null;
        leaseTerm: string | null;
        available: boolean;
        images: string;
        floorPlanImage: string | null;
      }>;
    },
  ) {
    if (!row) return null;
    return {
      ...row,
      galleryImages: safeJsonParse(row.galleryImages),
      amenities: safeJsonParse(row.amenities),
      features: safeJsonParse(row.features),
      subways: safeJsonParse(row.subways),
      units: row.units.map((unit) => ({
        ...unit,
        images: safeJsonParse(unit.images),
      })),
    };
  }

  async findAll(query: PropertyQuery = {}) {
    const rows = await this.prisma.property.findMany({
      include: { units: { orderBy: { price: 'asc' } } },
      orderBy: { id: 'asc' },
    });

    const serialized = rows
      .map((row) => this.serializeProperty(row))
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const neighborhoodFilter = query.neighborhood?.trim().toLowerCase();
    const bedsFilter = query.beds?.trim().toLowerCase();
    const minPrice = query.minPrice ? Number(query.minPrice) : undefined;
    const maxPrice = query.maxPrice ? Number(query.maxPrice) : undefined;

    return serialized.filter((property) => {
      if (neighborhoodFilter && neighborhoodFilter !== 'all') {
        const hay = `${property.neighborhood} ${property.address}`.toLowerCase();
        const isManhattanAlias =
          neighborhoodFilter === 'manhattan' &&
          (hay.includes('manhattan') ||
            hay.includes('upper west side') ||
            hay.includes('upper east side') ||
            hay.includes('new york, ny'));
        if (!hay.includes(neighborhoodFilter) && !isManhattanAlias) {
          return false;
        }
      }

      if (bedsFilter && bedsFilter !== 'all') {
        const targetBeds =
          bedsFilter === 'studio' ? 0 : Number.parseInt(bedsFilter, 10);
        if (
          !Number.isNaN(targetBeds) &&
          !property.units.some((u) => u.beds === targetBeds)
        ) {
          return false;
        }
      }

      if (
        (minPrice !== undefined && !Number.isNaN(minPrice)) ||
        (maxPrice !== undefined && !Number.isNaN(maxPrice))
      ) {
        const min = minPrice !== undefined && !Number.isNaN(minPrice) ? minPrice : 0;
        const max =
          maxPrice !== undefined && !Number.isNaN(maxPrice)
            ? maxPrice
            : Number.MAX_SAFE_INTEGER;
        if (!property.units.some((u) => u.price >= min && u.price <= max)) {
          return false;
        }
      }

      return true;
    });
  }

  async findOneBySlug(slug: string) {
    const row = await this.prisma.property.findUnique({
      where: { slug },
      include: { units: { orderBy: { price: 'asc' } } },
    });

    const serialized = row ? this.serializeProperty(row) : null;
    if (!serialized) {
      throw new NotFoundException(`Property "${slug}" not found`);
    }
    return serialized;
  }
}
