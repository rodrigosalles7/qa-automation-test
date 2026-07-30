import { expect, type Locator, type Page } from '@playwright/test';

export class SauceDemoPage {
  private readonly page: Page;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly inventoryContainer: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly shoppingCartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.inventoryContainer = page.getByTestId('inventory-container');
    this.shoppingCartLink = page.getByTestId('shopping-cart-link');
    this.shoppingCartBadge = page.getByTestId('shopping-cart-badge');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.page).toHaveURL(/.*inventory\.html/);
  }

  async openInventory(): Promise<void> {
    await this.page.goto('/inventory.html');
    await expect(this.inventoryContainer).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.shoppingCartBadge).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    await this.shoppingCartLink.click();
    await expect(this.page).toHaveURL(/.*cart\.html/);
  }

  async expectProductInCart(productName: string): Promise<void> {
    await expect(this.page.getByTestId('inventory-item-name').filter({ hasText: productName })).toBeVisible();
  }

  private productCard(productName: string): Locator {
    return this.page.getByTestId('inventory-item').filter({ hasText: productName });
  }
}
