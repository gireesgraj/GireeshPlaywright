import { test, expect } from '@playwright/test';

test("Verify Login with Valid Credential", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("Admin")


    await page.locator("input[type='password']").fill("admin123")


    await page.locator("button[type='submit']").click()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")








})

test("Verify Login with Valid Username and Invalid Password", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("Admin")


    await page.locator("input[type='password']").fill("adhutdy45")


    await page.locator("button[type='submit']").click()

    await expect(page.locator("//div[@class='oxd-alert oxd-alert--error']")).toBeVisible()


})


test("Verify Login with InValid Username and valid Password", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("guijff")


    await page.locator("input[type='password']").fill("admin123")


    await page.locator("button[type='submit']").click()

    await expect(page.locator("//div[@class='oxd-alert oxd-alert--error']")).toBeVisible()


})

test("Verify Login with InValid Username and Invalid Password", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("adfeg")


    await page.locator("input[type='password']").fill("adhutdy45")


    await page.locator("button[type='submit']").click()

    await expect(page.locator("//div[@class='oxd-alert oxd-alert--error']")).toBeVisible()


})

