import { expect, test } from '@playwright/test';
import { expectJsonPlaceholderPostSchema } from '../support/response-schemas';
import { buildJsonPlaceholderPostResource } from '../support/test-data';

test('gets a post resource and validates the response schema @smoke', async ({ request }) => {
  const postResource = buildJsonPlaceholderPostResource();
  const response = await request.get(postResource.path);

  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/json');

  const post = await response.json();
  expectJsonPlaceholderPostSchema(post, postResource.id);
});
