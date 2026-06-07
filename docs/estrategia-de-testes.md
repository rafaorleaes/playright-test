# Estratégia de Testes

## Objetivo

Garantir a qualidade funcional das principais jornadas do usuário no **Hub de Leitura** através de testes automatizados E2E, cobrindo tanto os fluxos esperados (positivos) quanto os casos de falha e limite (negativos).

---

## Pirâmide de Testes

```
          /\
         /  \    E2E (este projeto)
        / UI \   Playwright - jornadas de usuário
       /──────\
      /        \  Integração (futuro)
     / API/Comp \  Testes de contrato / componentes
    /────────────\
   /              \  Unitários (futuro)
  /   Unit Tests   \  Funções e utilitários isolados
 /──────────────────\
```

Este projeto foca na **camada E2E**, validando a experiência completa do usuário no browser.

---

## Domínios Cobertos

| Domínio | Arquivo | Cenários |
|---|---|---|
| Login | `tests/e2e/auth/login.spec.ts` | CT001–CT011 |
| Cadastro | `tests/e2e/auth/registro.spec.ts` | CT012–CT021 |
| Catálogo | `tests/e2e/catalog/catalogo.spec.ts` | CT022–CT030 |

---

## Tipos de Cenários

### Cenários Positivos (Happy Path)
Validam o comportamento esperado quando o usuário age corretamente:
- Login com credenciais válidas
- Cadastro completo e correto
- Busca e filtro de livros com resultados

### Cenários Negativos (Sad Path)
Validam como a aplicação se comporta diante de entradas inválidas ou situações de erro:
- Campos obrigatórios em branco
- Formatos inválidos (e-mail, senha curta)
- Credenciais incorretas
- Termos não aceitos
- Buscas sem resultado
- Injeção de caracteres especiais (XSS básico)

---

## Evidências e Rastreabilidade

- Cada cenário captura **screenshots** em pontos-chave (antes da ação, após o resultado)
- Screenshots são salvas em `test-results/screenshots/CT{número}-{descricao}.png`
- Relatório HTML gerado em `playwright-report/`
- Relatório JUnit XML gerado em `test-results/junit.xml` (para integração com CI)

---

## Critérios de Falha

Um teste é considerado **falho** quando:
- A asserção (`expect`) não é satisfeita
- Um elemento esperado não aparece dentro do timeout configurado (10s)
- A navegação não ocorre dentro do tempo esperado (30s)
- A aplicação retorna erro inesperado

---

## Configuração de Ambiente

| Configuração | Desenvolvimento | CI |
|---|---|---|
| Retries | 0 | 2 |
| Workers | Paralelo | 1 |
| Browser | Chromium | Chromium |
| Screenshots | Sempre | Sempre |
| Vídeo | Em falha | Em falha |
| Trace | Em falha | Em falha |

---

## Nomenclatura dos Testes

```
CT{NNN} - {Descrição clara em pt-BR}

Exemplos:
CT001 - Login com credenciais de administrador válidas
CT010 - Login com credenciais incorretas
CT028 - Busca por termo inexistente não exibe livros
```
