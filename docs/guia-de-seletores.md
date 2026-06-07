# Boas Práticas para Criação e Manutenção de Seletores

## Prioridade de Seletores

Siga esta ordem de preferência ao escolher seletores, do mais estável ao menos estável:

```
1. data-testid          → mais resiliente, criado para automação
2. id="..."             → estável se não gerado dinamicamente
3. role + name          → acessibilidade + semântica
4. label (texto)        → legível e orientado ao usuário
5. classe CSS funcional → somente se semântica (ex: .btn-primary)
6. XPath / nth-child    → último recurso, muito frágil
```

---

## Exemplos no Projeto

### Preferido — por ID (estável)
```typescript
// LoginPage.ts
this.emailInput = page.locator('#email');
this.loginButton = page.locator('#login-btn');
```

### Preferido — por atributo semântico
```typescript
// CatalogPage.ts
this.searchInput = page.locator('#search-input');
this.categoryFilter = page.locator('#category-filter');
```

### Aceitável — por texto com contexto
```typescript
// HomePage.ts
this.exploreCatalogButton = page.locator('button', { hasText: 'Explorar Catálogo' });
```

### Aceitável — combinação de seletor + filtro
```typescript
// LoginPage.ts
const demoBtn = page.locator('.demo-account')
  .filter({ hasText: email })
  .locator('button');
```

---

## Regras de Ouro

### 1. Nunca use seletores baseados em posição
```typescript
// ERRADO — quebra se a ordem dos elementos mudar
page.locator('button').nth(2);
page.locator('div > div > span:first-child');

// CERTO — use ID ou atributo semântico
page.locator('#login-btn');
```

### 2. Nunca use classes de estilo
```typescript
// ERRADO — classes de estilo mudam com refatoração de CSS
page.locator('.text-blue-600.font-bold.mb-2');

// CERTO — use a classe funcional ou ID
page.locator('.btn-primary');
page.locator('#results-count');
```

### 3. Encapsule todos os seletores nos Page Objects
```typescript
// ERRADO — seletor no spec
await page.locator('#email').fill('usuario@email.com');

// CERTO — use o método do Page Object
await loginPage.fillEmail('usuario@email.com');
```

### 4. Prefira locators do Playwright sobre CSS puro quando possível
```typescript
// Bom
page.getByRole('button', { name: 'Entrar' });
page.getByLabel('Email');
page.getByPlaceholder('seu@email.com');
```

---

## Manutenção de Seletores

Quando um seletor quebra:
1. Verifique se o `id` foi alterado no HTML
2. Verifique se o elemento foi substituído por outro componente
3. Atualize **somente o Page Object**, nunca o spec diretamente
4. Considere solicitar um `data-testid` ao time de desenvolvimento

---

## Seletores do Projeto

| Elemento | Seletor | Página |
|---|---|---|
| Campo e-mail | `#email` | Login, Cadastro |
| Campo senha | `#password` | Login, Cadastro |
| Botão login | `#login-btn` | Login |
| Botão cadastrar | `#register-btn` | Cadastro |
| Alerta | `#alert-container` | Login, Cadastro |
| Busca de livros | `#search-input` | Catálogo |
| Filtro categoria | `#category-filter` | Catálogo |
| Filtro disponibilidade | `#availability-filter` | Catálogo |
| Lista de livros | `#book-list` | Catálogo |
