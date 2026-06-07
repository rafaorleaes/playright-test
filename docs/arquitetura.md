# Arquitetura da Solução

## Visão Geral

```
playright-test/
├── pages/                  # Page Objects (POM)
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── CatalogPage.ts
│   ├── HomePage.ts
│   └── index.ts            # Barrel export
├── tests/
│   ├── e2e/                # Specs organizados por domínio
│   │   ├── auth/
│   │   │   ├── login.spec.ts
│   │   │   └── registro.spec.ts
│   │   └── catalog/
│   │       └── catalogo.spec.ts
│   └── fixtures/
│       └── base.fixture.ts # Fixtures customizadas com injeção de POM
├── support/
│   └── data/
│       └── usuarios.ts     # Dados de teste centralizados
├── docs/                   # Documentação do projeto
├── knowledge/              # Base de conhecimento (RAG)
├── .env                    # Variáveis de ambiente (não versionado)
├── .env.example            # Modelo de variáveis
├── playwright.config.ts    # Configuração central do Playwright
└── tsconfig.json           # Configuração TypeScript
```

---

## Camadas da Arquitetura

### 1. Camada de Configuração
- `playwright.config.ts`: define baseURL, reporters, browsers, timeouts e estratégia de artifacts
- `.env` / `.env.example`: externaliza credenciais e URLs do ambiente

### 2. Camada de Dados
- `support/data/usuarios.ts`: dados de usuários lidos das variáveis de ambiente; nunca hardcoded nos specs

### 3. Camada de Abstração (Page Objects)
- Cada página da aplicação tem uma classe correspondente em `pages/`
- Os Page Objects encapsulam seletores e ações, isolando os testes de mudanças no HTML
- Exportação centralizada via `pages/index.ts`

### 4. Camada de Fixtures
- `tests/fixtures/base.fixture.ts`: estende o `test` do Playwright com instâncias pré-navegadas dos Page Objects
- Elimina boilerplate nos specs (sem `goto()` manual em cada teste)

### 5. Camada de Testes
- Specs organizados por domínio de negócio (auth, catalog)
- Nomenclatura `CT{número}` para rastreabilidade
- Screenshots em pontos-chave de cada cenário

---

## Fluxo de Execução

```
npx playwright test
       │
       ▼
playwright.config.ts  ──►  carrega .env  ──►  define baseURL
       │
       ▼
base.fixture.ts  ──►  instancia Page Object  ──►  navega para a página
       │
       ▼
*.spec.ts  ──►  executa ações via POM  ──►  captura screenshots
       │
       ▼
Relatório HTML + JUnit XML + Screenshots em test-results/
```

---

## Decisões de Arquitetura

| Decisão | Motivo |
|---|---|
| Page Object Model | Isolamento entre lógica de teste e estrutura do HTML |
| Fixtures customizadas | Reduz repetição e garante estado consistente por teste |
| Dados via `.env` | Nenhuma credencial no código-fonte |
| Screenshots sempre ativas | Evidência visual de cada passo dos cenários |
| Organização por domínio | Facilita localização e manutenção dos testes |
