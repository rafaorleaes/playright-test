# Padrões de Automação — Base de Conhecimento para Agente de IA

## Como Usar Este Documento

Este documento orienta o agente de IA a gerar testes de automação para o **Hub de Leitura** seguindo os padrões estabelecidos no projeto. Use-o em conjunto com `arquitetura-do-sistema.md`.

---

## Recebendo uma História de Usuário

Ao receber uma História de Usuário (US), siga este processo:

### 1. Identifique os critérios de aceite
Cada critério de aceite pode gerar pelo menos um caso de teste.

### 2. Defina os cenários
Para cada critério, identifique:
- **Cenário Positivo**: comportamento correto (happy path)
- **Cenário Negativo**: falha, limite, entrada inválida (sad path)

### 3. Determine o próximo número CT
Verifique o maior número CT existente nos specs e continue a partir dele.

### 4. Crie ou atualize o Page Object
Se a US envolve uma página ainda sem Page Object, crie-o antes de escrever o spec.

### 5. Gere o spec completo
Siga exatamente o padrão definido em `docs/convencoes-e-padroes.md`.

---

## Template de Caso de Teste Positivo

```typescript
test('CT{NNN} - {Ação esperada com sucesso}', async ({ {pageFix}, page }) => {
  // Screenshot inicial (estado antes da ação)
  await page.screenshot({ path: 'test-results/screenshots/ct{nnn}-inicio.png' });

  // Ação principal via Page Object
  await {pageFix}.{metodo}(parametros);

  // Asserção do resultado esperado
  await expect({elemento}).{matcher}({valor});

  // Screenshot do resultado
  await page.screenshot({ path: 'test-results/screenshots/ct{nnn}-resultado.png' });
});
```

---

## Template de Caso de Teste Negativo

```typescript
test('CT{NNN} - {Descrição da falha esperada}', async ({ {pageFix}, page }) => {
  // Preenche dados inválidos
  await {pageFix}.{metodo}(dadoInvalido);

  // Dispara a ação
  await {pageFix}.submit();

  // Valida feedback de erro
  await expect({campoInvalido}).toHaveClass(/is-invalid/);
  // ou
  await expect({alerta}).toHaveClass(/alert-danger/);

  // Screenshot da evidência
  await page.screenshot({ path: 'test-results/screenshots/ct{nnn}-erro.png' });
});
```

---

## Asserções Mais Usadas no Projeto

| Situação | Asserção |
|---|---|
| Campo com erro de validação | `expect(campo).toHaveClass(/is-invalid/)` |
| Mensagem de sucesso | `expect(alerta).toContainText('sucesso')` |
| Mensagem de erro | `expect(alerta).toHaveClass(/alert-danger/)` |
| Elemento visível | `expect(elemento).toBeVisible()` |
| Redirecionamento | `page.waitForURL(/dashboard/)` |
| Valor do campo | `expect(campo).toHaveValue('valor')` |
| Atributo do elemento | `expect(campo).toHaveAttribute('type', 'text')` |
| Classe ativa | `expect(botao).toHaveClass(/active/)` |
| Contagem de elementos | `expect(await lista.count()).toBeGreaterThan(0)` |

---

## Regras para Geração de Testes

1. **Nunca hardcode credenciais** — use `usuarios.admin`, `usuarios.padrao` etc.
2. **Sempre inclua screenshots** — mínimo 1 antes e 1 depois da ação principal
3. **Use apenas métodos do Page Object** — nunca interaja com `page.locator()` diretamente no spec
4. **Importe de `base.fixture`** — nunca importe `test` diretamente do `@playwright/test`
5. **Descrições em pt-BR** — todos os `test.describe` e `test()` em português
6. **Código em inglês** — variáveis, funções e classes em inglês

---

## Exemplo Completo — Nova US

**US:** "Como usuário, quero buscar livros por autor para encontrar obras de um escritor específico."

**Resultado esperado do agente:**

```typescript
test.describe('Busca por Autor - Catálogo', () => {

  test.describe('Cenários Positivos', () => {

    test('CT031 - Busca por autor retorna livros do autor', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();
      await page.screenshot({ path: 'test-results/screenshots/ct031-antes-busca-autor.png' });

      await catalogPage.search('Machado de Assis');
      await page.waitForTimeout(600);

      const count = await catalogPage.getBookCount();
      expect(count).toBeGreaterThan(0);
      await page.screenshot({ path: 'test-results/screenshots/ct031-resultado-autor.png' });
    });

  });

  test.describe('Cenários Negativos', () => {

    test('CT032 - Busca por autor inexistente não retorna resultados', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.search('Autor Inexistente XYZXYZ');
      await page.waitForTimeout(600);

      const count = await catalogPage.getBookCount();
      expect(count).toBe(0);
      await page.screenshot({ path: 'test-results/screenshots/ct032-autor-inexistente.png' });
    });

  });

});
```

---

## Checklist para Novos Artefatos

Antes de entregar um artefato gerado, verifique:

- [ ] Importações corretas (`base.fixture`, não `@playwright/test`)
- [ ] Dados de teste vindos de `support/data/usuarios.ts`
- [ ] Screenshots em pontos-chave com nome `ct{nnn}-{descricao}.png`
- [ ] Descrições dos testes em pt-BR
- [ ] Código (variáveis, métodos) em inglês
- [ ] Page Object atualizado se há novos elementos
- [ ] Exportação adicionada em `pages/index.ts` se Page Object é novo
- [ ] Nenhuma credencial hardcoded
- [ ] Número CT sequencial a partir do último existente
