import { test, expect } from '@playwright/test';

test('API GET Request', async ({ request }) => {

    const response = await request.get('https://automationexercise.com/api/productsList')



    expect(response.status()).toBe(200)

    const requestText = await response.text();
    expect(requestText).toContain('Polo');

    console.log(await response.json())

})

test('API POST Request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        data: {
            "name": "Kishore",
            "job": "Technical Consultant"
        }
    })



    expect(response.status()).toBe(201)

    const requestText = await response.text();
    expect(requestText).toContain('Kishore');

    console.log(await response.json())

})

test('API PUT Request', async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/34', {
        data: {
            "name": "KRISH",
            "job": "SR Technical Consultant"
        }
    })



    expect(response.status()).toBe(200)

    const requestText = await response.text();
    expect(requestText).toContain('KRISH');

    console.log(await response.json())

})

test('API DELETE Request', async ({ request }) => {

    const response = await request.delete('https://reqres.in/api/users/34')
    expect(response.status()).toBe(204)


})