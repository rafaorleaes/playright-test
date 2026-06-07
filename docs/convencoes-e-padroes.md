# Convenções e Padrões do Projeto

## Nomenclatura de Arquivos

| Tipo | Padrão | Exemplo |
|---|---|---|
| Page Object | `PascalCase.ts` | `LoginPage.ts` |
| Spec de teste | `kebab-case.spec.ts` | `login.spec.ts` |
| Fixture | `kebab-case.fixture.ts` | `base.fixture.ts` |
| Dados de suporte | `kebab-case.ts` | `usuarios.ts` |
| Documentação | `kebab-case.md` | `visao-geral.md` |

---

## Nomenclatura de Casos de Teste

```
CT{NNN} - {Descrição em português no imperativo}
```

- `CT` = Caso de Teste
- `NNN` = número sequencial com 3 dígitos (001, 002 ...)
- Descrição: clara, objetiva, em pt-BR

**Exemplos:**
```
CT001 - Login com credenciais de administrador válidas
CT010 - Login com credenciais incorretas
CT028 - Busca por termo inexistente não exibe livros
```

---

## Estrutura de um Spec

```typescript
import { test, expect } from '../../fixtures/base.fixture';
import { usuarios } from '../../../support/data/usuarios';

test.describe('Módulo - Funcionalidade', () => {

  test.describe('Cenários Positivos', () => {
    test('CT001 - Descrição do cenário', async ({ page, loginPage }) => {
      // Arrange (quando necessário)
      // Act
      // Assert
      await page.screenshot({ path: 'test-results/screenshots/ct001-descricao.png' });
    });
  });

  test.describe('Cenários Negativos', () => {
    test('CT002 - Descrição do cenário negativo', async ({ page, loginPage }) => {
      // ...
    });
  });

});
```

---

## Estrutura de um Page Object

```typescript
import { Page, Locator } from '@playwright/test';

export class NomeDaPagina {
  readonly page: Page;
  readonly elemento: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elemento = page.locator('#seletor');
  }

  async goto() {
    await this.page.goto('/rota.html');
  }

  async acaoDoUsuario(parametro: string) {
    await this.elemento.fill(parametro);
  }
}
```

---

## Organização de Imports

```typescript
// 1. Imports do Playwright / framework
import { test, expect } from '../../fixtures/base.fixture';

// 2. Imports de pages (quando não via fixture)
import { LoginPage } from '../../../pages';

// 3. Imports de dados de suporte
import { usuarios } from '../../../support/data/usuarios';
```

---

## Screenshots

- Salvas em `test-results/screenshots/`
- Nome: `ct{número}-{descricao-curta}.png`
- Tiradas **antes** e **depois** da ação principal
- Nunca use espaços no nome do arquivo

```typescript
await page.screenshot({ path: 'test-results/screenshots/ct001-login-inicio.png' });
```

---

## Variáveis de Ambiente

- **Nunca** hardcode credenciais nos specs ou page objects
- Use sempre o arquivo `support/data/usuarios.ts` como intermediário
- O arquivo `usuarios.ts` lê de `process.env` e fornece fallback apenas para desenvolvimento local

---

## Idioma

- **Specs**: descrições dos testes em **português (pt-BR)**
- **Código**: nomes de variáveis, funções e classes em **inglês**
- **Comentários**: apenas quando estritamente necessário, em pt-BR
- **Documentação**: sempre em **português (pt-BR)**
