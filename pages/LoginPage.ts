import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly togglePasswordButton: Locator;
  readonly alertContainer: Locator;
  readonly catalogLink: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-btn');
    this.togglePasswordButton = page.locator('#toggle-password');
    this.alertContainer = page.locator('#alert-container');
    this.catalogLink = page.getByRole('link', { name: 'Voltar ao Catálogo' });
    this.registerLink = page.locator('a[href="/register.html"]');
  }

  async goto() {
    await this.page.goto('/login.html');
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.submit();
  }

  async clickDemoAccount(email: string) {
    const demoBtn = this.page.locator(`.demo-account`).filter({ hasText: email }).locator('button');
    await demoBtn.click();
  }

  async togglePasswordVisibility() {
    await this.togglePasswordButton.click();
  }

  async getAlertText(): Promise<string> {
    await this.alertContainer.waitFor({ state: 'visible' });
    return (await this.alertContainer.textContent()) ?? '';
  }

  async isAlertVisible(): Promise<boolean> {
    return this.alertContainer.isVisible();
  }

  async isEmailInvalid(): Promise<boolean> {
    return this.emailInput.evaluate((el) =>
      el.classList.contains('is-invalid')
    );
  }

  async isPasswordInvalid(): Promise<boolean> {
    return this.passwordInput.evaluate((el) =>
      el.classList.contains('is-invalid')
    );
  }
}
