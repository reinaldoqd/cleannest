import { Controller, Get, Post, Put, Delete, Param, Body, Query, Patch, UseGuards } from '@nestjs/common';
import { SectionsService } from './sections.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/sections')
export class SectionsController {
  constructor(private readonly sectionsService: SectionsService) {}

  @Get()
  findAll(@Query('pageId') pageId?: string) {
    return this.sectionsService.findAll(pageId ? Number(pageId) : undefined);
  }

  @Post()
  create(@Body() body: any) {
    return this.sectionsService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.sectionsService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.sectionsService.remove(Number(id));
  }

  @Patch('reorder')
  reorder(@Body() body: { id: number; order: number }[]) {
    return this.sectionsService.reorder(body);
  }
}
