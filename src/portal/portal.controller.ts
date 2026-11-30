import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  PortalService,
  type CreateMaintenanceDto,
  type CreatePaymentDto,
} from './portal.service.js';

@Controller('portal')
export class PortalController {
  constructor(private readonly portalService: PortalService) {}

  @Post('payments')
  createPayment(@Body() body: CreatePaymentDto) {
    return this.portalService.createPayment(body);
  }

  @Post('maintenance')
  createMaintenance(@Body() body: CreateMaintenanceDto) {
    return this.portalService.createMaintenance(body);
  }

  @Get('activity')
  getActivity() {
    return this.portalService.getActivity();
  }
}
