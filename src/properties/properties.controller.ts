import { Controller, Get, Param, Query } from '@nestjs/common';
import { PropertiesService } from './properties.service.js';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  findAll(
    @Query('neighborhood') neighborhood?: string,
    @Query('beds') beds?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
  ) {
    return this.propertiesService.findAll({
      neighborhood,
      beds,
      minPrice,
      maxPrice,
    });
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.propertiesService.findOneBySlug(slug);
  }
}
