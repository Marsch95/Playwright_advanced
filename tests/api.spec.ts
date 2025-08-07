// api-auth.spec.ts
import { expect } from '@playwright/test';
import usersPageTwo from '../test-data/reqres_list_users_response.json';
import { testWithApiKey } from '../fixtures/api-key-request.fixture';

testWithApiKey.describe('API Tests', () => {
  testWithApiKey('get users from reqres.in', async ({ apiKeyRequest }) => {
    // Fetch the list of users from reqres.in with x-api-key header
    const response = await apiKeyRequest.get('https://reqres.in/api/users?page=2');
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(users).toEqual(usersPageTwo);
  });

  testWithApiKey('get single user from reqres.in', async ({ apiKeyRequest }) => {
    // Fetch a single user from reqres.in with x-api-key header
    const response = await apiKeyRequest.get('https://reqres.in/api/users/2');
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.data.id).toBe(2);
    expect(user.data.email).toBe('janet.weaver@reqres.in');
    expect(user.support.text).toContain('Tired');
  });

  testWithApiKey('get single user not found from reqres.in', async ({ apiKeyRequest }) => {
    // Fetch a single user from reqres.in with x-api-key header
    const response = await apiKeyRequest.get('https://reqres.in/api/users/23');
    expect(response.status()).toBe(404);
  });

  testWithApiKey('create user', async ({ apiKeyRequest }) => {
    // Create a new user with reqres.in API
    const response = await apiKeyRequest.post('https://reqres.in/api/users', {
      data: {
        name: 'John Doe',
        job: 'Software Engineer'
      }
    });
    expect(response.status()).toBe(201);
    const user = await response.json();
    expect(user.name).toBe('John Doe');
    expect(user.job).toBe('Software Engineer');
  })

  testWithApiKey('update user', async ({ apiKeyRequest }) => {
    // Update an existing user with reqres.in API
    const response = await apiKeyRequest.put('https://reqres.in/api/users/2', {
      data: {
        name: 'Jane Doe',
        job: 'Senior Software Engineer'
      }
    });
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.name).toBe('Jane Doe');
    expect(user.job).toBe('Senior Software Engineer');
  });

  testWithApiKey('patch user', async ({ apiKeyRequest }) => {
    // Partially update an existing user with reqres.in API
    const response = await apiKeyRequest.patch('https://reqres.in/api/users/2', {
      data: {
        job: 'Lead Software Engineer'
      }
    });
    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.job).toBe('Lead Software Engineer');
  });

  testWithApiKey('delete user', async ({ apiKeyRequest }) => {
    // Delete an existing user with reqres.in API
    const response = await apiKeyRequest.delete('https://reqres.in/api/users/6');
    expect(response.status()).toBe(204);
  });

  testWithApiKey('register user', async ({ apiKeyRequest }) => {
    // Register a new user with reqres.in API
    const response = await apiKeyRequest.post('https://reqres.in/api/register', {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'pistol'
      }
    });
    expect(response.status()).toBe(200);
  });

  testWithApiKey('register user with missing password', async ({ apiKeyRequest }) => {
    // Attempt to register a new user without a password
    const response = await apiKeyRequest.post('https://reqres.in/api/register', {
      data: {
        email: 'sydney@fife'
      }
    });
    expect(response.status()).toBe(400);
    const error = await response.json();
    expect(error.error).toBe('Missing password');
  });

  testWithApiKey('login user', async ({ apiKeyRequest }) => {
    // Login an existing user with reqres.in API
    const response = await apiKeyRequest.post('https://reqres.in/api/login', {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka'
      }
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.token).toBeTruthy();
  });

  testWithApiKey('login user with missing password', async ({ apiKeyRequest }) => {
    // Attempt to login a user without a password
    const response = await apiKeyRequest.post('https://reqres.in/api/login', {
      data: {
        email: 'peter@klaven'
      }
    });
    expect(response.status()).toBe(400);
    const error = await response.json();
    expect(error.error).toBe('Missing password');
  });

  testWithApiKey('get delayed response', async ({ apiKeyRequest }) => {
    // Fetch a delayed response from reqres.in API
    const response = await apiKeyRequest.get('https://reqres.in/api/users?delay=3');
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(users.data.length).toBeGreaterThan(0);
  });

});
