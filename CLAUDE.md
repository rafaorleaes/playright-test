# CLAUDE.md — Contexto para o Agente Claude Code

## O que é este projeto?

Suite de testes automatizados E2E para o **Hub de Leitura** (`http://localhost:3000`), uma plataforma de livros em português (pt-BR).

**Stack:** Playwright + TypeScript + Page Object Model.

---

## Regras Obrigatórias

1. Leia `knowledge/arquitetura-do-sistema.md` e `knowledge/padroes-de-automacao.md` antes de gerar qualquer artefato.
2. **Nunca** hardcode credenciais. Use sempre `support/data/usuarios.ts`.
3. Specs sempre em `tests/e2e/{domínio}/` com extensão `.spec.ts`.
4. Importar `test` e `expect` de `tests/fixtures/base.fixture.ts`, não do `@playwright/test`.
5. Descrições dos testes (`test.describe`, `test()`) em **pt-BR**.
6. Nomes de variáveis, funções e classes em **inglês**.
7. Incluir screenshots em pelo menos 2 pontos por cenário.
8. Número de CT sequencial — verificar o último CT existente antes de numerar.

---

## Estrutura de Diretórios Relevante

```
pages/          → Page Objects (um por página)
tests/e2e/      → Specs organizados por domínio
support/data/   → Dados de teste
docs/           → Documentação humana
knowledge/      → RAG para o agente
```

---

## Contas Disponíveis para Testes

| Perfil | E-mail | Senha | Destino pós-login |
|---|---|---|---|
| Admin | `admin@biblioteca.com` | `admin123` | `/admin-dashboard.html` |
| Usuário | `usuario@teste.com` | `user123` | `/dashboard.html` |

---

## Seletores Principais

| Elemento | Seletor | Página |
|---|---|---|
| Email | `#email` | Login, Cadastro |
| Senha | `#password` | Login, Cadastro |
| Botão login | `#login-btn` | Login |
| Botão cadastrar | `#register-btn` | Cadastro |
| Alerta | `#alert-container` | Login, Cadastro |
| Campo de busca | `#search-input` | Catálogo |
| Lista de livros | `#book-list` | Catálogo |

---

## Casos de Teste Existentes

- CT001–CT011: Login (`tests/e2e/auth/login.spec.ts`)
- CT012–CT021: Cadastro (`tests/e2e/auth/registro.spec.ts`)
- CT022–CT030: Catálogo (`tests/e2e/catalog/catalogo.spec.ts`)

Próximo CT disponível: **CT031**
