import test from "@playwright/test";
import { expect } from "@playwright/test";

test.describe("Login page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
  });

  test("heading should be present", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("standard_user");

    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory/);

    await expect(page).toHaveTitle("Swag Labs");
  });

  test("error in loginng", async ({ page }) => {
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("wrongpassword");
    await page.getByRole("button", { name: "Login" }).click();

    const err = page.locator('[data-test="error"]');
    await expect(err).toBeVisible();
    await expect(err).toContainText("Username and password do not match");

    await expect(page).toHaveURL(/saucedemo.com\//);
  });

  test("no data fill", async ({page})=>{
    await page.getByRole('button',{name:'Login'}).click()

    let err=page.locator('[data-test="error"]')
   await expect(err).toContainText("Username is required")
  })

  test("logout user", async({page})=>{
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:"Login"}).click()

    const err= page.locator('[data-test="error"]')
    await expect(err).toContainText("locked out")
  })

  test("count card item", async({page})=>{
     await page.getByPlaceholder('UserName').fill("standard_user")
     await page.getByPlaceholder('Password').fill('secret_sauce')
     await page.getByRole('button',{name:"Login"}).click()

     await expect(page).toHaveURL(/inventory/)

     let card=page.locator('.shopping_cart_link')
      await expect(card).toBeVisible()

      let cardBadge=page.locator('.shopping_cart_badge')
      await expect(cardBadge).toHaveCount(0)
  })

  test.only("logout button", async ({page})=>{
     await page.getByPlaceholder('UserName').fill("standard_user")
     await page.getByPlaceholder('Password').fill('secret_sauce')
     await page.getByRole('button',{name:"Login"}).click()

     await expect(page).toHaveURL(/inventory/)

      await page.getByRole('button',{name:"Open Menu"}).click()

      let logoout=page.getByRole('link',{name:'Logout'})
      await expect(logoout).toBeVisible()

       await expect(page.getByRole('link',{name:'About'})).toBeVisible()


  })
});
