import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { test as setup } from '@playwright/test';
import { SauceDemoPage } from './pages/sauce-demo.page';
import { buildSauceDemoUser, sauceDemoAuthFile } from './support/test-data';

setup('authenticates Sauce Demo standard user @smoke', async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);
  const user = buildSauceDemoUser();

  await sauceDemo.open();
  await sauceDemo.login(user.username, user.password);

  await mkdir(dirname(sauceDemoAuthFile), { recursive: true });
  await page.context().storageState({ path: sauceDemoAuthFile });
});
