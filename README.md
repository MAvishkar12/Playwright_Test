# Playwright Project

## What is Playwright?

Playwright is an open-source automation tool made by Microsoft. It lets you control web browsers (like Chrome, Firefox, and Safari) using code. You can use it to test websites automatically, fill out forms, click buttons, and even make API calls — all without doing it manually.

Think of it as a robot that can use a browser exactly like a human would.

---

## Fundamentals of Playwright

- **Cross-browser support** — Works with Chromium, Firefox, and WebKit (Safari engine) out of the box.
- **Auto-waiting** — Playwright automatically waits for elements to appear before interacting with them. No need to add manual delays.
- **Headless mode** — Runs browsers in the background (without opening a visible window), which makes tests faster.
- **Selectors** — You find elements on a page using selectors like CSS, text, role, or ID.
- **Contexts and Pages** — A "browser context" is like a fresh browser session. A "page" is a single browser tab.
- **Assertions** — You can check if something is true on the page, like confirming a button is visible or text is correct.

---

## Common Playwright Methods

| Method | What it does |
|---|---|
| `page.goto(url)` | Opens a URL in the browser |
| `page.click(selector)` | Clicks on an element |
| `page.fill(selector, value)` | Types text into an input field |
| `page.locator(selector)` | Finds an element on the page |
| `page.waitForSelector(selector)` | Waits until an element appears |
| `expect(locator).toBeVisible()` | Checks if an element is visible |
| `page.screenshot()` | Takes a screenshot of the page |
| `page.evaluate(fn)` | Runs JavaScript directly in the browser |

---

## How to Access the DOM

The DOM (Document Object Model) is the structure of a web page. Playwright gives you easy ways to access and interact with it.

```js
// Find an element by CSS selector
const button = page.locator('button#submit');

// Find an element by visible text
const link = page.locator('text=Click here');

// Find an element by its role (good for accessibility)
const heading = page.getByRole('heading', { name: 'Welcome' });

// Get the text content of an element
const text = await page.locator('h1').textContent();

// Check if an element exists
await expect(page.locator('.error-message')).toBeVisible();
```

---

## How to Use the API (GET, POST, DELETE, INPUT)

Playwright has a built-in `request` object that lets you make API calls without even opening a browser. This is useful for testing backend APIs directly.

### Setup

```js
const { request } = require('@playwright/test');
const context = await request.newContext({ baseURL: 'https://api.example.com' });
```

---

### GET — Fetch data

Use GET to retrieve data from the server.

```js
const response = await context.get('/users');
const data = await response.json();
console.log(data);
```

---

### POST — Send data

Use POST to create a new record or send data to the server.

```js
const response = await context.post('/users', {
  data: {
    name: 'John Doe',
    email: 'john@example.com'
  }
});
console.log(await response.json());
```

---

### DELETE — Remove data

Use DELETE to remove a record from the server.

```js
const response = await context.delete('/users/1');
console.log(response.status()); // Should be 200 or 204
```

---

### INPUT — Fill a form and submit (UI-based)

This is for interacting with a form on a web page rather than calling an API directly.

```js
await page.goto('https://example.com/form');

// Fill in input fields
await page.fill('#username', 'john_doe');
await page.fill('#password', 'secret123');

// Click the submit button
await page.click('button[type="submit"]');

// Verify the result
await expect(page.locator('.success-message')).toBeVisible();
```

---

## Getting Started

```bash
# Install Playwright
npm init playwright@latest

# Run tests
npx playwright test

# Run tests with a visible browser
npx playwright test --headed
```

---

That's it! Playwright is straightforward once you understand the basics — find an element, interact with it, and check the result.
