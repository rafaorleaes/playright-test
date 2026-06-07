import { Page, Locator } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;

  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly registerButton: Locator;
  readonly togglePasswordButton: Locator;
  readonly alertContainer: Locator;
  readonly passwordFeedback: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.phoneInput = page.locator('#phone');
    this.passwordInput = page.locator('#password');
    this.confirmPasswordInput = page.locator('#confirm-password');
    this.termsCheckbox = page.locator('#terms-agreement');
    this.registerButton = page.locator('#register-btn');
    this.togglePasswordButton = page.locator('#toggle-password');
    this.alertContainer = page.locator('#alert-container');
    this.passwordFeedback = page.locator('#password-feedback');
  }

  async goto() {
    await this.page.goto('/register.html');
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string) {
    await this.phoneInput.fill(phone);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async fillConfirmPassword(password: string) {
    await this.confirmPasswordInput.fill(password);
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async submit() {
    await this.registerButton.click();
  }

  async register(data: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
    acceptTerms?: boolean;
  }) {
    await this.fillName(data.name);
    await this.fillEmail(data.email);
    if (data.phone) await this.fillPhone(data.phone);
    await this.fillPassword(data.password);
    await this.fillConfirmPassword(data.confirmPassword);
    if (data.acceptTerms !== false) await this.acceptTerms();
    await this.submit();
  }

  async getAlertText(): Promise<string> {
    await this.alertContainer.waitFor({ state: 'visible' });
    return (await this.alertContainer.textContent()) ?? '';
  }

  async isFieldInvalid(fieldId: string): Promise<boolean> {
    return this.page.locator(`#${fieldId}`).evaluate((el) =>
      el.classList.contains('is-invalid')
    );
  }
}
