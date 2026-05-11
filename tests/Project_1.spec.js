import { log } from "node:console";
import test from "playwright/test";
import { expect } from "playwright/test";

async function login(page) {
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
}

test.describe("Testing a url", () => {
  test("count  prodcuts on product page", async ({ page }) => {
    await login(page);

    const items = page.locator(".inventory_item");
    await expect(items).toHaveCount(6);
  });

  test("first item name after sort", async ({ page }) => {
    await login(page);

    await page.locator(".product_sort_container").selectOption("az");

    await expect(page.locator(".inventory_item_name").first()).toContainText(
      "Sauce Labs Backpack",
    );
  });

  test("check out from valid", async ({ page }) => {
    await login(page);

    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.locator(".shopping_cart_link").click();
    await page.getByRole("button", { name: "Checkout" }).click();

    await page.getByRole("button", { name: "Continue" }).click();
    let err = page.locator('[data-test="error"]');
    await expect(err).toContainText("First Name is required");
  });

  test("Chekout Page flow", async ({ page }) => {
    await login(page);

    await page.getByRole("button", { name: "Add to cart" }).first().click();
    await page.locator(".shopping_cart_link").click();
    await page.getByRole("button", { name: "Checkout" }).click();

    // checking user data

    await page.getByPlaceholder('First Name').fill('Ravi')
    await page.getByPlaceholder('Last Name').fill('Kumar')
    await page.getByPlaceholder('Zip/Postal Code').fill('411001')
    await page.getByRole('button',{name:'Continue'}).click()

    await expect(page).toHaveURL(/checkout-step-two/)
    await page.getByRole('button',{name:'Finish'}).click()
     
    await expect(page).toHaveURL(/checkout-complete/)
    let title= await page.getByRole('heading',{name:'Thank you for your order!'})
    await expect(title).toBeVisible()
  });

  test("flow bk from cart",async({page})=>{
   await login(page);

   await page.locator('.shopping_cart_link').click()
   await expect(page).toHaveURL(/cart/)

   await page.goBack()
   await expect(page).toHaveURL(/inventory/)


  })

  test("reload home page",async({page})=>{
   await login(page)
   await page.reload()
await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(page).toHaveURL(/inventory/)
  })

  test("Check sort price first time",async({page})=>{
      await login(page)
      await page.locator('.product_sort_container').selectOption('lohi')
      let data=page.locator('.inventory_item_price').first()
      await expect(data).toHaveText('$7.99')
  })

   test.only("Check count of card",async({page})=>{
      await login(page)
      const addbtn=page.getByRole('button',{name:'Add to cart'})
      await addbtn.nth(0).click()
      await addbtn.nth(1).click()
      await expect(page.locator('.shopping_cart_badge')).toHaveText('2')
   })

   test.only('Check Sort by Z to A',async ({page})=>{
     await login(page)
     await page.locator('.product_sort_container').selectOption('za')
     await expect(page.locator('.inventory_item_price').nth(0)).toHaveText('$15.99')
   })
});
