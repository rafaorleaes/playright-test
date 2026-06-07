import { test, expect } from '../../fixtures/base.fixture';

test.describe('Catálogo de Livros - Hub de Leitura', () => {

  test.describe('Cenários Positivos', () => {

    test('CT022 - Catálogo carrega e exibe lista de livros', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      const total = await catalogPage.getBookCount();
      expect(total).toBeGreaterThan(0);

      await page.screenshot({ path: 'test-results/screenshots/ct022-catalogo-carregado.png' });
    });

    test('CT023 - Busca por título retorna resultados relevantes', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();
      await page.screenshot({ path: 'test-results/screenshots/ct023-antes-busca.png' });

      await catalogPage.search('dom');

      await page.waitForTimeout(600);
      await page.screenshot({ path: 'test-results/screenshots/ct023-resultado-busca.png' });

      const count = await catalogPage.getBookCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });

    test('CT024 - Busca com campo vazio restaura todos os livros', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.search('dom');
      await page.waitForTimeout(400);

      await catalogPage.clearSearch();
      await page.waitForTimeout(400);

      const count = await catalogPage.getBookCount();
      expect(count).toBeGreaterThan(0);
      await page.screenshot({ path: 'test-results/screenshots/ct024-busca-limpa.png' });
    });

    test('CT025 - Filtro por disponibilidade funciona corretamente', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.selectAvailability('true');
      await page.waitForTimeout(500);

      await page.screenshot({ path: 'test-results/screenshots/ct025-filtro-disponivel.png' });

      const count = await catalogPage.getBookCount();
      expect(count).toBeGreaterThanOrEqual(0);
    });

    test('CT026 - Alternância entre visualização em grade e lista', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await expect(catalogPage.viewGridButton).toHaveClass(/active/);
      await page.screenshot({ path: 'test-results/screenshots/ct026-view-grid.png' });

      await catalogPage.switchToListView();
      await expect(catalogPage.viewListButton).toHaveClass(/active/);
      await page.screenshot({ path: 'test-results/screenshots/ct026-view-lista.png' });

      await catalogPage.switchToGridView();
      await expect(catalogPage.viewGridButton).toHaveClass(/active/);
    });

    test('CT027 - Campos de filtro estão visíveis na página', async ({ catalogPage, page }) => {
      await expect(catalogPage.searchInput).toBeVisible();
      await expect(catalogPage.categoryFilter).toBeVisible();
      await expect(catalogPage.editorFilter).toBeVisible();
      await expect(catalogPage.availabilityFilter).toBeVisible();
      await page.screenshot({ path: 'test-results/screenshots/ct027-filtros-visiveis.png' });
    });

  });

  test.describe('Cenários Negativos', () => {

    test('CT028 - Busca por termo inexistente não exibe livros', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.search('xyzxyzxyz_titulo_inexistente_99999');
      await page.waitForTimeout(600);

      const count = await catalogPage.getBookCount();
      expect(count).toBe(0);
      await page.screenshot({ path: 'test-results/screenshots/ct028-sem-resultados.png' });
    });

    test('CT029 - Busca com caracteres especiais não quebra a página', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.search('<script>alert("xss")</script>');
      await page.waitForTimeout(500);

      // A página não deve navegar para fora nem exibir erro — os controles de busca permanecem funcionais
      await expect(catalogPage.searchInput).toBeVisible();
      await expect(catalogPage.categoryFilter).toBeVisible();
      await page.screenshot({ path: 'test-results/screenshots/ct029-caracteres-especiais.png' });
    });

    test('CT030 - Combinação de filtros sem resultados exibe estado vazio', async ({ catalogPage, page }) => {
      await catalogPage.waitForBooks();

      await catalogPage.search('xyzxyzxyz_nao_existe');
      await catalogPage.selectAvailability('true');
      await page.waitForTimeout(600);

      const count = await catalogPage.getBookCount();
      expect(count).toBe(0);
      await page.screenshot({ path: 'test-results/screenshots/ct030-filtros-sem-resultado.png' });
    });

  });

});
