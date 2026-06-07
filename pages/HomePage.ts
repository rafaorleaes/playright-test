import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  readonly exploreCatalogButton: Locator;
  readonly createAccountButton: Locator;
  readonly heroSection: Locator;
  readonly contactForm: Locator;
  readonly contactNameInput: Locator;
  readonly contactEmailInput: Locator;
  readonly contactSubjectSelect: Locator;
  readonly floatingBooki: Locator;

  constructor(page: Page) {
    this.page = page;
    this.exploreCatalogButton = page.locator('button', { hasText: 'Explorar Catálogo' });
    this.createAccountButton = page.locator('a[href="/login.html"]');
    this.heroSection = page.locator('#home');
    this.contactForm = page.locator('#contactForm');
    this.contactNameInput = page.locator('#contactForm #name');
    this.contactEmailInput = page.locator('#contactForm #email');
    this.contactSubjectSelect = page.locator('#contactForm #subject');
    this.floatingBooki = page.locator('#floatingImage');
  }

  async goto() {
    await this.page.goto('/index.html');
  }

  async clickExploreCatalog() {
    await this.exploreCatalogButton.click();
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }
}
