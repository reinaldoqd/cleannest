import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CalculatePriceDto } from './dto/calculate-price.dto';
import { PriceCalculationResult, PricesService } from './prices.service';

@Controller('prices')
export class PricesController {
  constructor(private readonly pricesService: PricesService) {}

  @Post('calculate')
  @HttpCode(HttpStatus.OK)
  calculate(@Body() dto: CalculatePriceDto): PriceCalculationResult {
    return this.pricesService.calculate(dto);
  }
}
