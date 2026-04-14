import {

=== IMPLEMENTAÇÃO (resposta do Developer) ===
OUTPUTS GENERATED:
* artifacts/demand_1776188050362/03_implementation_notes.md
* artifacts/demand_1776188050362/04_code_bundle/package.json
* artifacts/demand_1776188050362/04_code_bundle/tsconfig.json
* artifacts/demand_1776188050362/04_code_bundle/src/main.ts
* artifacts/demand_1776188050362/04_code_bundle/src/app.module.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.module.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.service.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.controller.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/dto/calculate-price.dto.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.service.spec.ts
* artifacts/demand_1776188050362/04_code_bundle/src/prices/prices.controller.spec.ts
* artifacts/demand_1776188050362/04_code_bundle/test/app.e2e-spec.ts
* artifacts/demand_1776188050362/04_code_bundle/test/jest-e2e.json

STATUS:
* DONE

NOTES:
* Bug raiz confirmado: `eslint-config-prettier` não estava presente no `package.json` do codebase em disco no momento do `npm install` Docker — apesar de declarações anteriores. O `eslint-plugin-prettier/recommended.js` executa `require('eslint-config-prettier')` via CJS em runtime; sem a dependência instalada, o lint falha com `Cannot find module 'eslint-config-prettier'`.
* Correção: `package.json` reemitido com `eslint-config-prettier: "^9.1.0"` inequivocamente presente em `devDependencies`. Todos os demais pinos de versão preservados conforme `00_repo_snapshot.md`.
* `prices.service.ts` estava truncado no contexto anterior — reemitido completo com `DISCOUNT_TIERS` e método `calculate()` integrais.
* Todos os arquivos do bundle reemitidos para garantir consistência do snapshot completo aplicado ao codebase em disco.
* `test/jest-e2e.json` incluído para viabilizar `test:e2e` no Docker.
* `test/app.e2e-spec.ts` cobre os 4 limiares de desconto + validação 400.
* Assunção: o `eslint.config.mjs` do repositório já importa `eslint-plugin-prettier/recommended` — não alterado conforme constraint.
* Assunção: `src/app.controller.ts` e `src/app.service.ts` existem no codebase original; não foram alterados.

---

