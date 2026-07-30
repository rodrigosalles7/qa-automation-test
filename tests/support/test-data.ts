export const sauceDemoAuthFile = 'playwright/.auth/sauce-demo.json';

export type SauceDemoUser = {
  username: string;
  password: string;
};

export type SauceDemoProduct = {
  name: string;
};

export type JsonPlaceholderPostResource = {
  id: number;
  path: string;
};

export function buildSauceDemoUser(overrides: Partial<SauceDemoUser> = {}): SauceDemoUser {
  return {
    username: process.env.SAUCE_USERNAME ?? 'standard_user',
    password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
    ...overrides,
  };
}

export function buildSauceDemoProduct(overrides: Partial<SauceDemoProduct> = {}): SauceDemoProduct {
  return {
    name: 'Sauce Labs Backpack',
    ...overrides,
  };
}

export function buildJsonPlaceholderPostResource(id = 1): JsonPlaceholderPostResource {
  return {
    id,
    path: `/posts/${id}`,
  };
}
