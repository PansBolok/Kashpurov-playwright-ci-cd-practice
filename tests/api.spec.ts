import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test('Отримання списку постів через GET (Приклад)', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    expect(response).toBeOK();
    
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
    expect(typeof body.title).toBe('string');
});

test('Створення нового поста через POST (Приклад)', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
        data: {
            title: 'Мій тестовий пост',
            body: 'Це зміст мого запиту',
            userId: 1
        }
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('Мій тестовий пост');
    expect(body).toHaveProperty('id');
});

test('Завдання 1: Отримання повного масиву постів', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts`);
    
    expect(response).toBeOK();
    
    const body = await response.json();
    
    expect(Array.isArray(body)).toBeTruthy();
    
    expect(body.length).toBeGreaterThan(0);
});

test('Завдання 2: POST запит з повною валідацією полів', async ({ request }) => {
    const myPost = {
        title: 'Автоматизація API - Кашпуров',
        body: 'Вивчаємо методи GET, POST, DELETE',
        userId: 21 
    };

    const response = await request.post(`${BASE_URL}/posts`, {
        data: myPost
    });

    expect(response.status()).toBe(201);
    
    const body = await response.json();
    
    expect(body).toMatchObject({
        title: myPost.title,
        body: myPost.body
    });
    
    expect(body).toHaveProperty('id');
});

test('Завдання 3: Негативний тест - Ресурс не знайдено (9999)', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/9999`);
    
    expect(response.status()).toBe(404);
    
    expect(response.ok()).toBeFalsy();
});

test('Завдання 4: Видалення та перевірка ідемпотентності', async ({ request }) => {
    const deleteResponse = await request.delete(`${BASE_URL}/posts/1`);
    expect(deleteResponse.status()).toBe(200);
    
    const body = await deleteResponse.json();
    expect(Object.keys(body).length).toBe(0);

    const secondDelete = await request.delete(`${BASE_URL}/posts/1`);
    expect(secondDelete.status()).toBe(200);
});