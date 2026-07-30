import { expect } from '@playwright/test';

export type JsonPlaceholderPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const postSchema = {
  userId: 'number',
  id: 'number',
  title: 'string',
  body: 'string',
} satisfies Record<keyof JsonPlaceholderPost, 'number' | 'string'>;

export function expectJsonPlaceholderPostSchema(
  payload: unknown,
  expectedId: number,
): asserts payload is JsonPlaceholderPost {
  expect(isRecord(payload)).toBeTruthy();

  const post = payload as Record<keyof JsonPlaceholderPost, unknown>;
  expect(Object.keys(post).sort()).toEqual(Object.keys(postSchema).sort());

  for (const [key, expectedType] of Object.entries(postSchema)) {
    expect(typeof post[key as keyof JsonPlaceholderPost]).toBe(expectedType);
  }

  expect(post.id).toBe(expectedId);
  expect((post.title as string).trim().length).toBeGreaterThan(0);
  expect((post.body as string).trim().length).toBeGreaterThan(0);
}

function isRecord(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}
