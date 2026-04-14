import { Test, TestingModule } from '@nestjs/testing';
import { PricesService } from './prices.service';

describe('PricesService', () => {
  let service: PricesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PricesService],
    }).compile();

    service = module.get<PricesService>(PricesService);
  });

  describe('calculateDiscount', () => {
    it('deve retornar 0% para quantidade entre 1 e 9', () => {
      expect(service.calculateDiscount(1)).toBe(0);
      expect(service.calculateDiscount(9)).toBe(0);
    });

    it('deve retornar 10% para quantidade entre 10 e 49', () => {
      expect(service.calculateDiscount(10)).toBe(0.1);
      expect(service.calculateDiscount(49)).toBe(0.1);
    });

    it('deve retornar 20% para quantidade entre 50 e 99', () => {
      expect(service.calculateDiscount(50)).toBe(0.2);
      expect(service.calculateDiscount(99)).toBe(0.2);
    });

    it('deve retornar 30% para quantidade 100 ou mais', () => {
      expect(service.calculateDiscount(100)).toBe(0.3);
      expect(service.calculateDiscount(500)).toBe(0.3);
    });
  });

  describe('calculate', () => {
    it('deve calcular preco_final sem desconto para quantidade 5', () => {
      const result = service.calculate({
        produto: 'Produto A',
        quantidade: 5,
        preco_unitario: 10.0,
      });
      expect(result.preco_final).toBe(50.0);
      expect(result.desconto_percentual).toBe(0);
    });

    it('deve calcular preco_final com 10% de desconto para quantidade 10', () => {
      const result = service.calculate({
        produto: 'Produto B',
        quantidade: 10,
        preco_unitario: 10.0,
      });
      expect(result.preco_final).toBe(90.0);
      expect(result.desconto_percentual).toBe(10);
    });

    it('deve calcular preco_final com 20% de desconto para quantidade 50', () => {
      const result = service.calculate({
        produto: 'Produto C',
        quantidade: 50,
        preco_unitario: 10.0,
      });
      expect(result.preco_final).toBe(400.0);
      expect(result.desconto_percentual).toBe(20);
    });

    it('deve calcular preco_final com 30% de desconto para quantidade 100', () => {
      const result = service.calculate({
        produto: 'Produto D',
        quantidade: 100,
        preco_unitario: 10.0,
      });
      expect(result.preco_final).toBe(700.0);
      expect(result.desconto_percentual).toBe(30);
    });
  });
});
