# Arquitetura do Sistema — Base de Conhecimento para Agente de IA

## Contexto

Este documento descreve a arquitetura do projeto de automação **Hub de Leitura** para orientar um agente de IA na geração de artefatos de teste. Leia este documento antes de produzir qualquer spec, page object ou fixture.

---

## Aplicação Sob Teste

**Nome:** Hub de Leitura  
**Tipo:** Aplicação web SPA-like com HTML + JavaScript puro + Bootstrap 5  
**URL:** `http://localhost:3000` (variável de ambiente `BASE_URL`)  
**Idioma da UI:** Português (pt-BR)

### Mapa de Páginas

| Rota | Propósito | Page Object |
|---|---|---|
| `/index.html` | Home / Landing page | `HomePage.ts` |
| `/login.html` | Autenticação | `LoginPage.ts` |
| `/register.html` | Criação de conta | `RegisterPage.ts` |
| `/catalog.html` | Listagem de livros | `CatalogPage.ts` |
| `/dashboard.html` | Área do usuário | — |
| `/admin-dashboard.html` | Área administrativa | — |

---

## Stack de Automação

| Componente | Tecnologia |
|---|---|
| Framework de testes | Playwright 1.49+ |
| Linguagem | TypeScript 5+ |
| Padrão de design | Page Object Model (POM) |
| Gerenciamento de dados | Variáveis de ambiente (.env) |
| Relatórios | HTML (playwright) + JUnit XML |
| Evidências | Screenshots por step + Vídeo em falha |

---

## Estrutura de Diretórios

```
pages/                  → Page Objects (um por página da aplicação)
tests/
  e2e/
    auth/               → Specs de autenticação (login, cadastro)
    catalog/            → Specs do catálogo de livros
  fixtures/             → Fixtures customizadas com injeção de POM
support/
  data/                 → Dados de teste lidos do .env
docs/                   → Documentação humana
knowledge/              → Base de conhecimento para agente de IA
```

---

## Padrão de Page Object

Cada Page Object:
- Recebe `Page` no construtor
- Declara todos os `Locator` como `readonly`
- Expõe métodos de alto nível (ex: `login()`, `search()`)
- Nunca contém `expect()` ou asserções
- Exportado por `pages/index.ts`

```typescript
import { Page, Locator } from '@playwright/test';

export class NovaPagina {
  readonly page: Page;
  readonly elemento: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elemento = page.locator('#id-do-elemento');
  }

  async goto() { await this.page.goto('/rota.html'); }
  async acao(valor: string) { await this.elemento.fill(valor); }
}
```

---

## Padrão de Spec

- Importa de `../../fixtures/base.fixture`
- Usa `test.describe` para agrupar por funcionalidade
- Sub-grupos: `Cenários Positivos` e `Cenários Negativos`
- Cada teste começa com `CT{NNN} - {Descrição em pt-BR}`
- Inclui `page.screenshot()` antes e após a ação principal

```typescript
import { test, expect } from '../../fixtures/base.fixture';
import { usuarios } from '../../../support/data/usuarios';

test.describe('Módulo - Funcionalidade', () => {
  test.describe('Cenários Positivos', () => {
    test('CT001 - Descrição clara', async ({ loginPage, page }) => {
      await page.screenshot({ path: 'test-results/screenshots/ct001-inicio.png' });
      await loginPage.login(usuarios.admin.email, usuarios.admin.password);
      await expect(loginPage.alertContainer).toContainText('sucesso');
      await page.screenshot({ path: 'test-results/screenshots/ct001-resultado.png' });
    });
  });
});
```

---

## Seletores dos Elementos Principais

| Elemento | Seletor CSS | Página |
|---|---|---|
| E-mail | `#email` | Login, Cadastro |
| Senha | `#password` | Login, Cadastro |
| Confirmar senha | `#confirm-password` | Cadastro |
| Nome | `#name` | Cadastro |
| Telefone | `#phone` | Cadastro |
| Termos | `#terms-agreement` | Cadastro |
| Botão login | `#login-btn` | Login |
| Botão cadastrar | `#register-btn` | Cadastro |
| Alerta | `#alert-container` | Login, Cadastro |
| Busca | `#search-input` | Catálogo |
| Filtro categoria | `#category-filter` | Catálogo |
| Filtro editora | `#editor-filter` | Catálogo |
| Filtro disponibilidade | `#availability-filter` | Catálogo |
| Lista de livros | `#book-list` | Catálogo |
| Contador de resultados | `#results-count` | Catálogo |
| Visualização grade | `#view-grid` | Catálogo |
| Visualização lista | `#view-list` | Catálogo |

---

## Dados de Teste Disponíveis

Importar de `support/data/usuarios.ts`:

```typescript
import { usuarios } from '../../../support/data/usuarios';

// usuarios.admin    → { email, password, nome }
// usuarios.padrao   → { email, password, nome }
// usuarios.invalido → { email, password }
// usuarios.novoRegistro → { nome, email, phone, password, confirmPassword }
```

---

## Credenciais Demo da Aplicação

| Perfil | E-mail | Senha | Redirecionamento |
|---|---|---|---|
| Admin | `admin@biblioteca.com` | `admin123` | `/admin-dashboard.html` |
| Usuário | `usuario@teste.com` | `user123` | `/dashboard.html` |
