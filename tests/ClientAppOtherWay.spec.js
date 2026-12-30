const { test, expect } = require('@playwright/test');

test('@Webst Client App login', async ({ page }) => {
    const email = "anshika@gmail.com";
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");

    // Login
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
    await page.getByRole("button", { name: "Login" }).click();

    // Espero a que carguen los productos y añado el que busco al carrito
    await products.first().waitFor();
    await products.filter({ hasText: productName })
        .getByRole("button", { name: "Add to Cart" }).click();

    // Voy al carrito y compruebo que está el producto (toBeVisible ya espera)
    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
    await expect(page.getByText(productName)).toBeVisible();

    // Checkout: país con autocompletado
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 150 });
    await page.getByRole("button", { name: "India", exact: true }).click();

    // Confirmo el pedido
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});