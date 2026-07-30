import { test } from '@playwright/test';
import { SauceDemoPage } from '../pages/sauce-demo.page';
import { buildSauceDemoProduct } from '../support/test-data';

test('uses saved login to add an item to the cart and verify the cart @smoke', async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);
  const product = buildSauceDemoProduct();

  await sauceDemo.openInventory();
  await sauceDemo.addProductToCart(product.name);
  await sauceDemo.expectCartCount(1);
  await sauceDemo.openCart();
  await sauceDemo.expectProductInCart(product.name);
});
