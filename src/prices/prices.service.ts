import { Injectable, Logger } from '@nestjs/common';
import { CalculatePriceDto } from './dto/calculate-price.dto';

export interface PriceCalculationResult {
  produto: string;
  quantidade: number;
  preco_unitario: number;
  desconto_percentual: number;
  preco_final: number;
}

@Injectable()
export class PricesService {
  private readonly logger = new Logger(PricesService.name);

  calculateDiscount(quantidade: number): number {
    if (quantidade >= 100) return 0.3;
    if (quantidade >= 50) return 0.2;
    if (quantidade >= 10) return 0.1;
    return 0;
  }

  calculate(dto: CalculatePriceDto): PriceCalculationResult {
    const { produto, quantidade, preco_unitario } = dto;
    const desconto = this.calculateDiscount(quantidade);
    const preco_final = parseFloat(
      (quantidade * preco_unitario * (1 - desconto)).toFixed(2),
    );

    const result: PriceCalculationResult = {
      produto,
      quantidade,
      preco_unitario,
      desconto_percentual: desconto * 100,
      preco_final,
    };

    this.logger.log(
      `Cálculo realizado — produto: ${produto}, quantidade: ${quantidade}, ` +
        `preco_unitario: ${preco_unitario}, desconto: ${desconto * 100}%, ` +
        `preco_final: ${preco_final}`,
    );

    return result;
  }
}
