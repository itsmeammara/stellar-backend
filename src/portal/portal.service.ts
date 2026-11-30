import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface CreatePaymentDto {
  residentEmail?: string;
  tenantId?: string;
  amount?: number | string;
  method?: string;
}

export interface CreateMaintenanceDto {
  residentEmail?: string;
  tenantId?: string;
  category?: string;
  description?: string;
  urgency?: string;
}

@Injectable()
export class PortalService {
  constructor(private readonly prisma: PrismaService) {}

  async createPayment(dto: CreatePaymentDto) {
    const residentEmail = dto.residentEmail?.trim();
    const tenantId = dto.tenantId?.trim();

    if (!residentEmail || !tenantId) {
      throw new BadRequestException(
        'residentEmail and tenantId are required.',
      );
    }

    const parsedAmount =
      dto.amount !== undefined && dto.amount !== ''
        ? Number(dto.amount)
        : 2850;
    const amount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 2850;

    const payment = await this.prisma.residentPayment.create({
      data: {
        residentEmail,
        tenantId,
        amount,
        method: dto.method?.trim() || 'Online Portal',
      },
    });

    return { success: true, payment };
  }

  async createMaintenance(dto: CreateMaintenanceDto) {
    const residentEmail = dto.residentEmail?.trim();
    const tenantId = dto.tenantId?.trim();

    if (!residentEmail || !tenantId) {
      throw new BadRequestException(
        'residentEmail and tenantId are required.',
      );
    }

    const request = await this.prisma.maintenanceRequest.create({
      data: {
        residentEmail,
        tenantId,
        category: dto.category?.trim() || 'General',
        description: dto.description?.trim() || 'Portal maintenance request',
        urgency: dto.urgency?.trim() || 'Normal',
      },
    });

    return { success: true, request };
  }

  async getActivity() {
    const [payments, maintenanceRequests] = await Promise.all([
      this.prisma.residentPayment.findMany({
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.maintenanceRequest.findMany({
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return { payments, maintenanceRequests };
  }
}
