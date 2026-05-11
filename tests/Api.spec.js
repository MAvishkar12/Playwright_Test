import test, { request } from "playwright/test";
import { expect } from "playwright/test";
const BASE = "https://jsonplaceholder.typicode.com";
//Get
test("GET all users returns 200 and correct data", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveLength(10); // lenght of array must be 10
  expect(body[0]).toHaveProperty("id"); // first user has id field
  expect(body[0]).toHaveProperty("email");
  expect(body[0]).toBeTruthy();
});

// Get
test("Get all post return 200 and correct data", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveLength(100);
  expect(body[0]).toHaveProperty("userId");
  expect(body[0]).toHaveProperty("title");
  expect(body[0].body).toBeTruthy();
});

// Get/Id
test("Check single use present", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
  );
  expect(response.status()).toBe(200);
  const body = await response.json();

  expect(body).toHaveProperty("id");
  expect(body.id).toBe(1);
  expect(body.body).toBeTruthy();
});

//Post

test("Post the user data", async ({ request }) => {
  const response = await request.post(`${BASE}/posts`, {
    data: {
      title: "My new post",
      body: "Post content here",
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);
  const body = await response.json();

  expect(body.title).toBe("My new post");
  expect(body.userId).toBeTruthy();
});
//Put
test("Update  the user data", async ({ request }) => {
  const response = await request.put(`${BASE}/posts/1`, {
    data: {
      id: 1,
      updatetitle: "New My new post",
      body: "Post content here",
      userId: 1,
    },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();

  expect(body.updatetitle).toBe("New My new post");
});

// delete
test("Delete  the user data", async ({ request }) => {
  const response = await request.delete(`${BASE}/posts/1`, {
    data: {
      id: 1,
      updatetitle: "New My new post",
      body: "Post content here",
      userId: 1,
    },
  });

  expect(response.status()).toBe(200);
});

// Passing header from body

test.only("Passing Header from   Post request", async ({ request }) => {
  const response = await request.post(`${BASE}/posts`, {
    headers: {
      "Authorization": "Bearer my-token-here",
      "Content-Type": "application/json",
    },
  });

  expect(response.status()).toBe(201);
});
