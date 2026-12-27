const {test, expect} = require('@playwright/test');


test('Browser Context First Playwright test', async ({browser})=>{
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

test('UI Controls', async ({page})=>{
    const userName =  page.locator('#username')
    const signIn = page.locator('#signInBtn')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const dropdown = page.locator("select.form-control")
    const documentLink = page.locator("[href*='documents-request']")
    await dropdown.selectOption("consult")
    await page.locator(".radiotextsty").last().click()
    await page.locator("#okayBtn").click()
    await expect(page.locator(".radiotextsty").last()).toBeChecked()
   // await page.pause()
    await page.locator("#terms").click()
    await expect(page.locator("#terms")).toBeChecked()
    await page.locator("#terms").uncheck()
    expect(await page.locator("#terms").isChecked()).toBeFalsy()
    await expect(documentLink).toHaveAttribute("class","blinkingText")
})


test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })