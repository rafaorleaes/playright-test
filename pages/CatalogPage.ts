import { Page, Locator } from '@playwright/test';

export class CatalogPage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly categoryFilter: Locator;
  readonly editorFilter: Locator;
  readonly availabilityFilter: Locator;
  readonly clearFiltersButton: Locator;
  readonly resultsCount: Locator;
  readonly bookList: Locator;
  readonly filterStatus: Locator;
  readonly filterDescription: Locator;
  readonly viewGridButton: Locator;
  readonly viewListButton: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search-input');
    this.categoryFilter = page.locator('#category-filter');
    this.editorFilter = page.locator('#editor-filter');
    this.availabilityFilter = page.locator('#availability-filter');
    this.clearFiltersButton = page.locator('#clear-filters');
    this.resultsCount = page.locator('#results-count');
    this.bookList = page.locator('#book-list');
    this.filterStatus = page.locator('#filter-status');
    this.filterDescription = page.locator('#filter-description');
    this.viewGridButton = page.locator('#view-grid');
    this.viewListButton = page.locator('#view-list');
    this.loadingIndicator = page.locator('#loading');
  }

  async goto() {
    await this.page.goto('/catalog.html');
  }

  async waitForBooks() {
    await this.bookList.locator('> div').first().waitFor({ state: 'visible', timeout: 20_000 });
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.page.keyboard.press('Enter');
  }

  async clearSearch() {
    await this.searchInput.clear();
    await this.page.keyboard.press('Enter');
  }

  async selectCategory(value: string) {
    await this.categoryFilter.selectOption(value);
  }

  async selectAvailability(value: string) {
    await this.availabilityFilter.selectOption(value);
  }

  async clearFilters() {
    await this.clearFiltersButton.click();
  }

  async getResultsCountText(): Promise<string> {
    return (await this.resultsCount.textContent()) ?? '';
  }

  async getBookCards(): Promise<Locator> {
    return this.bookList.locator('> div');
  }

  async getBookCount(): Promise<number> {
    return this.bookList.locator('> div').count();
  }

  async switchToListView() {
    await this.viewListButton.click();
  }

  async switchToGridView() {
    await this.viewGridButton.click();
  }

  async isFilterStatusVisible(): Promise<boolean> {
    return this.filterStatus.isVisible();
  }
}
