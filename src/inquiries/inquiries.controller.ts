import { Body, Controller, Get, Post } from '@nestjs/common';
import { InquiriesService, type CreateInquiryDto } from './inquiries.service.js';

@Controller('inquiries')
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  @Post()
  create(@Body() body: CreateInquiryDto) {
    return this.inquiriesService.create(body);
  }

  @Get()
  findAll() {
    return this.inquiriesService.findAll();
  }
}
