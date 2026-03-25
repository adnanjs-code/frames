//ts-check
const {test, expect} = require ("@playwright/test");
test ('Handling iFrame', async({page}) =>{
    await page.goto ("https://demo.automationtesting.in/Frames.html");
    //const FrameArea = await page.frameLocator ('#singleframe').locator('singleframe');
    //const FrameArea = await page.frameLocator('#singleframe').locator("input[type='text']");
    const FrameArea = await page.frameLocator('#singleframe').getByRole('textbox');
    await FrameArea.fill ('Adnan');
    await expect(FrameArea).toHaveText ('Adnan');
    await page.waitForTimeout(5000);
})