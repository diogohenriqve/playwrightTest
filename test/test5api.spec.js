const { test, expect } = require('@playwright/test');

test('consulta o usuário 3', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/3');
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.data.id).toBe(3);
});