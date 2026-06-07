# Visão Geral do Projeto

## O que é este projeto?

Este projeto é uma suite de testes automatizados E2E (End-to-End) para o **Hub de Leitura**, uma plataforma digital de livros que permite aos usuários explorar um catálogo literário, criar conta e realizar login.

A automação foi desenvolvida com **Playwright** e **TypeScript**, seguindo o padrão **Page Object Model (POM)** para garantir manutenibilidade e legibilidade.

---

## Aplicação Sob Teste

| Propriedade | Valor |
|---|---|
| Nome | Hub de Leitura |
| URL Base | `http://localhost:3000` |
| Tecnologia | HTML + JavaScript + Bootstrap 5 |
| Idioma | Português (pt-BR) |

### Páginas disponíveis

| Página | Rota | Descrição |
|---|---|---|
| Home | `/index.html` | Página inicial com hero, estatísticas e catálogo em destaque |
| Login | `/login.html` | Autenticação de usuários |
| Cadastro | `/register.html` | Criação de nova conta |
| Catálogo | `/catalog.html` | Listagem, busca e filtro de livros |
| Dashboard | `/dashboard.html` | Painel do usuário autenticado |
| Admin | `/admin-dashboard.html` | Painel administrativo |

---

## Contas de Teste Disponíveis

| Perfil | E-mail | Senha | Acesso |
|---|---|---|---|
| Administrador | `admin@biblioteca.com` | `admin123` | `/admin-dashboard.html` |
| Usuário Padrão | `usuario@teste.com` | `user123` | `/dashboard.html` |

---

## Cobertura de Testes

O projeto cobre os seguintes domínios:

- **Autenticação** (`tests/e2e/auth/`) — Login e Cadastro
- **Catálogo** (`tests/e2e/catalog/`) — Busca, filtros e visualização

Total: **30 casos de teste** (CT001 a CT030), divididos entre cenários positivos e negativos.
