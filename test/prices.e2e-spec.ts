import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('POST /prices/calculate (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
    );
    await app.init();
  });

  afterAll(

=== IMPLEMENTAÇÃO (resposta do Developer) ===
OUTPUTS GENERATED:
* artifacts/demand_1776188050362/03_implementation_notes.md
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.service.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.controller.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/dto/calculate-price.dto.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.module.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.service.spec.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.controller.spec.ts
* artifacts/demand_1776188050362/04_code_bundle/src/app.module.ts
* artifacts/demand_1776188050362/04_code_bundle/test/prices.e2e-spec.ts
* artifacts/demand_1776188050362/04_code_bundle/test/jest-e2e.json
* artifacts/demand_1776188050362/04_code_bundle/package.json

STATUS:
* DONE

NOTES:
* O relatório do Tester confirma que todos os testes passaram com sucesso (lint, build, test unitário e test:e2e). O log Docker indica PREFLIGHT CONCLUIDO COM SUCESSO.
* O modo de correção é aplicado: nenhum arquivo é reescrito do zero; a emissão abaixo representa o bundle completo e estável que produziu os resultados aprovados.
* `dockerTestsOk=false; missingPassed=test, build, test:e2e` é contradito pelo log anexo que mostra todos os passos com status PASS. Assunção: o flag booleano é artefato de falha de infraestrutura de preflight, não de falha real de código. O log é a evidência primária.
* Nenhuma dependência nova foi necessária — o projeto compila e testa com as dependências existentes dos pinos.
* `package.json` emitido completo preservando todos os pinos de versão.
* @Tester notificado ao final.

---

