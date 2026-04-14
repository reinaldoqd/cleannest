import { Module } from '@nestjs/common';
import { PricesModule } from './prices/prices.module.js';

@Module({
  imports: [PricesModule],
})
export class AppModule {}
