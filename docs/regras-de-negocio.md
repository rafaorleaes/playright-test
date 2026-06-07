# Regras de Negócio

Este documento descreve as regras de negócio da aplicação **Hub de Leitura** relevantes para a automação de testes.

---

## Autenticação (Login)

### RN-001 — Validação de e-mail
- O campo e-mail é **obrigatório**
- Deve seguir o formato `usuario@dominio.com`
- Formato inválido exibe a classe `is-invalid` no campo e bloqueia o envio

### RN-002 — Validação de senha no login
- A senha é **obrigatória**
- Campo vazio exibe a classe `is-invalid` e bloqueia o envio
- Não há validação de comprimento mínimo na tela de login

### RN-003 — Resposta de login
- Credenciais válidas: retorna `{ token, id, name, isAdmin }` via `POST /api/login`
- Credenciais inválidas: retorna mensagem de erro; alerta com classe `alert-danger` é exibido
- Sucesso: alerta com classe `alert-success` é exibido, seguido de redirecionamento após 1 segundo

### RN-004 — Redirecionamento pós-login
- Usuário **admin** (`isAdmin = true`) → `/admin-dashboard.html`
- Usuário **padrão** (`isAdmin = false`) → `/dashboard.html`
- Se houver parâmetro `?redirect=URL` na query string, usa esse destino

### RN-005 — Visibilidade da senha
- Botão de toggle alterna o atributo `type` do campo senha entre `password` e `text`

---

## Cadastro (Registro)

### RN-006 — Campos obrigatórios no cadastro
- **Nome completo**: obrigatório
- **E-mail**: obrigatório, formato válido
- **Telefone**: opcional
- **Senha**: obrigatória, mínimo **6 caracteres**
- **Confirmação de senha**: obrigatória, deve ser **idêntica** à senha
- **Aceitar termos**: obrigatório (checkbox)

### RN-007 — Validação de senha no cadastro
- Senha com menos de 6 caracteres marca o campo como `is-invalid`
- Senhas divergentes marcam o campo de confirmação como `is-invalid`

### RN-008 — Termos de uso
- O botão de submissão não deve completar o cadastro sem aceitar os termos

---

## Catálogo

### RN-009 — Busca de livros
- A busca é feita por título, autor ou ISBN (campo `#search-input`)
- A busca é disparada ao pressionar Enter ou ao modificar o campo
- Resultado sem correspondência: lista vazia (nenhum card exibido)

### RN-010 — Filtros de catálogo
- Filtros disponíveis: Categoria (`#category-filter`), Editora (`#editor-filter`), Disponibilidade (`#availability-filter`)
- Múltiplos filtros podem ser aplicados simultaneamente
- Botão "Remover todos" (`#clear-filters`) reseta todos os filtros

### RN-011 — Visualização do catálogo
- Alternância entre Grade (`#view-grid`) e Lista (`#view-list`)
- O botão ativo possui a classe `active`

---

## Segurança

### RN-012 — Proteção contra XSS
- A aplicação não deve executar scripts injetados via campos de busca ou formulários
- Inputs com `<script>` devem ser tratados como texto, sem execução

### RN-013 — Sem credenciais no código-fonte
- Toda credencial de acesso deve vir de variáveis de ambiente definidas no `.env`
