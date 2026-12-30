const { test, expect } = require('@playwright/test');

test.describe('API Testing - Mock Product Service', () => {

  test('TC_API_001 - Validate product API response', async ({ request }) => {

    const response = await request.get(
      'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('id', 1);
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('body');

  });

  test('TC_API_002 - Validate API response content type', async ({ request }) => {

    const response = await request.get(
      'https://jsonplaceholder.typicode.com/posts/1'
    );

    expect(response.headers()['content-type']).toContain('application/json');

  });

});