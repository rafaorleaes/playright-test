# Fluxo de Desenvolvimento e Manutenção

## Adicionando um Novo Teste

### 1. Identifique o domínio
Determine qual pasta usar:
- Autenticação → `tests/e2e/auth/`
- Catálogo → `tests/e2e/catalog/`
- Novo domínio → crie `tests/e2e/{domínio}/`

### 2. Crie ou atualize o Page Object
Se a funcionalidade usa uma página nova, crie o Page Object correspondente:

```bash
# Criar novo Page Object
touch pages/NovaPagina.ts
```

Adicione a exportação no `pages/index.ts`.

### 3. Adicione a fixture (se necessário)
Se o Page Object precisa de navegação automática, adicione-o em `tests/fixtures/base.fixture.ts`.

### 4. Escreva o caso de teste
Crie ou adicione no spec correspondente:
- Use o próximo número CT disponível
- Divida em `Cenários Positivos` e `Cenários Negativos`
- Inclua screenshots em pontos-chave

### 5. Adicione dados de teste
Se o novo cenário requer novos dados, adicione em `support/data/usuarios.ts` ou crie um novo arquivo em `support/data/`.

---

## Executando os Testes

```bash
# Todos os testes
npm test

# Com interface gráfica
npm run test:ui

# Apenas autenticação
npm run test:auth

# Apenas catálogo
npm run test:catalog

# Com browser visível
npm run test:headed

# Modo debug (passo a passo)
npm run test:debug

# Abrir relatório HTML
npm run test:report
```

---

## Mantendo Testes Existentes

### Quando um seletor quebra
1. Inspecione o elemento no browser com DevTools
2. Identifique o novo `id` ou atributo
3. Atualize **somente** o Page Object correspondente
4. Execute o teste afetado para confirmar a correção

### Quando a regra de negócio muda
1. Atualize `docs/regras-de-negocio.md`
2. Ajuste o Page Object se a interface mudou
3. Ajuste o spec se o comportamento esperado mudou

### Quando um novo campo é adicionado
1. Adicione o `Locator` no Page Object
2. Crie um método de interação se necessário
3. Escreva caso de teste cobrindo o novo campo

---

## Geração de Relatórios e Evidências

Após a execução, os artefatos ficam disponíveis em:

```
playwright-report/     → Relatório HTML interativo
test-results/
  ├── junit.xml        → Relatório JUnit para CI/CD
  ├── screenshots/     → Screenshots por caso de teste
  └── *.webm           → Vídeos (somente em falha)
```

Para abrir o relatório HTML:
```bash
npm run test:report
```

---

## Integração com MCP e Agente de IA

Este projeto usa o servidor **Playwright MCP** configurado em `.vscode/mcp.json`.

O agente de IA pode:
- Navegar no browser e inspecionar elementos
- Sugerir seletores com base na estrutura do DOM
- Gerar novos casos de teste a partir de histórias de usuário
- Executar testes interativamente

Para que o agente gere testes adequados, forneça:
1. A **História de Usuário** (formato padrão)
2. O **domínio** (login, cadastro, catálogo)
3. O **tipo de cenário** (positivo, negativo, ou ambos)

O agente consultará os documentos em `docs/` e `knowledge/` para seguir os padrões do projeto.
