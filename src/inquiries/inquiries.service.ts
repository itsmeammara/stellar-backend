import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface CreateInquiryDto {
  type?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  propertySlug?: string;
  unitNumber?: string;
}

@Injectable()
export class InquiriesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateInquiryDto) {
    const name = dto.name?.trim();
    const email = dto.email?.trim();
    const message = dto.message?.trim();

    if (!name || !email || !message) {
      throw new BadRequestException(
        'name, email, and message are required fields.',
      );
    }

    const inquiry = await this.prisma.inquiry.create({
      data: {
        type: dto.type?.trim() || 'contact',
        name,
        email,
        phone: dto.phone?.trim() || null,
        message,
        propertySlug: dto.propertySlug?.trim() || null,
        unitNumber: dto.unitNumber?.trim() || null,
      },
    });

    return { success: true, inquiry };
  }

  async findAll() {
    return this.prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
