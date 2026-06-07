import { test, expect } from '../../fixtures/base.fixture';
import { usuarios } from '../../../support/data/usuarios';

test.describe('Cadastro de Usuário - Hub de Leitura', () => {

  test.describe('Cenários Positivos', () => {

    test('CT012 - Página de cadastro exibe todos os campos obrigatórios', async ({ registerPage, page }) => {
      await expect(registerPage.nameInput).toBeVisible();
      await expect(registerPage.emailInput).toBeVisible();
      await expect(registerPage.phoneInput).toBeVisible();
      await expect(registerPage.passwordInput).toBeVisible();
      await expect(registerPage.confirmPasswordInput).toBeVisible();
      await expect(registerPage.termsCheckbox).toBeVisible();
      await expect(registerPage.registerButton).toBeVisible();
      await page.screenshot({ path: 'test-results/screenshots/ct012-campos-cadastro.png' });
    });

    test('CT013 - Cadastro com todos os campos preenchidos corretamente', async ({ registerPage, page }) => {
      const novoUsuario = {
        nome: 'Maria Souza Automação',
        email: `maria.${Date.now()}@email.com`,
        phone: '(11) 98765-4321',
        password: 'Senha@123',
        confirmPassword: 'Senha@123',
      };

      await registerPage.fillName(novoUsuario.nome);
      await registerPage.fillEmail(novoUsuario.email);
      await registerPage.fillPhone(novoUsuario.phone);
      await registerPage.fillPassword(novoUsuario.password);
      await registerPage.fillConfirmPassword(novoUsuario.confirmPassword);
      await registerPage.acceptTerms();

      await page.screenshot({ path: 'test-results/screenshots/ct013-formulario-preenchido.png' });

      await registerPage.submit();

      await page.screenshot({ path: 'test-results/screenshots/ct013-apos-submit.png' });
    });

    test('CT014 - Cadastro sem telefone (campo opcional)', async ({ registerPage, page }) => {
      await registerPage.fillName('Carlos Opcional');
      await registerPage.fillEmail(`carlos.${Date.now()}@email.com`);
      await registerPage.fillPassword('Senha@456');
      await registerPage.fillConfirmPassword('Senha@456');
      await registerPage.acceptTerms();

      await page.screenshot({ path: 'test-results/screenshots/ct014-sem-telefone.png' });

      await registerPage.submit();

      await page.screenshot({ path: 'test-results/screenshots/ct014-submit-sem-telefone.png' });
    });

    test('CT015 - Toggle de visibilidade da senha no cadastro', async ({ registerPage, page }) => {
      await registerPage.fillPassword('minha_senha');

      await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');
      await registerPage.togglePasswordButton.click();
      await expect(registerPage.passwordInput).toHaveAttribute('type', 'text');
      await page.screenshot({ path: 'test-results/screenshots/ct015-toggle-senha.png' });
    });

  });

  test.describe('Cenários Negativos', () => {

    test('CT016 - Cadastro com nome em branco', async ({ registerPage, page }) => {
      await registerPage.fillEmail(usuarios.novoRegistro.email);
      await registerPage.fillPassword(usuarios.novoRegistro.password);
      await registerPage.fillConfirmPassword(usuarios.novoRegistro.confirmPassword);
      await registerPage.acceptTerms();
      await registerPage.submit();

      await expect(registerPage.nameInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct016-nome-vazio.png' });
    });

    test('CT017 - Cadastro com e-mail inválido', async ({ registerPage, page }) => {
      await registerPage.fillName('Ana Teste');
      await registerPage.fillEmail('email-invalido');
      await registerPage.fillPassword(usuarios.novoRegistro.password);
      await registerPage.fillConfirmPassword(usuarios.novoRegistro.confirmPassword);
      await registerPage.acceptTerms();
      await registerPage.submit();

      await expect(registerPage.emailInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct017-email-invalido.png' });
    });

    test('CT018 - Cadastro com senha menor que 6 caracteres', async ({ registerPage, page }) => {
      await registerPage.fillName('Pedro Curto');
      await registerPage.fillEmail(`pedro.${Date.now()}@email.com`);
      await registerPage.fillPassword('123');
      await registerPage.fillConfirmPassword('123');
      await registerPage.acceptTerms();
      await registerPage.submit();

      await expect(registerPage.passwordInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct018-senha-curta.png' });
    });

    test('CT019 - Cadastro com senhas que não coincidem', async ({ registerPage, page }) => {
      await registerPage.fillName('Lucas Divergente');
      await registerPage.fillEmail(`lucas.${Date.now()}@email.com`);
      await registerPage.fillPassword('Senha@123');
      await registerPage.fillConfirmPassword('Senha@456');
      await registerPage.acceptTerms();
      await registerPage.submit();

      await expect(registerPage.confirmPasswordInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct019-senhas-diferentes.png' });
    });

    test('CT020 - Cadastro sem aceitar os termos de uso', async ({ registerPage, page }) => {
      await registerPage.fillName('Sofia Sem Termos');
      await registerPage.fillEmail(`sofia.${Date.now()}@email.com`);
      await registerPage.fillPassword('Senha@123');
      await registerPage.fillConfirmPassword('Senha@123');
      await registerPage.submit();

      await expect(registerPage.termsCheckbox).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct020-sem-termos.png' });
    });

    test('CT021 - Cadastro com todos os campos em branco', async ({ registerPage, page }) => {
      await registerPage.submit();

      await expect(registerPage.nameInput).toHaveClass(/is-invalid/);
      await expect(registerPage.emailInput).toHaveClass(/is-invalid/);
      await expect(registerPage.passwordInput).toHaveClass(/is-invalid/);
      await page.screenshot({ path: 'test-results/screenshots/ct021-tudo-vazio.png' });
    });

  });

});
