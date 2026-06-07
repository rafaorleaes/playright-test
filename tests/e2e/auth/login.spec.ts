import { test, expect } from '../../fixtures/base.fixture';
import { usuarios } from '../../../support/data/usuarios';

test.describe('Login - Hub de Leitura', () => {

  test.describe('Cenários Positivos', () => {

    test('CT001 - Login com credenciais de administrador válidas', async ({ loginPage, page }) => {
      await page.screenshot({ path: 'test-results/screenshots/ct001-login-admin-inicio.png' });

      await loginPage.login(usuarios.admin.email, usuarios.admin.password);

      await expect(loginPage.alertContainer).toContainText('Login realizado com sucesso');
      await page.screenshot({ path: 'test-results/screenshots/ct001-login-admin-sucesso.png' });

      await page.waitForURL(/dashboard/);
      await page.screenshot({ path: 'test-results/screenshots/ct001-login-admin-dashboard.png' });
    });

    test('CT002 - Login com credenciais de usuário padrão válidas', async ({ loginPage, page }) => {
      await page.screenshot({ path: 'test-results/screenshots/ct002-login-usuario-inicio.png' });

      await loginPage.login(usuarios.padrao.email, usuarios.padrao.password);

      await expect(loginPage.alertContainer).toContainText('Login realizado com sucesso');
      await page.screenshot({ path: 'test-results/screenshots/ct002-login-usuario-sucesso.png' });

      await page.waitForURL(/dashboard/);
      await page.screenshot({ path: 'test-results/screenshots/ct002-login-usuario-dashboard.png' });
    });

    test('CT003 - Preenchimento automático via botão de conta demo', async ({ loginPage, page }) => {
      await loginPage.clickDemoAccount(usuarios.admin.email);

      await expect(loginPage.emailInput).toHaveValue(usuarios.admin.email);
      await expect(loginPage.passwordInput).toHaveValue(usuarios.admin.password);
      await page.screenshot({ path: 'test-results/screenshots/ct003-demo-preenchido.png' });
    });

    test('CT004 - Toggle de visibilidade da senha', async ({ loginPage, page }) => {
      await loginPage.fillPassword('minha_senha_secreta');

      await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
      await page.screenshot({ path: 'test-results/screenshots/ct004-senha-oculta.png' });

      await loginPage.togglePasswordVisibility();

      await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
      await page.screenshot({ path: 'test-results/screenshots/ct004-senha-visivel.png' });
    });

    test('CT005 - Página de login exibe todos os elementos obrigatórios', async ({ loginPage, page }) => {
      await expect(loginPage.emailInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
      await expect(loginPage.catalogLink).toBeVisible();
      await expect(loginPage.registerLink).toBeVisible();
      await page.screenshot({ path: 'test-results/screenshots/ct005-elementos-visíveis.png' });
    });

  });

  test.describe('Cenários Negativos', () => {

    test('CT006 - Login com e-mail inválido (formato incorreto)', async ({ loginPage, page }) => {
      await loginPage.fillEmail('email-sem-arroba.com');
      await loginPage.fillPassword(usuarios.admin.password);
      await loginPage.submit();

      await expect(loginPage.emailInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct006-email-invalido.png' });
    });

    test('CT007 - Login com e-mail em branco', async ({ loginPage, page }) => {
      await loginPage.fillPassword(usuarios.admin.password);
      await loginPage.submit();

      await expect(loginPage.emailInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct007-email-vazio.png' });
    });

    test('CT008 - Login com senha em branco', async ({ loginPage, page }) => {
      await loginPage.fillEmail(usuarios.admin.email);
      await loginPage.submit();

      await expect(loginPage.passwordInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct008-senha-vazia.png' });
    });

    test('CT009 - Login com campos e-mail e senha em branco', async ({ loginPage, page }) => {
      await loginPage.submit();

      await expect(loginPage.emailInput).toHaveClass(/is-invalid/);
      await expect(loginPage.passwordInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct009-campos-vazios.png' });
    });

    test('CT010 - Login com credenciais incorretas', async ({ loginPage, page }) => {
      await loginPage.login(usuarios.invalido.email, usuarios.invalido.password);

      await expect(loginPage.alertContainer).toBeVisible();
      await expect(loginPage.alertContainer).toHaveClass(/alert-danger/);
      await page.screenshot({ path: 'test-results/screenshots/ct010-credenciais-erradas.png' });
    });

    test('CT011 - Login com senha incorreta para usuário existente', async ({ loginPage, page }) => {
      await loginPage.login(usuarios.admin.email, 'senha_incorreta_123');

      await expect(loginPage.alertContainer).toBeVisible();
      await expect(loginPage.alertContainer).toHaveClass(/alert-danger/);
      await page.screenshot({ path: 'test-results/screenshots/ct011-senha-errada.png' });
    });

  });

});
