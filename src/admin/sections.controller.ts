import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SectionsService } from './sections.service';

@Controller('admin/sections')
@UseGuards(JwtAuthGuard)
export class SectionsController {
  constructor(private readonly service: SectionsService) {}

  @Get()
  list() {
    return this.service.findAll();
  }

  @Get(':id')
  get(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Patch(':id')
  patch(@Param('id') id: number, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Patch('reorder')
  reorder(@Body() items: { id: number; order: number }[]) {
    return this.service.reorder(items);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
