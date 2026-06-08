# Hub de Leitura — Automação de Testes E2E

Suite de testes automatizados end-to-end para o **Hub de Leitura**, desenvolvida com **Playwright** e **TypeScript**, seguindo o padrão **Page Object Model** e integrada ao **MCP (Model Context Protocol)** para uso com agentes de IA.

---

## Objetivo

Garantir a qualidade funcional das principais jornadas do usuário na plataforma Hub de Leitura através de testes automatizados E2E, com geração automática de evidências e relatórios.

---

## Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|---|---|---|
| [Playwright](https://playwright.dev) | 1.49+ | Framework de automação E2E |
| TypeScript | 5.7+ | Tipagem estática |
| Node.js | 18+ | Ambiente de execução |
| dotenv | 16+ | Gerenciamento de variáveis de ambiente |
| `@playwright/mcp` | latest | Integração com agentes de IA via MCP |

---

## Pré-requisitos

- **Node.js** 18 ou superior — [nodejs.org](https://nodejs.org)
- **npm** 9 ou superior (incluído no Node.js)
- Aplicação **Hub de Leitura** rodando em `http://localhost:3000`

---

## Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/rafaorleaes/playright-test.git
cd playright-test

# 2. Instale as dependências
npm install

# 3. Instale os browsers do Playwright
npm run install:browsers
```

---

## Configuração do Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

Edite o `.env` conforme seu ambiente:

```env
BASE_URL=http://localhost:3000
ADMIN_EMAIL=admin@biblioteca.com
ADMIN_PASSWORD=admin123
USER_EMAIL=usuario@teste.com
USER_PASSWORD=user123
NODE_ENV=development
```

> **Importante:** Nunca commite o arquivo `.env`. Ele já está no `.gitignore`.

---

## Execução dos Testes

```bash
# Todos os testes (modo headless)
npm test

# Com interface gráfica Playwright UI
npm run test:ui

# Com browser visível
npm run test:headed

# Apenas testes de autenticação
npm run test:auth

# Apenas testes de catálogo
npm run test:catalog

# Modo debug (passo a passo)
npm run test:debug

# Abrir relatório HTML após execução
npm run test:report
```

---

## Estrutura de Pastas

```
playright-test/
├── .vscode/
│   └── mcp.json               # Configuração do servidor MCP
├── docs/                      # Documentação do projeto
│   ├── visao-geral.md
│   ├── arquitetura.md
│   ├── regras-de-negocio.md
│   ├── estrategia-de-testes.md
│   ├── guia-de-seletores.md
│   ├── convencoes-e-padroes.md
│   └── fluxo-de-desenvolvimento.md
├── knowledge/                 # Base de conhecimento para agente de IA (RAG)
│   ├── arquitetura-do-sistema.md
│   └── padroes-de-automacao.md
├── pages/                     # Page Object Model
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── CatalogPage.ts
│   ├── HomePage.ts
│   └── index.ts
├── tests/
│   ├── e2e/
│   │   ├── auth/
│   │   │   ├── login.spec.ts       # CT001–CT011
│   │   │   └── registro.spec.ts    # CT012–CT021
│   │   └── catalog/
│   │       └── catalogo.spec.ts    # CT022–CT030
│   └── fixtures/
│       └── base.fixture.ts
├── support/
│   └── data/
│       └── usuarios.ts        # Dados de teste via env vars
├── test-results/              # Artefatos gerados (gitignored)
│   ├── screenshots/           # Screenshots por caso de teste
│   └── junit.xml              # Relatório JUnit para CI/CD
├── playwright-report/         # Relatório HTML interativo (gitignored)
├── .env.example               # Modelo de variáveis de ambiente
├── .gitignore
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Cobertura de Testes

| Módulo | Spec | Positivos | Negativos | Total |
|---|---|---|---|---|
| Login | `login.spec.ts` | CT001–CT005 | CT006–CT011 | 11 |
| Cadastro | `registro.spec.ts` | CT012–CT015 | CT016–CT021 | 10 |
| Catálogo | `catalogo.spec.ts` | CT022–CT027 | CT028–CT030 | 9 |
| **Total** | | | | **30** |

---

## Configuração do MCP

O servidor MCP do Playwright está configurado em `.vscode/mcp.json`:

```json
{
  "servers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

O servidor MCP permite que agentes de IA como o Claude Code:
- Naveguem na aplicação via browser
- Inspecionem elementos do DOM
- Gerem e executem testes interativamente

---

## Utilização do Agente de IA

Para usar o agente de IA na geração de testes:

1. Certifique-se de que o servidor MCP está ativo (VS Code reconhece automaticamente)
2. Forneça uma **História de Usuário** ao agente
3. O agente consultará os documentos em `knowledge/` para seguir os padrões do projeto
4. Artefatos gerados seguirão as convenções de `docs/convencoes-e-padroes.md`

**Exemplo de prompt:**
```
Com base nos padrões do projeto, gere casos de teste para a seguinte história:
"Como usuário, quero buscar livros por autor para encontrar obras específicas."
```

---

## Documentação Complementar

| Documento | Descrição |
|---|---|
| [docs/visao-geral.md](docs/visao-geral.md) | Visão geral da aplicação e cobertura |
| [docs/arquitetura.md](docs/arquitetura.md) | Arquitetura e decisões técnicas |
| [docs/regras-de-negocio.md](docs/regras-de-negocio.md) | Regras de negócio testadas |
| [docs/estrategia-de-testes.md](docs/estrategia-de-testes.md) | Estratégia e critérios de qualidade |
| [docs/guia-de-seletores.md](docs/guia-de-seletores.md) | Boas práticas para seletores |
| [docs/convencoes-e-padroes.md](docs/convencoes-e-padroes.md) | Padrões de código e nomenclatura |
| [docs/fluxo-de-desenvolvimento.md](docs/fluxo-de-desenvolvimento.md) | Como adicionar e manter testes |
| [knowledge/arquitetura-do-sistema.md](knowledge/arquitetura-do-sistema.md) | RAG — Arquitetura para o agente |
| [knowledge/padroes-de-automacao.md](knowledge/padroes-de-automacao.md) | RAG — Padrões para o agente |
