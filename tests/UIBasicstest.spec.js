const {test, expect} = require('@playwright/test');


test.only('Browser Context First Playwright test', async ({browser})=>{
    //playwrightcode - Javascript is asynchrons (Va ejecutando las sentencias,
    //no espera a que termine)
    //step1 -open browser
    //step 2 - enter credentials 2 seconds
    //step 3 - click
    //chrome - plugins/ cookies
   
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName =  page.locator('#username')
    const signIn = page.locator('#signInBtn')
    const cardTitles = page.locator(".card-body a")
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await userName.fill("learning")
    await page.locator('[type="password"]').fill("Learning@830$3mK2")
    await signIn.click()
    //wait until the locator is showed
    console.log(await page.locator("[style*='block']").textContent())
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
    await userName.fill("")
    await userName.fill("rahulshettyacademy")
    await signIn.click()
    const allTitles = await cardTitles.allTextContents()
    console.log(allTitles)

})

test('First Playwright test', async ({page})=>{
    await page.goto("https://google.com/")
    await expect(page).toHaveTitle("Google")

})